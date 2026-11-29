// The measurement module's pure layer (src/lib/measurement): the registry,
// notice and catalogue agree with each other and with the docs. There is no
// consent banner (owner decision, 29 Nov 2026): every purpose runs where the
// build can run it. The browser side is pinned by tests/measurement.spec.mjs
// (pnpm measurement:check).
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { importTs, root } from "../scripts/lib/register-ts.mjs";

const { PURPOSES, PURPOSE_IDS, runs } = await importTs("src/lib/measurement/purposes.ts");
const { noticeRows } = await importTs("src/lib/measurement/notice.ts");
const { adsConfigSnippet } = await importTs("src/lib/measurement/vendors/gtag-snippets.ts");
const catalogue = await importTs("src/lib/measurement/catalogue/index.ts");
const routes = await importTs("src/lib/measurement/routes.ts");
const { privacyContent } = await importTs("src/content/privacy.ts");
const { privacyRetentionProblems } = await import("../scripts/check-privacy-retention.mjs");

const PROD = { production: true, gaId: "G-TEST", googleAdsId: "AW-TEST", umamiWebsiteId: "u", metaPixelId: undefined };

test("every purpose runs where the build has its tool, with no consent gate", () => {
  for (const id of PURPOSE_IDS.filter((id) => id !== "meta-pixel")) assert.equal(runs(id, PROD), true, id);
  assert.equal(runs("ga4", { ...PROD, gaId: undefined }), false);
  assert.equal(runs("ads-measurement", { ...PROD, googleAdsId: undefined }), false);
  assert.equal(runs("replays", { ...PROD, umamiWebsiteId: undefined }), false);
  assert.equal(runs("meta-pixel", PROD), false, "Meta Pixel is dormant without an id");
  assert.equal(runs("meta-pixel", { ...PROD, metaPixelId: "1" }), true);
  assert.equal(runs("server-counts", { ...PROD, production: false }), false);
});

test("the Google Ads config turns on personalisation and enhanced conversions", () => {
  assert.equal(
    adsConfigSnippet("AW-TEST"),
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('config','AW-TEST',{allow_ad_personalization_signals:true,allow_enhanced_conversions:true});",
  );
});

test("the jobs submit contract keeps the ad click and ignores the old consent claim", async () => {
  const { jobsSubmitRequestSchema } = await importTs("src/lib/talent-intake/contract.ts");
  const click = { type: "gclid", id: "TeStClIcK-0123456789abcdef" };
  const body = { ticket: "t", phone: "9999900001", adult: true, consent: true, text: null, adClick: click };
  assert.deepEqual(jobsSubmitRequestSchema.parse(body).adClick, click);
  const old = jobsSubmitRequestSchema.parse({ ...body, measurement: { v: 9, choice: "required", legacyRefused: true } });
  assert.equal("measurement" in old, false, "pages built before 29 Nov 2026 still send it; it is dropped, not a 400");
});

test("the registry: unique ids and a privacy notice paragraph for every purpose", () => {
  assert.deepEqual(PURPOSES.map((p) => p.id), [...PURPOSE_IDS]);
  for (const p of PURPOSES) assert.ok(privacyContent.includes(p.notice.lead), `${p.id}: privacy.ts has no paragraph "${p.notice.lead}"`);
});

test("noticeRows() is today's §3 table", () => {
  const today = JSON.parse(readFileSync(join(root, "tests/fixtures/privacy-analytics-summary.json"), "utf8"));
  assert.deepEqual(noticeRows(), today);
});

