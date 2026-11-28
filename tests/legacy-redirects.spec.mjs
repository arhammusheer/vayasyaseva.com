// Old URLs take one redirect to their final page (src/proxy.ts): the old
// locale prefixes (/hi, /hinglish) are mapped inside the proxy's locale
// routing, then routed like any URL, so a page that has since retired or
// lost a language is reached in one 308, never a chain.
//
// The IA restructure retires these pages; the retirements are in
// src/content/registry/pages.ts, and LANDED checks the registry carries them.
import assert from "node:assert/strict";
import test from "node:test";
import { importTs } from "../scripts/lib/register-ts.mjs";

const { pageEntries } = await importTs("src/content/registry/pages.ts");
const entry = (path) => pageEntries.find((e) => e.path === path) ?? assert.fail(`${path} is not in the registry`);

/** Retirements in pages.ts: [path, locale (all when undefined), target (404 when undefined)]. */
const LANDED = [
  ["/industries", undefined, "/services#sectors"],
  ["/how-we-operate", undefined, "/services"],
  ["/services/contract-labour", undefined, "/services"],
  ["/services/warehouse-labour", undefined, "/services/loading-unloading-labour"],
  ...["loading-unloading-labour", "factory-labour", "housekeeping"].map((slug) => [`/services/${slug}`, "hi-Latn-IN", `/services/${slug}`]),
  // hi-IN wage states were never public: retired with no target, so they 404.
  ...["uttarakhand", "uttar-pradesh", "delhi"].map((state) => [`/minimum-wages/${state}`, "hi-IN", undefined]),
  // Never public either: retired with no redirect.
  ["/guides/what-is-contract-labour", undefined, undefined],
];
const isRetired = (path, locale) => {
  const { locales } = entry(path);
  return locale ? locales[locale] === "retired" : Object.values(locales).every((s) => s === "retired");
};
const targetOf = (path, locale) => {
  const { retiredTo } = entry(path);
  return locale ? (typeof retiredTo === "object" ? retiredTo[locale] : undefined) : retiredTo;
};
// What the real registry does, before the setup below changes it.
const misses = (list) => list.filter(([path, locale, to]) => !isRetired(path, locale) || targetOf(path, locale) !== to).map(([path, locale]) => `${path}${locale ? ` (${locale})` : ""}`);
const landedMisses = misses(LANDED);

// A draft page whose route folder exists (built only for previews).
pageEntries.push({ path: "/minimum-wages/test-draft", kind: "static", audience: "mixed", locales: { "en-IN": "draft" }, updated: "2026-10-16", changeFrequency: "yearly", priority: 0.1 });

const { NextRequest } = await import("next/server.js");
const { proxy } = await importTs("src/proxy.ts");

const WWW = "https://www.vayasyaseva.com";
function request(url) {
  const { host } = new URL(url);
  return proxy(new NextRequest(url, { headers: { host } }));
}
/** Follows one redirect and asserts the target answers without another. */
function hop(url) {
  const res = request(url);
  const location = res.headers.get("location");
  assert.ok(location && [307, 308].includes(res.status), `${url} does not redirect (${res.status})`);
  const next = request(new URL(location, url).href);
  assert.ok(![301, 302, 307, 308].includes(next.status), `${url} -> ${location} -> ${next.headers.get("location")}: two hops`);
  return { status: res.status, location: location.startsWith(WWW) ? location.slice(WWW.length) : location };
}

test("old prefixes and retired pages reach their final page in one 308", () => {
  for (const [from, to] of [
    ["/hi/services/contract-labour", "/en-in/services"],
    ["/hinglish/services/warehouse-labour", "/en-in/services/loading-unloading-labour"],
    ["/hinglish/services/housekeeping", "/en-in/services/housekeeping"],
    ["/hinglish/services/loading-unloading-labour", "/en-in/services/loading-unloading-labour"],
    ["/industries", "/en-in/services#sectors"],
    ["/how-we-operate", "/en-in/services"],
    ["/en-in/industries", "/en-in/services#sectors"],
    ["/hi-latn-in/services/factory-labour", "/en-in/services/factory-labour"],
    ["/hinglish/jobs", "/hi-latn-in/jobs"],
    // No Hindi home or About yet: still permanent, as /hi never returns.
    ["/hi", "/en-in"],
    ["/hi/about", "/en-in/about"],
  ]) {
    const got = hop(`${WWW}${from}`);
    assert.deepEqual(got, { status: 308, location: to }, from);
  }
});

// Every URL without a current locale segment that Search Console reported
// from 29 Aug to 26 Nov 2026 (the 29 Nov audit): each takes one 308 to a page
// that answers, never a 200 duplicate, a chain or a 404.
const SEARCH_CONSOLE_LEGACY = [
  "/", "/about", "/bonus", "/brand", "/compliance", "/haridwar-sidcul", "/hi/haridwar-sidcul", "/hi/jobs/factory-helper",
  "/hi/services/contract-labour", "/hinglish/haridwar-sidcul", "/hinglish/jobs", "/hinglish/jobs/data-entry-operator",
  "/hinglish/jobs/factory-helper", "/hinglish/jobs/housekeeping", "/hinglish/services/contract-labour", "/hinglish/services/housekeeping",
  "/hinglish/services/warehouse-labour", "/how-we-operate", "/industries", "/jobs", "/jobs/apply", "/jobs/bengaluru",
  "/jobs/data-entry-operator", "/jobs/factory-helper", "/jobs/fees-and-fraud", "/jobs/fitter", "/jobs/haridwar", "/jobs/housekeeping",
  "/jobs/iti-trades", "/jobs/packing", "/jobs/privacy", "/jobs/punjab", "/jobs/uttarakhand", "/jobs/warehouse", "/jobs/welder",
  "/locations/bengaluru/hoskote-narasapura", "/services", "/services/contract-labour", "/services/factory-labour", "/services/housekeeping",
  "/services/loading-unloading-labour", "/services/warehouse-labour", "/terms", "/vayasya-setu",
];

