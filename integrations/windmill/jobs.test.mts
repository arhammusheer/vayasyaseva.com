// Job postings (jobs/lib/*, packages/contracts/src/openings.ts): codes, slugs
// and dates; a Twenty record as the public opening, with the crew request's
// fallbacks and the problems staff are told about; and whole publish runs on
// a real Postgres (test-db.mts) with Twenty, the CDN, the site, Google and
// IndexNow faked: published once, checked before Google hears, taken down
// with URL_DELETED, written back to Twenty only on change.
import assert from "node:assert/strict";
import test from "node:test";
import { LEADS_SCHEMA, testDb } from "./test-db.mts";
import {
  closesAt,
  codeFromBytes,
  codeOfPagePath,
  codeOfSegment,
  isPastValidThrough,
  lookupOpening,
  openingPath,
  parseFeed,
  slugify,
  type OpeningsFeed,
} from "../../packages/contracts/src/openings.ts";
import { buildOpening, type Rec } from "./jobs/lib/posting.ts";
import { runPublish, type PublishDeps } from "./jobs/lib/run-publish.ts";
import type { GoogleIndexing, GoogleNoticeType, GoogleResult } from "./jobs/lib/google.ts";
import type { Twenty, TwentyRecord } from "./talent/lib/twenty.ts";
import type { EmitInput } from "./notify/lib/emit.ts";

// --- codes, slugs, dates ---------------------------------------------------------------

test("codes avoid look-alike characters and read back from URLs and page paths", () => {
  const code = codeFromBytes([0, 1, 2, 3, 4, 255]);
  assert.match(code, /^[2-9a-hjkmnp-z]{6}$/);
  assert.equal(codeOfSegment(`packing-helper-sidcul-haridwar-${code}`), code);
  assert.equal(codeOfSegment(code), code);
  assert.equal(codeOfSegment("packing-helper-sidcul-haridwar-7k2m9o"), null, "o is not in the alphabet");
  assert.equal(codeOfSegment("Packing-7k2m9q"), null);
  assert.equal(codeOfPagePath("/jobs/open/packing-helper-7k2m9q"), "7k2m9q");
  assert.equal(codeOfPagePath("/jobs/packing"), null);
  assert.equal(codeOfPagePath("/jobs/open/x/7k2m9q"), null);
  assert.equal(openingPath({ slug: "packing-helper", code: "7k2m9q" }), "/jobs/open/packing-helper-7k2m9q");
});

test("slugs are short ASCII words", () => {
  assert.equal(slugify("Packing helper SIDCUL, Haridwar"), "packing-helper-sidcul-haridwar");
  assert.equal(slugify("Forklift operator (Reach truck) & loader"), "forklift-operator-reach-truck-and-loader");
  assert.equal(slugify("पैकिंग"), "job");
  assert.ok(slugify("word ".repeat(40)).length <= 60);
});

test("an opening is open through the end of its validThrough day in India", () => {
  assert.equal(closesAt("2026-12-31").toISOString(), "2026-12-31T18:29:59.999Z");
  assert.equal(isPastValidThrough("2026-12-31", new Date("2026-12-31T18:29:00Z")), false);
  assert.equal(isPastValidThrough("2026-12-31", new Date("2026-12-31T18:31:00Z")), true);
});

// --- a Twenty record as an opening -------------------------------------------------------

const NOW = new Date("2026-12-01T06:00:00Z");
const POST_ID = "0b6f8c1e-0d5a-4f43-9f43-2c1d7d1f0a01";
const CREW_ID = "5c2e9a7b-8f1d-4c3a-a1b2-3d4e5f607182";
const CREW: Rec = { id: CREW_ID, cluster: "HARIDWAR", offerPlace: "SIDCUL, Haridwar", crewSize: 20, startDate: "2026-12-08", stayAndFood: null, name: "Acme Foods packing" };
const posting = (over: Record<string, unknown> = {}): Rec => ({
  id: POST_ID,
  name: "Packing helper",
  status: "OPEN",
  jobRole: "PACKING",
  opportunityId: CREW_ID,
  payFrom: 600,
  payPer: "DAY",
  payBasis: "WITH_EMPLOYER_PF_ESI",
  shift: "ROTATING",
  hoursPerDay: 8,
  education: "CLASS_10",
  experience: "FRESHER",
  applyBy: "2026-12-20",
  detailsEn: "Packing food cartons on a line. Canteen on site.",
  detailsHi: null,
  pincode: "249403",
  updatedAt: "2026-12-01T05:59:00Z",
  ...over,
});

