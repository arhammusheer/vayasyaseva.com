// The links between state pages (src/content/registry/state-topics.ts):
// every state has nearby states, and every published state page is linked
// from other state pages, not from its hub alone.
import assert from "node:assert/strict";
import test from "node:test";
import { importTs } from "../scripts/lib/register-ts.mjs";

const { NEARBY_STATES, STATE_TOPICS, nearbyStateLinks, stateOfPath, stateTopicLinks } = await importTs("src/content/registry/state-topics.ts");
const { REGION_STATE_SLUGS } = await importTs("src/content/registry/identifiers.ts");
const { linkable } = await importTs("src/content/registry/index.ts");

test("every state has at least three nearby states, all known, never itself", () => {
  assert.deepEqual(Object.keys(NEARBY_STATES).sort(), [...new Set(Object.values(REGION_STATE_SLUGS))].sort());
  for (const [slug, near] of Object.entries(NEARBY_STATES)) {
    assert.ok(near.length >= 3, slug);
    assert.equal(new Set(near).size, near.length, slug);
    for (const n of near) assert.ok(n !== slug && Object.hasOwn(NEARBY_STATES, n), `${slug}: ${n}`);
  }
});

test("every published state page is linked from another state page", () => {
  const pages = STATE_TOPICS.flatMap((t) => Object.keys(NEARBY_STATES).map((s) => `${t.base}/${s}`)).filter((p) => linkable(p, "en-IN"));
  assert.ok(pages.length > 50);
  const linked = new Set(pages.flatMap((p) => [...stateTopicLinks(stateOfPath(p).slug, p).map((l) => l.href), ...(nearbyStateLinks(p)?.links ?? []).map((l) => l.href)]));
  assert.deepEqual(pages.filter((p) => !linked.has(p)), []);
});
