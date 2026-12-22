// Each page's copy as a short fingerprint, beside its sitemap date (22 Dec
// 2026): the audit found pages rewritten in December still telling Google
// "last changed in October". content:check C17 compares these with
// tests/fixtures/page-content.json, so new copy under an old date fails. The
// wage pages have their own date test (tests/wages.spec.mjs).
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { importTs, root } from "./register-ts.mjs";

export const PAGE_CONTENT_PATH = `${root}/tests/fixtures/page-content.json`;

const fingerprint = (copy) => createHash("sha256").update(JSON.stringify(copy)).digest("hex").slice(0, 12);

/** { path: { updated, copy } } for every page whose words live in a content module. */
export async function currentPageContent() {
  const { pageEntries } = await importTs("src/content/registry/index.ts");
  const { locationPages } = await importTs("src/content/locations/index.ts");
  const { servicePages, facilityPage } = await importTs("src/content/service-pages.ts");
  const { serviceMarketPages, serviceMarketPath } = await importTs("src/content/service-markets.ts");
  const { pfEsiConsultants } = await importTs("src/content/compliance-consultants.ts");
  const { ptStates } = await importTs("src/content/pt/index.ts");
  const { karnatakaPtTopic, karnatakaPtSteps, professionalTaxTopic } = await importTs("src/content/topics/professional-tax.ts");
  const { lwfStates } = await importTs("src/content/lwf/index.ts");
  const { seStates } = await importTs("src/content/se/index.ts");
  const { seTopic } = await importTs("src/content/topics/shops-and-establishments.ts");
  const { holidayStates } = await importTs("src/content/holidays/index.ts");
  const { holidayHubTopic } = await importTs("src/content/holidays/hub.ts");
  const { epfTopic } = await importTs("src/content/topics/epf.ts");
  const { esicTopic } = await importTs("src/content/topics/esic.ts");
  const { bonusTopic } = await importTs("src/content/topics/bonus.ts");
  const { gratuityTopic } = await importTs("src/content/topics/gratuity.ts");
  const { jobRoles } = await importTs("src/content/pages/job-roles.ts");
  const { jobHubs } = await importTs("src/content/pages/job-hubs.ts");
  const { jobClusters } = await importTs("src/content/pages/job-clusters.ts");

  const copy = new Map([
    ...locationPages,
    ...[...servicePages, facilityPage].map((p) => [`/services/${p.slug}`, p]),
    ...serviceMarketPages.map((p) => [serviceMarketPath(p.service, p.market), p]),
    [pfEsiConsultants.path, pfEsiConsultants],
    ...Object.values(ptStates).map((d) => [`/professional-tax/${d.slug}`, d]),
    ["/professional-tax/karnataka", [karnatakaPtTopic, karnatakaPtSteps]],
    ["/professional-tax", professionalTaxTopic],
    ...Object.values(lwfStates).map((d) => [`/labour-welfare-fund/${d.slug}`, d]),
    ...Object.values(seStates).map((d) => [`/shops-and-establishments/${d.slug}`, d]),
    ["/shops-and-establishments", seTopic],
    ...Object.values(holidayStates).map((d) => [`/holidays/${d.slug}`, d]),
    ["/holidays", holidayHubTopic],
    ...[epfTopic, esicTopic, bonusTopic, gratuityTopic].map((t) => [t.path, t]),
    ...[jobRoles, jobHubs, jobClusters].flatMap((byLocale) => byLocale["en-IN"].map((p) => [`/jobs/${p.slug}`, p])),
  ]);
  const updated = new Map(pageEntries.map((p) => [p.path, p.updated]));
  return Object.fromEntries(
    [...copy].filter(([path]) => updated.has(path)).sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, words]) => [path, { updated: updated.get(path), copy: fingerprint(words) }]),
  );
}

export const recordedPageContent = () => JSON.parse(readFileSync(PAGE_CONTENT_PATH, "utf8"));
export const writePageContent = (content) => writeFileSync(PAGE_CONTENT_PATH, `${JSON.stringify(content, null, 2)}\n`);

/** Pages whose copy differs from the record while the sitemap date stood still. A date from the last two days counts as moved. */
export function staleDates(recorded, current, today) {
  const recent = new Date(Date.parse(today) - 2 * 864e5).toISOString().slice(0, 10);
  return Object.keys(current).filter((path) => {
    const was = recorded[path];
    const now = current[path];
    return was && was.copy !== now.copy && now.updated <= was.updated && now.updated < recent;
  });
}

/** Pages whose record is out of date: changed copy, a moved date, a new or a removed page. */
export const unrecorded = (recorded, current) =>
  [...new Set([...Object.keys(recorded), ...Object.keys(current)])].filter((path) => JSON.stringify(recorded[path]) !== JSON.stringify(current[path]));