test("a complete posting becomes an opening, with the crew request filling the gaps", () => {
  const built = buildOpening(posting(), CREW, { code: "7k2m9q", slug: null, datePosted: null }, NOW);
  assert.ok(built.ok, JSON.stringify(built));
  const o = built.opening;
  assert.equal(o.slug, "packing-helper-sidcul-haridwar");
  assert.equal(o.cluster, "haridwar");
  assert.equal(o.region, "Uttarakhand");
  assert.equal(o.locality, "SIDCUL, Haridwar");
  assert.equal(o.openings, 20);
  assert.equal(o.startDate, "2026-12-08");
  assert.deepEqual(o.pay, { from: 600, to: null, per: "day", basis: "with-employer-pf-esi" });
  assert.equal(o.education, "10th");
  assert.equal(o.experience, "fresher");
  assert.equal(o.shift, "rotating");
  assert.deepEqual(o.details, { "en-IN": "Packing food cartons on a line. Canteen on site." });
  assert.deepEqual(built.defaults, ["cluster", "place", "openings", "start"]);
  // Nothing from the crew request's name (the client) gets through.
  assert.ok(!JSON.stringify(o).includes("Acme"));
});

test("Apply by defaults to 30 days and may not run past 90", () => {
  const built = buildOpening(posting({ applyBy: null }), CREW, { code: "7k2m9q", slug: null, datePosted: null }, NOW);
  assert.ok(built.ok);
  assert.equal(built.opening.validThrough, "2026-12-31");
  const far = buildOpening(posting({ applyBy: "2027-04-01" }), CREW, { code: "7k2m9q", slug: null, datePosted: null }, NOW);
  assert.ok(!far.ok && far.problems.some((p) => /more than 90 days/.test(p)));
});

test("what staff must fix is said in words", () => {
  const built = buildOpening(
    posting({ jobRole: null, payBasis: null, detailsEn: "Call 98765 43210 for details", name: "URGENT!! ₹600 packing" }),
    { ...CREW, offerPlace: null },
    { code: "7k2m9q", slug: null, datePosted: null },
    NOW,
  );
  assert.ok(!built.ok);
  const all = built.problems.join(" ");
  assert.match(all, /Pick the Role/);
  assert.match(all, /Pay basis/);
  assert.match(all, /phone number out of Details \(en-IN\)/);
  assert.match(all, /Place \(for workers\)/);
  assert.match(all, /no pay, codes/);
  const other = buildOpening(posting({ cluster: "OTHER" }), CREW, { code: "7k2m9q", slug: null, datePosted: null }, NOW);
  assert.ok(!other.ok && other.problems.some((p) => /other than Other/.test(p)));
});

test("a slug, once published, stays when the title changes", () => {
  const built = buildOpening(posting({ name: "Packing helper (night)" }), CREW, { code: "7k2m9q", slug: "packing-helper-sidcul-haridwar", datePosted: "2026-11-30T10:00:00Z" }, NOW);
  assert.ok(built.ok);
  assert.equal(built.opening.slug, "packing-helper-sidcul-haridwar");
  assert.equal(built.opening.title, "Packing helper (night)");
});

// --- whole runs ------------------------------------------------------------------------------

function fakeTwenty(postings: Rec[], crews: Rec[]) {
  const store = new Map<string, Map<string, TwentyRecord>>([
    ["jobPostings", new Map(postings.map((p) => [p.id, { ...p }]))],
    ["opportunities", new Map(crews.map((c) => [c.id, { ...c }]))],
  ]);
  const updates: { id: string; body: Record<string, unknown> }[] = [];
  const list = (plural: string, filter: string) => {
    const all = [...(store.get(plural)?.values() ?? [])];
    const m = /^id\[in\]:(.*)$/.exec(filter);
    return m ? all.filter((r) => (JSON.parse(m[1]) as string[]).includes(r.id)) : all;
  };
  const crm: Twenty = {
    async find(plural, filter) {
      return list(plural, filter);
    },
    async findPage(plural, filter) {
      return { records: list(plural, filter), next: null };
    },
    async create() {
      throw new Error("not used");
    },
    async update(plural, id, body) {
      updates.push({ id, body });
      Object.assign(store.get(plural)!.get(id)!, body);
    },
    async remove() {
      return true;
    },
  };
  return { crm, store, updates };
}

