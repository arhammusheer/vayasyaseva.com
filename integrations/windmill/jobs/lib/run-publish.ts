/**
 * f/jobs/publish, step by step (docs/job-postings.md). Every minute:
 *
 * 1. Reads every Job posting in Twenty, with the crew requests they belong to.
 * 2. Decides each one: Open and complete → live; Open with something
 *    missing → held (Publish note says what), and a live one keeps its last
 *    good version; Open past Apply by → Expired; Filled, Closed, Expired or
 *    deleted → taken down.
 * 3. When the public feed changed: uploads it to the CDN, then asks the site
 *    to revalidate (signed), which answers with every page's URLs.
 * 4. Checks each changed page live (the new version with JobPosting markup,
 *    or 410 once taken down) before anything is announced.
 * 5. Queues and sends the notices: Google's Indexing API (URL_UPDATED,
 *    URL_DELETED) and IndexNow.
 * 6. Writes the outcome back to Twenty (On the website, Publish note, Page,
 *    Reference, dates), only when it changed.
 *
 * One run at a time (advisory lock). Everything outside is injected, so the
 * tests drive it with PGlite and fakes.
 */
import { createHash } from "node:crypto";
import type { Query } from "../../talent/lib/db.ts";
import { findEvery, isIn, type Twenty, type TwentyRecord } from "../../talent/lib/twenty.ts";
import type { Notify } from "../../notify/lib/emit.ts";
import {
  CLOSED_KEEP_DAYS,
  CODE_PATTERN,
  openingReference,
  type ClosedOpening,
  type Opening,
  type OpeningsFeed,
} from "../../../../packages/contracts/src/openings.ts";
import { buildOpening, contentHash, isExpired, stableStringify } from "./posting.ts";
import type { GoogleIndexing } from "./google.ts";

export interface PublishDeps {
  query: Query;
  crm: Twenty;
  /** Uploads the feed (JSON text) to the CDN. */
  putFeed(json: string): Promise<void>;
  /** The site's revalidate route: the pages (absolute URLs, English first) of every code in the feed. */
  revalidate(): Promise<Record<string, string[]>>;
  fetchPage(url: string): Promise<{ status: number; body: string }>;
  /** null: Google access is not set up yet; Google notices wait. */
  google: GoogleIndexing | null;
  indexNow(urls: string[]): Promise<{ ok: boolean; status: number }>;
  notify: Notify;
  now(): Date;
  newCode(): string;
}

interface Row {
  twenty_id: string;
  code: string;
  slug: string | null;
  state: "new" | "held" | "live" | "removed";
  opening: Opening | null;
  content_hash: string | null;
  verified_hash: string | null;
  urls: string[];
  removed_urls: string[];
  date_posted: string | Date | null;
  removed_at: string | Date | null;
  crm_written: string | null;
  last_error: string | null;
}

export interface PublishResult {
  skipped?: "locked";
  postings: number;
  live: number;
  held: number;
  removedNow: number;
  feed: "unchanged" | "published" | "failed";
  verified: number;
  google: { sent: number; waiting: number; failed: number };
  indexNow: number;
  crmWrites: number;
  errors: string[];
}

const LOCK = 7_402_119;
/** Pages checked per run, and Google notices sent per run (the day's quota is 200). */
const VERIFY_PER_RUN = 8;
const GOOGLE_PER_RUN = 25;
const GOOGLE_MAX_ATTEMPTS = 10;

const iso = (v: string | Date | null | undefined) => (v ? new Date(v).toISOString() : null);
const sha = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 32);
const REMOVED = "removed";