test("the catalogue is well formed and agrees with the gateway's route tables", () => {
  const sinks = new Set(["umami", "ga4", "meta", "google-ads", "umami-server"]);
  const classes = new Set(["anonymous", "pseudonymous", "personal"]);
  for (const [id, spec] of Object.entries(catalogue.EVENTS)) {
    assert.ok(PURPOSE_IDS.includes(spec.purpose), `${id}: purpose`);
    assert.ok(spec.sinks.length && spec.sinks.every((s) => sinks.has(s)), `${id}: sinks`);
    assert.ok(Object.values(spec.props).every((c) => classes.has(c)), `${id}: data classes`);
    assert.ok(spec.source, `${id}: source`);
    assert.equal(spec.meta ?? null, routes.META_EVENTS[id] ?? null, `${id}: Meta mapping`);
    assert.equal(spec.ga4Name ?? null, routes.GA4_NAMES[id] ?? null, `${id}: GA4 name`);
    assert.equal(spec.startsForm ?? null, routes.FORM_STARTS[id] ?? null, `${id}: startsForm`);
    assert.equal(spec.completesForm ?? null, routes.FORM_DONE[id] ?? null, `${id}: completesForm`);
    if (spec.meta) assert.ok(spec.sinks.includes("meta"), `${id}: mapped to Meta, so meta is a sink`);
  }
  for (const name of catalogue.wireNames()) assert.ok(catalogue.resolveEvent(name), `${name} resolves`);
  assert.equal(catalogue.resolveEvent("no_such_event"), null);
  assert.deepEqual(catalogue.sanitise("job_form_start", { entry: "fresh", variant: "quick" }, ["umami", "ga4"]), []);
  assert.equal(catalogue.sanitise("job_form_start", { phone: "9999900001" }, ["umami"]).length, 1, "an undeclared property is reported");
  assert.equal(catalogue.sanitise("form_abandon_draft", { form: "quick", last_field: "agree" }, ["ga4"]).length, 1, "a draft sent to GA4 is reported");
  // The callback form is not a tracked form: its start and submit start and complete nothing.
  assert.equal(routes.formStep("contact_form_start", { form_type: "callback" }), null);
  assert.deepEqual(routes.formStep("contact_form_start", { form_type: "contact" }), { form: "contact", at: "start" });
  assert.deepEqual(routes.formStep("job_form_submit", {}), { form: "quick", at: "done" });
});

test("no double entry: nothing Umami records itself is sent again (Web Tracking Standard)", () => {
  // Umami has the page URL and title, referrer, campaign tags and click ids, device, geo and browser language.
  const NATIVE = /^(page|url|path|title|referrer|ref_host|source_kind|utm_\w+|gclid|fbclid|msclkid|locale_browser|country|region|city|device|browser|os|screen|language)$/;
  for (const [id, spec] of Object.entries(catalogue.EVENTS)) {
    // Server counts come from our server, so Umami has no visitor geo for them; their URL is still the event's own.
    const native = spec.sinks.includes("umami-server") ? /^(page|url|path)$/ : NATIVE;
    for (const prop of Object.keys(spec.props)) assert.doesNotMatch(prop, native, `${id}.${prop} repeats what Umami records`);
  }
  for (const key of Object.keys(catalogue.SESSION_PROPS)) assert.doesNotMatch(key, NATIVE, `session data ${key} repeats what Umami records`);
  // Timers, scroll, impressions and URL-only events: Umami's visits, heatmaps and page views cover them.
  for (const name of ["scroll_depth", "engaged_time", "not_found", "nav_click", "consent_prompt", "area_intent", "js_error", "rage_click", "dead_click"]) {
    assert.equal(catalogue.resolveEvent(name), null, `${name} is back in the catalogue`);
  }
});

test("no personal property goes to an analytics sink, except the documented draft exception", () => {
  const personal = Object.entries(catalogue.EVENTS).filter(([, spec]) => Object.values(spec.props).includes("personal"));
  assert.deepEqual(personal.map(([id]) => id), ["form_abandon_draft"]);
  const [, draft] = personal[0];
  assert.deepEqual([...draft.sinks], ["umami"], "drafts go to Umami only");
  assert.equal(draft.purpose, "form-drafts");
  assert.match(draft.exception, /30 days/);
  assert.ok(!Object.values(catalogue.SESSION_PROPS).includes("personal"));
});

test("every event and session key the visitor-context doc names is in the catalogue", () => {
  const doc = readFileSync(join(root, "docs/visitor-context.md"), "utf8");
  const board = doc.slice(doc.indexOf("## The Umami board"), doc.indexOf("## Storage and privacy"));
  const names = new Set();
  for (const row of board.split("\n").filter((l) => l.startsWith("|") && !l.startsWith("|---") && !l.startsWith("| Board"))) {
    for (const [, name] of row.split("|")[2].matchAll(/`([a-z]+_[a-z_]+)`/g)) names.add(name);
  }
  for (const [, name] of doc.matchAll(/^- (?:Server |Session data )?`([a-z_]+)`/gm)) names.add(name);
  assert.ok(names.size >= 8, `found ${names.size} names`);
  for (const name of names) {
    assert.ok(catalogue.resolveEvent(name) || Object.hasOwn(catalogue.SESSION_PROPS, name), `${name} (docs/visitor-context.md) is neither an event nor a session key`);
  }
});