function harness(opts: { google?: "ok" | "none" | "denied" } = {}) {
  let now = NOW;
  let feed: OpeningsFeed | null = null;
  const uploads: string[] = [];
  const google: { url: string; type: GoogleNoticeType }[] = [];
  const indexed: string[] = [];
  const events: EmitInput[] = [];
  let codes = 0;
  const site = "https://www.vayasyaseva.com";
  const pagesOf = (code: string, slug: string) => ["en-in", "hi-in", "hi-latn-in"].map((l) => `${site}/${l}/jobs/open/${slug}-${code}`);
  const deps = (query: PublishDeps["query"], crm: Twenty): PublishDeps => ({
    query,
    crm,
    async putFeed(json) {
      uploads.push(json);
      feed = parseFeed(JSON.parse(json));
    },
    async revalidate() {
      const pages: Record<string, string[]> = {};
      for (const o of feed!.openings) pages[o.code] = pagesOf(o.code, o.slug);
      for (const c of feed!.closed) pages[c.code] = pagesOf(c.code, c.slug);
      return pages;
    },
    async fetchPage(url) {
      const code = url.slice(-6);
      const hit = lookupOpening(feed!, code, now);
      if (hit.state === "open") {
        return { status: 200, body: `<script type="application/ld+json">{"@type":"JobPosting"}</script><main data-opening-version="${hit.opening.updatedAt}"></main>` };
      }
      return { status: hit.state === "closed" ? 410 : 404, body: "" };
    },
    google:
      opts.google === "none"
        ? null
        : ({
            async publish(url: string, type: GoogleNoticeType): Promise<GoogleResult> {
              if (opts.google === "denied") return { outcome: "denied", detail: "HTTP 403 Permission denied. Failed to verify the URL ownership." };
              google.push({ url, type });
              return { outcome: "ok" };
            },
          } satisfies GoogleIndexing),
    async indexNow(urls) {
      indexed.push(...urls);
      return { ok: true, status: 200 };
    },
    async notify(e) {
      events.push(e);
      return true;
    },
    now: () => now,
    newCode: () => ["7k2m9q", "8n3p4r", "9s5t6u"][codes++],
  });
  return { deps, uploads, google, indexed, events, setNow: (d: Date) => (now = d), feed: () => feed };
}

test("an open posting goes up once, is checked live, and Google and IndexNow hear about each language", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const twenty = fakeTwenty([posting()], [CREW]);
  const h = harness();
  const first = await runPublish(h.deps(query, twenty.crm));
  assert.equal(first.feed, "published");
  assert.equal(first.verified, 1);
  assert.equal(first.google.sent, 3);
  assert.deepEqual(new Set(h.google.map((g) => g.type)), new Set(["URL_UPDATED"]));
  assert.equal(h.indexed.length, 3);
  assert.equal(h.feed()!.openings[0].code, "7k2m9q");
  const written = twenty.store.get("jobPostings")!.get(POST_ID)!;
  assert.equal(written.code, "VS-O-7K2M9Q");
  assert.equal(written.siteStatus, "LIVE");
  assert.equal(written.pageUrl, "https://www.vayasyaseva.com/en-in/jobs/open/packing-helper-sidcul-haridwar-7k2m9q");
  assert.match(String(written.publishNote), /Filled from the crew request/);
  assert.ok(written.googleNotifiedAt);

  // Nothing changed: no upload, no notice, no write (our own write-back is not a change).
  const writes = twenty.updates.length;
  const second = await runPublish(h.deps(query, twenty.crm));
  assert.equal(second.feed, "unchanged");
  assert.equal(h.uploads.length, 1);
  assert.equal(h.google.length, 3);
  assert.equal(twenty.updates.length, writes);
});

test("a real change is published again; a broken edit keeps the last good version up", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const twenty = fakeTwenty([posting()], [CREW]);
  const h = harness();
  await runPublish(h.deps(query, twenty.crm));
  twenty.store.get("jobPostings")!.get(POST_ID)!.payFrom = 650;
  h.setNow(new Date(NOW.getTime() + 60_000));
  const changed = await runPublish(h.deps(query, twenty.crm));
  assert.equal(changed.feed, "published");
  assert.equal(h.feed()!.openings[0].pay!.from, 650);
  assert.equal(h.google.length, 6);

  twenty.store.get("jobPostings")!.get(POST_ID)!.payBasis = null;
  h.setNow(new Date(NOW.getTime() + 120_000));
  const broken = await runPublish(h.deps(query, twenty.crm));
  assert.equal(broken.feed, "unchanged");
  assert.equal(h.feed()!.openings[0].pay!.from, 650);
  const rec = twenty.store.get("jobPostings")!.get(POST_ID)!;
  assert.equal(rec.siteStatus, "LIVE");
  assert.match(String(rec.publishNote), /Changes not published.*Pay basis/);
});

