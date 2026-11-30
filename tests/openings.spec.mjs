// Job openings on the site (docs/job-postings.md): the registry treats
// /jobs/open/<slug>-<code> as a jobs page in every jobs language, and the
// proxy decides each code from the openings feed: open is rewritten to the
// opening page, a wrong slug 308s, closed answers 410, unknown 404, and a
// feed that cannot be read leaves the decision to the page.
import assert from "node:assert/strict";
import test from "node:test";
import { importTs } from "../scripts/lib/register-ts.mjs";

const { isOpeningPath, pageEntry } = await importTs("src/content/registry/index.ts");
const { localesOf, isIndexable, isUnknownJobsPath } = await importTs("src/lib/i18n.ts");

const feed = {
  version: 1,
  generatedAt: "2026-12-01T06:00:00.000Z",
  openings: [
    {
      code: "7k2m9q", slug: "packing-helper-sidcul-haridwar", role: "packing", cluster: "haridwar", title: "Packing helper",
      locality: "SIDCUL, Haridwar", postalCode: null, region: "Uttarakhand", openings: 20, pay: null, shift: null, hoursPerDay: null,
      education: null, experience: null, gender: null, stayAndFood: null, employmentType: "full-time", startDate: null,
      datePosted: "2026-12-01T06:00:00.000Z", validThrough: "2099-12-20", updatedAt: "2026-12-01T06:00:00.000Z", details: {},
    },
  ],
  closed: [{ code: "9s5t6u", slug: "machine-operator-haridwar", role: "machine-operator", cluster: "haridwar", closedAt: new Date().toISOString() }],
};

let serve = () => new Response(JSON.stringify(feed), { status: 200 });
globalThis.fetch = async () => serve();
const { openingRoute } = await importTs("src/lib/openings-proxy.ts");

test("an opening's path is a jobs page in every jobs language, never an unknown one", () => {
  const path = "/jobs/open/packing-helper-sidcul-haridwar-7k2m9q";
  assert.ok(isOpeningPath(path));
  assert.ok(!isOpeningPath("/jobs/open"));
  assert.ok(!isOpeningPath("/jobs/open/_opening"));
  assert.ok(!isOpeningPath("/jobs/open/a/b"));
  assert.equal(pageEntry(path).parent, "/jobs");
  assert.deepEqual(localesOf(path), localesOf("/jobs"));
  assert.ok(isIndexable(path, "en-IN"));
  assert.equal(isUnknownJobsPath(path, "en-IN"), false);
  assert.equal(isUnknownJobsPath("/jobs/open/_opening", "en-IN"), true, "the internal route 404s when asked for directly");
});

test("the proxy decides each code from the feed", async () => {
  const now = Date.now();
  assert.deepEqual(await openingRoute("/jobs/open/packing-helper-sidcul-haridwar-7k2m9q", now), { kind: "page", code: "7k2m9q" });
  assert.deepEqual(await openingRoute("/jobs/open/old-title-7k2m9q", now), { kind: "redirect", path: "/jobs/open/packing-helper-sidcul-haridwar-7k2m9q" });
  assert.deepEqual(await openingRoute("/jobs/open/machine-operator-haridwar-9s5t6u", now), { kind: "closed", code: "9s5t6u" });
  assert.deepEqual(await openingRoute("/jobs/open/nothing-2a2b2c", now), { kind: "gone" });
  assert.deepEqual(await openingRoute("/jobs/open/no-code-here", now), { kind: "gone" });
});

test("a feed that cannot be read leaves the decision to the page", async () => {
  serve = () => new Response("bad gateway", { status: 502 });
  // A minute later, past the cached copy.
  const later = Date.now() + 10 * 60_000;
  const route = await openingRoute("/jobs/open/packing-helper-sidcul-haridwar-7k2m9q", later);
  // The last good copy is kept when the CDN fails.
  assert.deepEqual(route, { kind: "page", code: "7k2m9q" });
});

test("the job markup's address: the market's town as the locality, the place as the street line, the PIN when given", async () => {
  const { jobAddress } = await importTs("src/lib/openings.ts");
  const base = { region: "Uttarakhand", postalCode: null, cluster: "haridwar" };
  assert.deepEqual(jobAddress({ ...base, locality: "SIDCUL Haridwar, Uttarakhand", postalCode: "249403" }), {
    "@type": "PostalAddress", streetAddress: "SIDCUL Haridwar", addressLocality: "Haridwar", addressRegion: "Uttarakhand", postalCode: "249403", addressCountry: "IN",
  });
  assert.equal(jobAddress({ ...base, locality: "SIDCUL, Haridwar" }).streetAddress, "SIDCUL, Haridwar");
  // The place is just the town: no street line.
  const town = jobAddress({ ...base, locality: "Haridwar" });
  assert.equal(town.addressLocality, "Haridwar");
  assert.equal("streetAddress" in town, false);
  // A place that does not name the market's town keeps its own name.
  assert.equal(jobAddress({ ...base, locality: "Roorkee, Uttarakhand" }).addressLocality, "Roorkee");
  // A state-wide market: the place without the state.
  assert.equal(jobAddress({ ...base, cluster: "uttarakhand", locality: "Selaqui, Uttarakhand" }).addressLocality, "Selaqui");
  // "Haridwar" inside another word is not the town.
  assert.equal(jobAddress({ ...base, locality: "Haridwarpur" }).addressLocality, "Haridwarpur");
});
