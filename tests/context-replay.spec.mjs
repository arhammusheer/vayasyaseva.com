// The weight-tuning replay (scripts/context-replay.mjs, scripts/lib/context-replay.mjs):
// a session rebuilt from Umami's page views, events, geo and session data reproduces what the site decided,
// picks and form starts become the truths it is scored on, and a candidate's
// changed decisions are grouped by scenario.
import assert from "node:assert/strict";
import test from "node:test";
import {
  checkCandidate,
  diffs,
  eventProps,
  fidelitySummary,
  loadEngine,
  prepareSession,
  score,
  toDumpSession,
  wilson,
  withWeights,
} from "../scripts/lib/context-replay.mjs";

const e = await loadEngine();
const T0 = Date.UTC(2026, 10, 2, 5);
const S = 1000;

// Umami's session geo for a visitor in Roorkee (region as Umami stores it).
const ROORKEE = { country: "IN", region: "IN-UT", city: "Roorkee" };
const sessionData = (over) => ({ ctx_v: e.version, ctx_band: "unknown", ctx_intent: "none", ctx_aud: "unknown", ctx_basis: "none", ...over });

// A Haridwar ad from Roorkee: lands on /jobs/haridwar, opens 10th pass,
// taps "Jobs in Bengaluru", starts the form and answers Bengaluru North.
const adSession = {
  id: "s-ad",
  language: "hi-IN",
  holdout: false,
  geo: ROORKEE,
  // The site's last decision, kept as session data.
  ctx: sessionData({ ctx_band: "stated", ctx_intent: "bengaluru", ctx_aud: "jobs", ctx_basis: "stated" }),
  events: [
    { at: T0, type: "view", path: "/hi-in/jobs/haridwar", query: "cluster=haridwar&utm_campaign=search_jobs_haridwar&gclid=x" },
    { at: T0 + 20 * S, type: "view", path: "/hi-in/jobs/10th-pass", query: "" },
    { at: T0 + 40 * S, type: "event", path: "/hi-in/jobs/10th-pass", name: "market_pick", data: { market: "bengaluru", surface: "jobs-row", outcome: "corrected", decided: "haridwar", band: "confident", position: 2, explicit: "yes", v: e.version } },
    { at: T0 + 60 * S, type: "event", path: "/hi-in/jobs/10th-pass", name: "job_form_start", data: {} },
    { at: T0 + 90 * S, type: "event", path: "/hi-in/jobs/10th-pass", name: "job_form_step", data: { step: "area", answer: "bengaluru:north", area_source: "decision", decided: "bengaluru" } },
  ],
};

// An organic visitor from Roorkee reading the crew page, then starting the crew form.
const clientSession = {
  id: "s-client",
  language: "en-IN",
  holdout: true,
  geo: ROORKEE,
  ctx: null,
  events: [
    { at: T0, type: "view", path: "/en-in/minimum-wages/uttarakhand", query: "" },
    { at: T0 + 30 * S, type: "view", path: "/en-in/contact", query: "" },
    { at: T0 + 31 * S, type: "event", path: "/en-in/contact", name: "contact_form_start", data: {} },
  ],
};

test("a rebuilt session reproduces the site's last decision", () => {
  const s = prepareSession(adSession, e);
  assert.deepEqual(
    s.checks.map((c) => [c.match, c.replayed.band, c.replayed.intent]),
    [[true, "stated", "bengaluru"]],
  );
  // Before the tap the rebuild had the ad's market first, as the site did (market_pick decided=haridwar).
  assert.deepEqual(e.resolveContext(s.truths[0].signals, e.tables).region.markets, ["haridwar"]);
  // No session data for this model: nothing to check against.
  assert.deepEqual(prepareSession(clientSession, e).checks, []);
  assert.equal(fidelitySummary([s]).rate, 1);
  // The pick, the form start and the area answer are the truths, each with the signals from before it.
  assert.deepEqual(
    s.truths.map((t) => [t.kind, t.truth]),
    [
      ["link", "bengaluru"],
      ["audience", "jobs"],
      ["answer", "bengaluru"],
    ],
  );
  assert.equal(s.indianJobSeeker, true);
});

