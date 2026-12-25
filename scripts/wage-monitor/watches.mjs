// Pages watched for someone outside the company (watches.json;
// docs/wage-monitor.md "Watches for other people"). They run with the daily
// monitor but stay apart from it: a change here is never a compliance alert,
// it becomes one watch.source_changed event, which the notification hub sends
// as a branded email to the people listed for that watch in the Windmill
// variable f/notify/watch_recipients. No name or address belongs in this repo.
//
// A watched page is a table with a document link in each row. A row is known
// by its link: a link never seen before is new; the same link with another
// title, date or size (or, for `hash` links, another file) is updated. Rows
// that move to a later page or drop off are not news. With `match` (and
// `ignore`) only the rows whose title fits are reported; the rest are
// recorded, so changing the pattern later does not dig up old rows.
import { sha256, decodeEntities } from "./extract.mjs";

export const WATCH_FAIL_DAYS = 3;
/** More than the pages hold; keeps the event's body under the hub's 20 000 characters. */
export const MAX_ITEMS = 25;
const TITLE_MAX = 300;
const BODY_BUDGET = 18_000;

const cellText = (html) => decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** The rows of a page's tables that link a document: title, date (as printed), size and URL. */
export function tableDocuments(html, baseUrl) {
  const found = new Map();
  const clean = html.replace(/<!--[\s\S]*?-->/g, " ");
  for (const [, row] of clean.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const href = /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/i.exec(row);
    if (!href) continue;
    let url;
    try {
      url = new URL(decodeEntities(href[1]).trim(), baseUrl);
    } catch {
      continue;
    }
    if (url.protocol !== "https:") continue;
    url.hash = "";
    const cells = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => cellText(m[1]));
    const date = cells.find((c) => /^\d{1,2}[-/.]\d{1,2}[-/.]\d{4}$/.test(c)) ?? null;
    const size = /\(([\d.,]+\s*[KMG]?B)\)/i.exec(cells.join(" "))?.[1] ?? null;
    // The title is the longest cell once the serial number, the date and the download cell are set aside.
    const title = cells.filter((c) => c !== date && !/^\d+$/.test(c) && !/^(download|view)\b/i.test(c)).sort((a, b) => b.length - a.length)[0];
    if (title && !found.has(url.href)) found.set(url.href, { url: url.href, title: title.slice(0, TITLE_MAX), date, size });
  }
  return [...found.values()];
}

const signature = (item) => sha256(Buffer.from([item.title, item.date ?? "", item.size ?? ""].join("\n"))).slice(0, 12);