export async function runPublish(deps: PublishDeps): Promise<PublishResult> {
  const { query } = deps;
  const result: PublishResult = {
    postings: 0, live: 0, held: 0, removedNow: 0, feed: "unchanged", verified: 0, google: { sent: 0, waiting: 0, failed: 0 }, indexNow: 0, crmWrites: 0, errors: [],
  };
  const [{ locked }] = await query<{ locked: boolean }>("SELECT pg_try_advisory_lock($1) AS locked", [LOCK]);
  if (!locked) return { ...result, skipped: "locked" };
  try {
    const now = deps.now();

    // 1. Twenty
    const postings = await findEvery(deps.crm, "jobPostings", "id[is]:NOT_NULL", 1000);
    result.postings = postings.length;
    const crewIds = [...new Set(postings.map((p) => p.opportunityId).filter((v): v is string => typeof v === "string"))];
    const crews = new Map<string, TwentyRecord>();
    for (let i = 0; i < crewIds.length; i += 50) {
      for (const c of await findEvery(deps.crm, "opportunities", isIn("id", crewIds.slice(i, i + 50)))) crews.set(c.id, c);
    }
    const rows = new Map((await query<Row>("SELECT * FROM job_postings")).map((r) => [r.twenty_id, r]));

    // 2. Decide each posting
    /** What to write on each Twenty record this run (merged with the bookkeeping below). */
    const notes = new Map<string, { note: string; status?: string }>();
    for (const p of postings) {
      let row = rows.get(p.id);
      if (!row) row = await newRow(deps, p);
      rows.set(p.id, row);
      const status = typeof p.status === "string" && p.status ? p.status : "OPEN";
      if (status !== "OPEN") {
        // Never live: nothing to take down, and nothing to say.
        if (row.state === "live") await takeDown(query, row, now, result);
        notes.set(p.id, { note: "" });
        continue;
      }
      const crew = typeof p.opportunityId === "string" ? (crews.get(p.opportunityId) ?? null) : null;
      const built = buildOpening(p, crew, { code: row.code, slug: row.slug, datePosted: iso(row.date_posted) }, now);
      if (!built.ok) {
        if (row.state === "live") {
          notes.set(p.id, { note: `Changes not published; the page shows the last good version. ${built.problems.join(" ")}` });
          result.live++;
        } else {
          if (row.state !== "held") await setState(query, row, "held");
          notes.set(p.id, { note: built.problems.join(" ") });
          result.held++;
        }
        continue;
      }
      if (isExpired(built.applyBy, now)) {
        if (row.state === "live") await takeDown(query, row, now, result);
        else if (row.state !== "held") await setState(query, row, "held");
        notes.set(p.id, { note: "Apply by has passed: it came down. Set a later Apply by and Open to post it again.", status: "EXPIRED" });
        continue;
      }
      const opening = built.opening;
      const hash = sha(contentHash(opening));
      if (row.state !== "live" || row.content_hash !== hash) {
        // updatedAt is ours, not Twenty's: our own write-backs must not count as a change.
        opening.updatedAt = now.toISOString();
        const posted = row.date_posted ? iso(row.date_posted)! : now.toISOString();
        opening.datePosted = posted;
        await query(
          `UPDATE job_postings SET state = 'live', slug = $2, opening = $3::jsonb, content_hash = $4, date_posted = $5, removed_at = NULL, last_error = NULL, updated_at = now()
            WHERE twenty_id = $1`,
          [row.twenty_id, opening.slug, JSON.stringify(opening), hash, posted],
        );
        Object.assign(row, { state: "live", slug: opening.slug, opening, content_hash: hash, date_posted: posted, removed_at: null });
      }
      result.live++;
      const filled = built.defaults.length ? `Filled from the crew request or by rule: ${built.defaults.join(", ")}.` : "";
      notes.set(p.id, { note: filled });
    }
    // Deleted in Twenty while live: taken down too.
    const present = new Set(postings.map((p) => p.id));
    for (const row of rows.values()) if (!present.has(row.twenty_id) && row.state === "live") await takeDown(query, row, now, result);

    // 3. The feed
    const all = [...rows.values()];
    const feed = feedOf(all, now);
    const feedHash = sha(stableStringify({ openings: feed.openings, closed: feed.closed }));
    const [current] = await query<{ hash: string }>("SELECT hash FROM job_feed WHERE id = 1");
    if (current?.hash !== feedHash) {
      try {
        await deps.putFeed(JSON.stringify({ ...feed, generatedAt: now.toISOString() }));
        const pages = await deps.revalidate();
        for (const row of all) {
          const urls = pages[row.code];
          if (!urls?.length) continue;
          if (row.state === "live" && stableStringify(urls) !== stableStringify(row.urls)) {
            await query("UPDATE job_postings SET urls = $2 WHERE twenty_id = $1", [row.twenty_id, urls]);
            row.urls = urls;
          }
        }
        await query("INSERT INTO job_feed (id, hash) VALUES (1, $1) ON CONFLICT (id) DO UPDATE SET hash = EXCLUDED.hash, published_at = now()", [feedHash]);
        result.feed = "published";
      } catch (err) {
        result.feed = "failed";
        result.errors.push(`feed: ${message(err)}`);
      }
    }

    // 4. Check changed pages live, then queue their notices
    if (result.feed !== "failed") {
      const unverified = all.filter((r) => (r.state === "live" || r.state === "removed") && r.content_hash && r.verified_hash !== r.content_hash);
      for (const row of unverified.slice(0, VERIFY_PER_RUN)) {
        const urls = row.state === "live" ? row.urls : row.removed_urls;
        if (!urls.length) {
          // Taken down before it was ever announced: nothing to tell anyone.
          if (row.state === "removed") await query("UPDATE job_postings SET verified_hash = content_hash WHERE twenty_id = $1", [row.twenty_id]);
          continue;
        }
        const check = await checkPage(deps, row, urls[0]);
        if (check !== "ok") {
          await query("UPDATE job_postings SET last_error = $2 WHERE twenty_id = $1", [row.twenty_id, check]);
          row.last_error = check;
          continue;
        }
        await queueNotices(query, row, urls, now);
        await query("UPDATE job_postings SET verified_hash = content_hash, last_error = NULL WHERE twenty_id = $1", [row.twenty_id]);
        row.verified_hash = row.content_hash;
        row.last_error = null;
        result.verified++;
      }
    }

    // 5. Notices
    await sendGoogle(deps, result, now);
    await sendIndexNow(deps, result);

    // 6. Twenty
    const googleDone = new Map(
      (
        await query<{ twenty_id: string; done: string | Date | null; pending: number }>(
          `SELECT twenty_id, max(done_at) FILTER (WHERE status = 'done') AS done, count(*) FILTER (WHERE status = 'pending')::int AS pending
             FROM job_notices WHERE kind IN ('google_updated', 'google_deleted') GROUP BY twenty_id`,
        )
      ).map((r) => [r.twenty_id, r]),
    );
    for (const p of postings) {
      const row = rows.get(p.id)!;
      const n = notes.get(p.id) ?? { note: "" };
      const g = googleDone.get(row.twenty_id);
      const live = row.state === "live";
      const verified = row.verified_hash === row.content_hash;
      const pageCheck = row.last_error ? ` Page check: ${row.last_error}` : "";
      const fields: Record<string, unknown> = {
        code: openingReference(row.code),
        siteStatus: row.state === "held" ? "HELD" : row.state === "removed" ? "REMOVED" : live ? (verified ? "LIVE" : "PENDING") : null,
        publishNote: `${n.note}${pageCheck}`.trim() || null,
        pageUrl: row.urls[0] ?? null,
        publishedAt: iso(row.date_posted),
        removedAt: row.state === "removed" ? iso(row.removed_at) : null,
        googleNotifiedAt: g && g.pending === 0 && g.done ? iso(g.done) : null,
        ...(n.status ? { status: n.status } : {}),
      };
      const key = sha(stableStringify(fields));
      if (key === row.crm_written) continue;
      try {
        await deps.crm.update("jobPostings", p.id, fields);
        await query("UPDATE job_postings SET crm_written = $2 WHERE twenty_id = $1", [row.twenty_id, key]);
        result.crmWrites++;
      } catch (err) {
        result.errors.push(`twenty ${openingReference(row.code)}: ${message(err)}`);
        if (/HTTP 429/.test(message(err))) break;
      }
    }
    return result;
  } finally {
    await query("SELECT pg_advisory_unlock($1)", [LOCK]);
  }
}