test("scores: a confident miss, a stated answer, the audience", () => {
  const { metrics } = score([prepareSession(adSession, e), prepareSession(clientSession, e)], e, e.tables);
  assert.deepEqual([metrics.confident.hit, metrics.confident.n], [0, 1]);
  // After the tap the form's answer agrees with a stated decision: not a test of the guess.
  assert.deepEqual([metrics.restated.hit, metrics.restated.n], [1, 1]);
  assert.equal(metrics.formCorrection.n, 0);
  assert.deepEqual([metrics.audience.hit, metrics.audience.n], [2, 2]);
  assert.deepEqual([metrics.askRate.hit, metrics.askRate.n], [0, 1]);
});

test("a candidate's changed decisions are grouped by scenario", () => {
  const prepared = [prepareSession(adSession, e)];
  const base = score(prepared, e, e.tables);
  const cand = score(prepared, e, withWeights(e.tables, { jobs: { param: 0, utm: 0, landing: 0, agree: 0, page: 0, view: 0 } }));
  const changed = diffs(base, cand).filter((g) => g.kind === "link");
  assert.equal(changed.length, 1);
  assert.equal(changed[0].before, "confident haridwar");
  assert.match(changed[0].scenario, /arrival param haridwar, utm haridwar, landed haridwar/);
  assert.match(changed[0].scenario, /IP IN\/UK\/haridwar/);
  assert.deepEqual(changed[0].truths, { bengaluru: 1 });
});

test("candidates: only known weights, numbers only; the base tables untouched", () => {
  assert.deepEqual(checkCandidate(e.tables, { name: "ok", jobs: { ipCity: 4 }, bands: { leaningPoints: 4 } }), []);
  assert.deepEqual(checkCandidate(e.tables, { jobs: { ipcity: 4 }, region: {}, audience: { margin: "4" } }), [
    "unknown weight jobs.ipcity",
    'unknown group "region" (jobs, business, audience, bands, days)',
    "audience.margin must be a number",
  ]);
  const t = withWeights(e.tables, { jobs: { ipCity: 1 } });
  assert.equal(t.weights.jobs.ipCity, 1);
  assert.notEqual(e.tables.weights.jobs.ipCity, 1);
  assert.equal(t.weights.business.ipCity, e.tables.weights.business.ipCity);
});

test("Umami rows become the dump's session; intervals", () => {
  assert.deepEqual(
    eventProps([
      { dataKey: "v", dataType: 2, numberValue: "4", stringValue: "4.0000" },
      { dataKey: "band", dataType: 1, stringValue: "leaning" },
    ]),
    { v: 4, band: "leaning" },
  );
  const dumped = toDumpSession(
    { id: "u1", language: "hi-IN", country: "IN", region: "IN-PB", city: "Jalandhar" },
    [
      { createdAt: "2026-11-02T05:00:01.000Z", urlPath: "/en-in", urlQuery: "", eventType: 2, eventName: "market_pick", eventId: "e2" },
      { createdAt: "2026-11-02T05:00:00.000Z", urlPath: "/en-in", urlQuery: "cluster=punjab", eventType: 1, eventName: null, eventId: "e1" },
    ],
    { e2: { market: "punjab" } },
    [
      { dataKey: "holdout", dataType: 1, stringValue: "yes" },
      { dataKey: "locale", dataType: 1, stringValue: "en-IN" },
      { dataKey: "ctx_v", dataType: 2, numberValue: "9" },
      { dataKey: "ctx_band", dataType: 1, stringValue: "leaning" },
    ],
  );
  assert.deepEqual(dumped, {
    id: "u1",
    language: "hi-IN",
    holdout: true,
    ctx: { ctx_v: 9, ctx_band: "leaning" },
    geo: { country: "IN", region: "IN-PB", city: "Jalandhar" },
    events: [
      { at: Date.parse("2026-11-02T05:00:00.000Z"), path: "/en-in", query: "cluster=punjab", type: "view" },
      { at: Date.parse("2026-11-02T05:00:01.000Z"), path: "/en-in", query: "", type: "event", name: "market_pick", data: { market: "punjab" } },
    ],
  });
  assert.equal(wilson({ hit: 0, n: 0 }), null);
  const [lo, hi] = wilson({ hit: 85, n: 100 });
  assert.ok(lo > 0.76 && lo < 0.78 && hi > 0.9 && hi < 0.92);
});