/** Everything wrong with watches.json, empty when it is fine. */
export function watchProblems(registry) {
  const problems = [];
  const ids = new Set();
  for (const w of registry.watches ?? []) {
    if (!/^[a-z0-9-]+$/.test(w.id ?? "") || ids.has(w.id)) problems.push(`watch id ${w.id} must be unique, lower case and hyphenated`);
    ids.add(w.id);
    if (!w.name || !w.pages?.length) problems.push(`watch ${w.id} needs a name and pages`);
    for (const p of w.pages ?? []) for (const url of [p.url, ...(p.more ?? [])]) if (!/^https:\/\//.test(url ?? "")) problems.push(`watch ${w.id}: ${url} must be an https URL`);
  }
  return problems;
}

/** Reads one page (all its URLs) against its snapshot. `error` when it could not be read; the snapshot then keeps what it had. */
async function checkPage(page, prev, fetcher) {
  const urls = [page.url, ...(page.more ?? [])];
  const items = [];
  for (const url of urls) {
    const res = await fetcher(url);
    if (!res.ok) return { error: res.status ? `HTTP ${res.status}` : res.error || "no response" };
    const rows = tableDocuments(res.body.toString("utf8"), url);
    // A maintenance or block page answers 200 with no table: not a page whose notices were all removed.
    if (!rows.length) return { error: "no documents listed" };
    for (const row of rows) if (!items.some((i) => i.url === row.url)) items.push(row);
  }
  const hashed = page.hash ? new RegExp(page.hash, "i") : null;
  const match = page.match ? new RegExp(page.match, "i") : null;
  const ignore = page.ignore ? new RegExp(page.ignore, "i") : null;
  const seen = { ...prev?.seen };
  const changes = [];
  for (const item of items) {
    const before = seen[item.url];
    const next = { sig: signature(item) };
    if (hashed?.test(item.url)) {
      const file = await fetcher(item.url);
      if (file.ok && file.body.subarray(0, 1024).includes("%PDF-")) next.sha256 = sha256(file.body);
      else if (before?.sha256) next.sha256 = before.sha256;
    }
    seen[item.url] = next;
    if (!prev?.seen) continue;
    const replaced = before?.sha256 && next.sha256 && before.sha256 !== next.sha256;
    if (before && before.sig === next.sig && !replaced) continue;
    if ((match && !match.test(item.title)) || ignore?.test(item.title)) continue;
    changes.push({ page: page.id, kind: before ? "updated" : "new", ...item, version: next.sha256 ?? next.sig });
  }
  return { seen, changes, count: items.length };
}

/**
 * Checks every watch. Returns the snapshot to save, one hub event per watch
 * that changed, an internal note (compliance.source_unreachable, the digest)
 * for a page that has not loaded for WATCH_FAIL_DAYS days, and a line per
 * page for the run summary. A first run records and reports nothing.
 */
export async function runWatches(watches, { previous = {}, fetcher, today }) {
  const state = { ...previous };
  const events = [];
  const notes = [];
  for (const watch of watches) {
    const pages = { ...previous[watch.id]?.pages };
    const changes = [];
    for (const page of watch.pages) {
      const prev = pages[page.id];
      const result = await checkPage(page, prev, fetcher);
      const at = `${watch.name}, ${page.name}`;
      if (result.error) {
        const failing = { since: today, days: 0, lastDay: null, ...prev?.failing };
        if (failing.lastDay !== today) Object.assign(failing, { days: failing.days + 1, lastDay: today });
        pages[page.id] = { ...prev, failing };
        notes.push(`${at}: not read (${result.error}), day ${failing.days}.`);
        if (failing.days >= WATCH_FAIL_DAYS) events.push(unreachableEvent(watch, page, failing, result.error));
        continue;
      }
      pages[page.id] = { seen: result.seen };
      changes.push(...result.changes);
      notes.push(`${at}: ${prev?.seen ? `${result.changes.length} new or updated of ${result.count}` : `${result.count} recorded as a baseline`}.`);
    }
    state[watch.id] = { pages };
    if (changes.length) events.push(watchEvent(watch, changes));
  }
  return { state, events, notes };
}

/** The hub event for one watch's changes. The body is JSON, read by the hub's notify/lib/watch.ts. */
export function watchEvent(watch, changes) {
  const items = changes.slice(0, MAX_ITEMS).map((c) => ({ page: c.page, kind: c.kind, title: c.title, date: c.date, size: c.size, url: c.url }));
  const pages = watch.pages.map((p) => ({ id: p.id, name: p.name, url: p.url }));
  const body = () => JSON.stringify({ watch: watch.id, name: watch.name, items, more: changes.length - items.length, pages });
  while (items.length > 1 && body().length > BODY_BUDGET) items.pop();
  const key = changes.map((c) => `${c.url} ${c.version}`).sort().join("\n");
  return {
    source: "compliance",
    type: "watch.source_changed",
    severity: "notice",
    dedupeKey: `watch:${watch.id}:${sha256(Buffer.from(key)).slice(0, 16)}`,
    title: `${watch.name}: ${plural(changes.length, "document")} new or updated`,
    summary: `Sent to the people who follow the ${watch.name} watch (docs/wage-monitor.md).`,
    body: body(),
    link: { label: watch.pages[0].name, url: watch.pages[0].url },
  };
}

/** Ours to fix, so it goes to us (the daily digest), once per outage. */
function unreachableEvent(watch, page, failing, error) {
  return {
    source: "compliance",
    type: "compliance.source_unreachable",
    severity: "info",
    dedupeKey: `watch:${watch.id}:${page.id}:unreachable:${failing.since}`,
    title: `${watch.name} watch: ${page.name} does not load`,
    summary: `Not read since ${failing.since} (${error}). It may have moved: update scripts/wage-monitor/watches.json.`,
    link: { label: "The page", url: page.url },
  };
}