async function newRow(deps: PublishDeps, p: TwentyRecord): Promise<Row> {
  // A posting that already carries a reference keeps it (the database was rebuilt, say).
  const given = typeof p.code === "string" ? p.code.replace(/^VS-O-/i, "").toLowerCase() : "";
  for (let i = 0; i < 5; i++) {
    const code = i === 0 && CODE_PATTERN.test(given) ? given : deps.newCode();
    const rows = await deps.query<Row>(
      `INSERT INTO job_postings (twenty_id, code) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING *`,
      [p.id, code],
    );
    if (rows[0]) return rows[0];
    const [existing] = await deps.query<Row>("SELECT * FROM job_postings WHERE twenty_id = $1", [p.id]);
    if (existing) return existing;
  }
  throw new Error("could not pick a free code");
}

async function setState(query: Query, row: Row, state: Row["state"]) {
  await query("UPDATE job_postings SET state = $2, updated_at = now() WHERE twenty_id = $1", [row.twenty_id, state]);
  row.state = state;
}

async function takeDown(query: Query, row: Row, now: Date, result: PublishResult) {
  const hash = `${REMOVED}:${now.toISOString()}`;
  await query(
    `UPDATE job_postings SET state = 'removed', removed_at = $2, removed_urls = urls, content_hash = $3, updated_at = now() WHERE twenty_id = $1`,
    [row.twenty_id, now.toISOString(), hash],
  );
  Object.assign(row, { state: "removed", removed_at: now.toISOString(), removed_urls: row.urls, content_hash: hash });
  result.removedNow++;
}