test("every event name sent from src/ is in the catalogue, and every browser event is sent", () => {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.(ts|tsx)$/.test(name)) files.push(path);
    }
  };
  walk(join(root, "src"));
  const sent = new Set();
  const CALL = /\b(?:track|reportServerCount)\(\s*["']([a-z_]+)["']/g;
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const [, name] of text.matchAll(CALL)) sent.add(name);
  }
  assert.ok(sent.size >= 18, `found ${sent.size} event names at call sites`);
  for (const name of sent) assert.ok(catalogue.resolveEvent(name), `${name} is sent but not in the catalogue`);
  const browser = Object.entries(catalogue.EVENTS).filter(([id, spec]) => spec.sinks.includes("ga4") && id !== "form_abandon_draft").map(([id]) => id);
  for (const name of browser) assert.ok(sent.has(name), `${name} is in the catalogue but nothing sends it`);
});

test("first touch: the server keeps known shapes only", async () => {
  const { firstTouchOf, campaignOf } = await importTs("src/lib/measurement/attribution.ts");
  assert.deepEqual(firstTouchOf("l=%2Fen-in%2Fjobs%2Fhardwar&s=google&c=search_jobs_haridwar"), { first_utm_source: "google", first_utm_campaign: "search_jobs_haridwar", landing: "/en-in/jobs/hardwar" });
  assert.deepEqual(firstTouchOf("l=%2Fother"), { landing: "/other" });
  assert.deepEqual(firstTouchOf("l=https%3A%2F%2Fevil.example&s=%3Cscript%3E"), {}, "not a path, not a tag");
  assert.deepEqual(firstTouchOf(null), {});
  assert.deepEqual(firstTouchOf("x".repeat(700)), {});
  assert.deepEqual(campaignOf("?utm_source=google&gclid=abc&cluster=haridwar&name=Ravi"), { utm_source: "google", cluster: "haridwar" });
});

test("retention: every period in the privacy notice matches the registry", async () => {
  const { problems } = await privacyRetentionProblems();
  assert.deepEqual(problems, []);
});

test("data_fetch: the wage data files and a coarse client, nothing else", async () => {
  const { dataFileOf, dataClientOf } = await importTs("src/lib/data-fetch.ts");
  assert.deepEqual(dataFileOf("/en-in/minimum-wages/uttarakhand/rates.json"), { file: "uttarakhand", format: "json" });
  assert.deepEqual(dataFileOf("/en-in/minimum-wages/central/rates.csv"), { file: "central", format: "csv" });
  assert.deepEqual(dataFileOf("/en-in/minimum-wages/rates.json"), { file: "all", format: "json" });
  assert.deepEqual(dataFileOf("/en-in/minimum-wages/rates.csv"), { file: "all", format: "csv" });
  assert.deepEqual(dataFileOf("/en-in/minimum-wages/changes.json"), { file: "changes", format: "json" });
  assert.deepEqual(dataFileOf("/en-in/minimum-wages/changes.xml"), { file: "changes", format: "atom" });
  for (const path of ["/en-in/minimum-wages", "/en-in/minimum-wages/uttarakhand", "/en-in/minimum-wages/nowhere/rates.json", "/hi-in/minimum-wages/rates.json", "/en-in/minimum-wages/uttarakhand/changes.xml", "/en-in/minimum-wages/a/b/rates.json", "/en-in/minimum-wages/constructor/rates.json"]) {
    assert.equal(dataFileOf(path), null, path);
  }
  assert.equal(dataClientOf("curl/8.7.1"), "script");
  assert.equal(dataClientOf("python-requests/2.32.3"), "script");
  assert.equal(dataClientOf("node"), "script");
  assert.equal(dataClientOf("Go-http-client/1.1"), "script");
  assert.equal(dataClientOf("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)"), "ClaudeBot");
  assert.equal(dataClientOf("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"), "ChatGPT-User");
  assert.equal(dataClientOf("Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"), "crawler");
  assert.equal(dataClientOf("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"), "browser");
  assert.equal(dataClientOf(null), "other");
  assert.equal(dataClientOf("SomethingElse/1.0"), "other");
  const spec = catalogue.EVENTS.data_fetch;
  assert.deepEqual([...spec.sinks], ["umami-server"], "server events website only, never the browser website");
  assert.deepEqual(Object.keys(spec.props), ["file", "format", "client"]);
  assert.deepEqual(catalogue.sanitise("data_fetch", { file: "uttarakhand", format: "json", client: "script" }, ["umami-server"]), []);
  assert.equal(catalogue.sanitise("data_fetch", { file: "all", format: "json", client: "script" }, ["umami"]).length, 1, "the browser website is not a sink");
});