test("every legacy URL Search Console still knows reaches a live page in one 308", () => {
  for (const from of SEARCH_CONSOLE_LEGACY) {
    const { status, location } = hop(`${WWW}${from}`);
    assert.equal(status, 308, from);
    const final = request(new URL(location, WWW).href);
    assert.equal(final.headers.get("x-middleware-next"), "1", `${from} -> ${location} does not answer (${final.status} ${final.headers.get("x-middleware-rewrite") ?? ""})`);
  }
});

test("unprefixed jobs URLs 308 to the English page, keeping the query", () => {
  for (const [from, to] of [
    ["/jobs", "/en-in/jobs"],
    ["/jobs/packing", "/en-in/jobs/packing"],
    ["/jobs/haridwar", "/en-in/jobs/haridwar"],
    ["/jobs/kapurthala", "/en-in/jobs/kapurthala"],
    ["/jobs/apply?role=packing&utm_source=whatsapp", "/en-in/jobs/apply?role=packing&utm_source=whatsapp"],
    // The picker's old internal route goes straight to the page too.
    ["/select-language/hi-hl-en/jobs/packing", "/en-in/jobs/packing"],
  ]) {
    assert.deepEqual(hop(`${WWW}${from}`), { status: 308, location: to }, from);
  }
  assert.deepEqual(hop("https://vayasyaseva.com/jobs/packing?utm_source=sms"), { status: 308, location: "/en-in/jobs/packing?utm_source=sms" });
});

test("the apex host takes the same single hop, onto www", () => {
  assert.deepEqual(hop("https://vayasyaseva.com/hi/services/contract-labour"), { status: 308, location: "/en-in/services" });
  assert.deepEqual(hop("https://vayasyaseva.com/industries"), { status: 308, location: "/en-in/services#sectors" });
});

test("a retired language with no target, or a page not built, 404s with no hop", () => {
  const gone = (url) => {
    const res = request(url);
    assert.equal(res.headers.get("location"), null, url);
    return new URL(res.headers.get("x-middleware-rewrite") ?? "", WWW).pathname;
  };
  assert.equal(gone(`${WWW}/hi-in/minimum-wages/uttarakhand`), "/hi-in/_gone");
  assert.equal(gone(`${WWW}/hi-in/minimum-wages/delhi`), "/hi-in/_gone");
  assert.equal(gone(`${WWW}/en-in/guides/what-is-contract-labour`), "/en-in/_gone");
  // An old-prefix URL whose page 404s answers 404 itself, not a 308 to a 404.
  assert.equal(gone(`${WWW}/hi/minimum-wages/uttarakhand`), "/hi-in/_gone");
  assert.equal(gone(`${WWW}/hi/minimum-wages/test-draft`), "/hi-in/_gone");
  // A draft page 404s at both its URLs.
  assert.equal(gone(`${WWW}/en-in/minimum-wages/test-draft`), "/en-in/_gone");
  assert.equal(gone(`${WWW}/minimum-wages/test-draft`), "/en-in/_gone");
  // English stays live.
  assert.equal(request(`${WWW}/en-in/minimum-wages/uttarakhand`).headers.get("x-middleware-next"), "1");
});

test("an unknown path under /jobs 404s in its own language, inside the jobs section", () => {
  const rewrite = (url) => {
    const res = request(url);
    assert.equal(res.headers.get("location"), null, url);
    // The jobs 404 is a plain page: the rewrite carries the status.
    assert.equal(res.status, 404, url);
    return new URL(res.headers.get("x-middleware-rewrite") ?? "", WWW).pathname;
  };
  for (const [from, to] of [
    ["/hi-in/jobs/not-a-role", "/hi-in/jobs/_gone"],
    ["/pa-in/jobs/x", "/pa-in/jobs/_gone"],
    ["/kn-in/jobs/x", "/kn-in/jobs/_gone"],
    ["/hi-latn-in/jobs/x", "/hi-latn-in/jobs/_gone"],
    ["/en-in/jobs/x", "/en-in/jobs/_gone"],
    ["/hi-in/jobs/x/y", "/hi-in/jobs/_gone"],
    ["/hinglish/jobs/x", "/hi-latn-in/jobs/_gone"],
  ]) {
    assert.equal(rewrite(`${WWW}${from}`), to, from);
  }
  // Real jobs pages answer as before; a retired one still 308s to its target.
  assert.equal(request(`${WWW}/hi-in/jobs/apply`).headers.get("x-middleware-next"), "1");
  assert.deepEqual(hop(`${WWW}/hi-in/jobs/fees-and-fraud`), { status: 308, location: "/hi-in/jobs" });
  // A registered page not built in this language still goes to its nearest version,
  // and pages that exist only in English keep their 307.
  assert.equal(hop(`${WWW}/pa-in/jobs/haridwar`).status, 307);
  assert.deepEqual(hop(`${WWW}/hi-in/about`), { status: 307, location: "/en-in/about" });
});

test("the registry carries the landed retirements", () => {
  assert.deepEqual(landedMisses, []);
});