/** The public feed: every live opening, and those taken down in the last CLOSED_KEEP_DAYS (their URLs answer 410). */
export function feedOf(rows: Row[], now: Date): OpeningsFeed {
  const openings = rows
    .filter((r) => r.state === "live" && r.opening)
    .map((r) => r.opening!)
    .sort((a, b) => a.code.localeCompare(b.code));
  const closed: ClosedOpening[] = rows
    .filter((r) => r.state === "removed" && r.opening && r.removed_at && now.getTime() - new Date(r.removed_at).getTime() <= CLOSED_KEEP_DAYS * 864e5)
    .map((r) => ({ code: r.code, slug: r.opening!.slug, role: r.opening!.role, cluster: r.opening!.cluster, closedAt: iso(r.removed_at)! }))
    .sort((a, b) => a.code.localeCompare(b.code));
  return { version: 1, generatedAt: now.toISOString(), openings, closed };
}

/**
 * The page as Google would see it: a live opening answers 200 with its
 * JobPosting (this version: the page carries the opening's updatedAt); one
 * taken down answers 410, or 404, or carries noindex without the markup.
 */
async function checkPage(deps: PublishDeps, row: Row, url: string): Promise<"ok" | string> {
  let page: { status: number; body: string };
  try {
    page = await deps.fetchPage(url);
  } catch (err) {
    return `could not load ${url} (${message(err)})`;
  }
  const hasMarkup = /"@type"\s*:\s*"JobPosting"/.test(page.body);
  if (row.state === "live") {
    if (page.status !== 200) return `${url} answered ${page.status}`;
    if (!hasMarkup) return `${url} has no JobPosting markup yet`;
    if (row.opening && !page.body.includes(row.opening.updatedAt)) return `${url} still shows an older version`;
    return "ok";
  }
  if (page.status === 410 || page.status === 404) return "ok";
  if (page.status === 200 && !hasMarkup && /<meta[^>]+name="robots"[^>]+noindex/i.test(page.body)) return "ok";
  return `${url} still answers ${page.status}${hasMarkup ? " with JobPosting markup" : ""}`;
}

/** Notices are due from the run's own clock (deps.now), which sendGoogle compares against, not the database's. */
async function queueNotices(query: Query, row: Row, urls: string[], now: Date) {
  const google = row.state === "live" ? "google_updated" : "google_deleted";
  // A newer notice for the same URL replaces any still waiting.
  await query(`UPDATE job_notices SET status = 'superseded' WHERE status = 'pending' AND url = ANY($1)`, [urls]);
  for (const url of urls) {
    await query("INSERT INTO job_notices (twenty_id, url, kind, next_attempt_at) VALUES ($1, $2, $3, $4), ($1, $2, 'indexnow', $4)", [row.twenty_id, url, google, now.toISOString()]);
  }
}