test("Filled takes it down: 410, URL_DELETED for every language, the record says so", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const twenty = fakeTwenty([posting()], [CREW]);
  const h = harness();
  await runPublish(h.deps(query, twenty.crm));
  twenty.store.get("jobPostings")!.get(POST_ID)!.status = "FILLED";
  h.setNow(new Date(NOW.getTime() + 60_000));
  const r = await runPublish(h.deps(query, twenty.crm));
  assert.equal(r.removedNow, 1);
  assert.equal(h.feed()!.openings.length, 0);
  assert.equal(h.feed()!.closed[0].code, "7k2m9q");
  assert.deepEqual(h.google.slice(3).map((g) => g.type), ["URL_DELETED", "URL_DELETED", "URL_DELETED"]);
  const rec = twenty.store.get("jobPostings")!.get(POST_ID)!;
  assert.equal(rec.siteStatus, "REMOVED");
  assert.ok(rec.removedAt);
});

test("past Apply by it comes down by itself and the status reads Expired", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const twenty = fakeTwenty([posting()], [CREW]);
  const h = harness();
  await runPublish(h.deps(query, twenty.crm));
  h.setNow(new Date("2026-12-20T18:31:00Z"));
  const r = await runPublish(h.deps(query, twenty.crm));
  assert.equal(r.removedNow, 1);
  const rec = twenty.store.get("jobPostings")!.get(POST_ID)!;
  assert.equal(rec.status, "EXPIRED");
  assert.equal(rec.siteStatus, "REMOVED");
  assert.equal(h.google.at(-1)!.type, "URL_DELETED");
});

test("an incomplete posting is held with a note, and never reaches the feed", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const twenty = fakeTwenty([posting({ jobRole: null })], [CREW]);
  const h = harness();
  const r = await runPublish(h.deps(query, twenty.crm));
  assert.equal(r.held, 1);
  assert.equal(h.feed()?.openings.length ?? 0, 0);
  const rec = twenty.store.get("jobPostings")!.get(POST_ID)!;
  assert.equal(rec.siteStatus, "HELD");
  assert.match(String(rec.publishNote), /Pick the Role/);
  assert.equal(h.google.length, 0);
});

test("without Google access the notices wait; a 403 tells the hub once", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const twenty = fakeTwenty([posting()], [CREW]);
  const none = harness({ google: "none" });
  const r = await runPublish(none.deps(query, twenty.crm));
  assert.equal(r.google.waiting, 3);
  assert.equal(r.indexNow, 3, "IndexNow does not wait for Google");
  const [{ pending }] = await query<{ pending: number }>("SELECT count(*)::int AS pending FROM job_notices WHERE status = 'pending' AND attempts = 0");
  assert.equal(pending, 3);

  await query("UPDATE job_notices SET next_attempt_at = $1", [new Date(NOW.getTime() - 60_000).toISOString()]);
  const denied = harness({ google: "denied" });
  await runPublish(denied.deps(query, twenty.crm));
  assert.equal(denied.events.length, 1);
  assert.equal(denied.events[0].type, "platform.jobs_google_denied");
  assert.equal(denied.events[0].status, "firing");
  await query("UPDATE job_notices SET next_attempt_at = $1", [new Date(NOW.getTime() - 60_000).toISOString()]);
  await runPublish(denied.deps(query, twenty.crm));
  assert.equal(denied.events.length, 1, "still firing: not sent again");
});

test("an application from an opening's page is linked to its posting; any failure leaves it unlinked", async () => {
  const { postingOfPage } = await import("./talent/lib/crm.ts");
  const filters: string[] = [];
  const crm = {
    async find(plural: string, filter: string) {
      filters.push(`${plural} ${filter}`);
      return filter.includes("VS-O-7K2M9Q") ? [{ id: "p-1" }] : [];
    },
  } as unknown as Twenty;
  assert.equal(await postingOfPage(crm, "/jobs/open/packing-helper-sidcul-haridwar-7k2m9q"), "p-1");
  assert.deepEqual(filters, ['jobPostings code[eq]:"VS-O-7K2M9Q"']);
  assert.equal(await postingOfPage(crm, "/jobs/packing"), null);
  assert.equal(filters.length, 1, "no lookup for other pages");
  const failing = { async find() { throw new Error("Twenty GET /jobPostings: HTTP 404"); } } as unknown as Twenty;
  assert.equal(await postingOfPage(failing, "/jobs/open/packing-helper-7k2m9q"), null);
});