async function sendGoogle(deps: PublishDeps, result: PublishResult, now: Date) {
  const { query } = deps;
  const due = await query<{ id: string; url: string; kind: string; attempts: number }>(
    `SELECT id, url, kind, attempts FROM job_notices
      WHERE status = 'pending' AND kind IN ('google_updated', 'google_deleted') AND next_attempt_at <= $1
      ORDER BY id LIMIT ${GOOGLE_PER_RUN}`,
    [now.toISOString()],
  );
  if (!due.length) return;
  if (!deps.google) {
    // Waits for the setup without spending attempts (docs/job-postings.md, "Google access").
    await query(`UPDATE job_notices SET last_error = 'Google access not set up', next_attempt_at = $2 WHERE id = ANY($1::bigint[])`, [
      due.map((d) => d.id),
      new Date(now.getTime() + 3600_000).toISOString(),
    ]);
    result.google.waiting += due.length;
    return;
  }
  let denied: string | null = null;
  for (const n of due) {
    const r = await deps.google.publish(n.url, n.kind === "google_updated" ? "URL_UPDATED" : "URL_DELETED");
    if (r.outcome === "ok") {
      await query("UPDATE job_notices SET status = 'done', done_at = now(), last_error = NULL WHERE id = $1", [n.id]);
      result.google.sent++;
      continue;
    }
    if (r.outcome === "quota") {
      // The day's 200 are spent: try again after the reset (midnight Pacific is 12:30 or 13:30 in India).
      await query(`UPDATE job_notices SET last_error = $1, next_attempt_at = $2 WHERE status = 'pending' AND kind IN ('google_updated', 'google_deleted')`, [
        r.detail,
        new Date(now.getTime() + 6 * 3600_000).toISOString(),
      ]);
      result.google.waiting += due.length - result.google.sent - result.google.failed;
      break;
    }
    const attempts = n.attempts + 1;
    const dead = attempts >= GOOGLE_MAX_ATTEMPTS;
    await query("UPDATE job_notices SET attempts = $2, last_error = $3, status = $4, next_attempt_at = $5 WHERE id = $1", [
      n.id, attempts, r.detail, dead ? "dead" : "pending", new Date(now.getTime() + Math.min(2 ** attempts, 360) * 60_000).toISOString(),
    ]);
    result.google.failed++;
    if (r.outcome === "denied") {
      denied = r.detail;
      break;
    }
  }
  // The hub hears when Google starts refusing, and when it accepts again: a change, not every run.
  const [flag] = await query<{ firing: boolean }>("SELECT firing FROM job_alerts WHERE key = 'google_denied'");
  const wasFiring = flag?.firing ?? false;
  const firing = denied !== null ? true : result.google.sent > 0 ? false : wasFiring;
  if (firing === wasFiring) return;
  await query(
    "INSERT INTO job_alerts (key, firing, at) VALUES ('google_denied', $1, now()) ON CONFLICT (key) DO UPDATE SET firing = EXCLUDED.firing, at = now()",
    [firing],
  );
  await deps.notify({
    source: "platform",
    type: "platform.jobs_google_denied",
    severity: "warning",
    dedupeKey: "jobs:google-denied",
    status: firing ? "firing" : "resolved",
    title: "Google refuses the job posting notices",
    summary: firing
      ? `The Indexing API answered: ${denied!.slice(0, 200)}. Check that jobs-indexing is an Owner of sc-domain:vayasyaseva.com in Search Console (docs/job-postings.md).`
      : "Google refuses the job posting notices",
  }).catch(() => false);
}

async function sendIndexNow(deps: PublishDeps, result: PublishResult) {
  const due = await deps.query<{ id: string; url: string; attempts: number }>(
    `SELECT id, url, attempts FROM job_notices WHERE status = 'pending' AND kind = 'indexnow' AND next_attempt_at <= now() ORDER BY id LIMIT 500`,
  );
  if (!due.length) return;
  let r: { ok: boolean; status: number };
  try {
    r = await deps.indexNow([...new Set(due.map((d) => d.url))]);
  } catch (err) {
    r = { ok: false, status: 0 };
    result.errors.push(`indexnow: ${message(err)}`);
  }
  const ids = due.map((d) => d.id);
  if (r.ok) {
    await deps.query("UPDATE job_notices SET status = 'done', done_at = now() WHERE id = ANY($1::bigint[])", [ids]);
    result.indexNow += due.length;
  } else {
    await deps.query(
      `UPDATE job_notices SET attempts = attempts + 1, last_error = $2, next_attempt_at = now() + make_interval(mins => least(power(2, attempts + 1)::int, 360)),
              status = CASE WHEN attempts + 1 >= 8 THEN 'dead' ELSE 'pending' END
        WHERE id = ANY($1::bigint[])`,
      [ids, `IndexNow HTTP ${r.status}`],
    );
  }
}

const message = (err: unknown) => (err instanceof Error ? err.message : String(err)).slice(0, 300);
