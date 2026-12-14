import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ResourcesRouter, type ResourcesData } from "@/components/pages/resources-router";
import { INDIA_TOPIC_DEMAND, STATE_TOPIC_DEMAND, type ResourcesTopicKey } from "@/content/resources-demand";
import { lwfNoFund } from "@/content/lwf";
import { ptNotLevied } from "@/content/pt/hub";
import { linkable } from "@/content/registry";
import {
  HOLIDAYS_PATH,
  HOLIDAY_STATE_SLUGS,
  LWF_PATH,
  LWF_STATE_SLUGS,
  PT_PATH,
  PT_STATE_SLUGS,
  RESOURCES_PATH,
  SE_PATH,
  SE_STATE_SLUGS,
  WAGE_HUB_PATH,
  WAGE_STATE_SLUGS,
  guidePath,
  holidayStatePath,
  lwfStatePath,
  ptStatePath,
  seStatePath,
  wageStatePath,
} from "@/content/registry/identifiers";
import { localePath } from "@/lib/i18n";
import { costStates } from "@/content/worker-cost-states";

/** States the CTC calculator can open at (its ?state=). */
const costStateSlugs = () => costStates().map((s) => s.slug as string);
import { pageMetadata } from "@/lib/metadata";

/**
 * /resources (owner, 10 Dec 2026): the index of the reference pages, built
 * for routing, not reading. State first (the owner's pick of four mockups):
 * the reader's state, then that state's answer for each topic, then the
 * topics that are the same everywhere (resources-router.tsx). Each state's
 * answers come from the registry, so a page appears here the day it is
 * published; "None" comes from the hubs' own lists of states with no levy.
 */

const TITLE = "Labour Law Resources for Employers in India, by State";
const DESCRIPTION = "Every labour law reference page in one place: minimum wages, holidays, Shops and Establishments, Professional Tax and Labour Welfare Fund by state, EPF, ESIC, bonus and gratuity, and a CTC calculator.";

export const resourcesMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, alternates: { canonical: localePath(RESOURCES_PATH, "en-IN") }, locale: "en-IN" });

/** Topics that work the same in every state, by India-wide search demand (resources-demand.ts). */
const NATIONAL = [
  { href: "/epf", label: "EPF" },
  { href: "/esic", label: "ESIC" },
  { href: "/bonus", label: "Bonus" },
  { href: "/gratuity", label: "Gratuity" },
  { href: guidePath("new-labour-codes"), label: "Labour codes" },
];

/**
 * Tools (owner, 14 Dec 2026): the CTC calculator first, opened at the
 * reader's state where it has one, then each topic's own calculator.
 */
const TOOLS = [
  { href: "/ctc-calculator", label: "CTC calculator", note: "Salary breakup and cost a day", stated: true },
  { href: "/epf#calculator", label: "EPF calculator" },
  { href: "/esic#calculator", label: "ESIC calculator" },
  { href: "/bonus#calculator", label: "Bonus calculator" },
  { href: "/gratuity#calculator", label: "Gratuity calculator" },
];

type Column = {
  key: ResourcesTopicKey;
  hub: string;
  label: string;
  page: (slug: string) => string | undefined;
  /** State names the hub lists as having no such levy. */
  none?: Set<string>;
};

const PT_KARNATAKA = `${PT_PATH}/karnataka`;
const has = <T extends string>(list: readonly T[], slug: string): slug is T => (list as readonly string[]).includes(slug);

// India-wide order; each state reorders by its own demand (resources-demand.ts).
const COLUMNS: Column[] = [
  { key: "holidays", hub: HOLIDAYS_PATH, label: "Holidays", page: (s) => (has(HOLIDAY_STATE_SLUGS, s) ? holidayStatePath(s) : undefined) },
  {
    key: "pt",
    hub: PT_PATH,
    label: "Professional Tax",
    page: (s) => (s === "karnataka" ? PT_KARNATAKA : has(PT_STATE_SLUGS, s) ? ptStatePath(s) : undefined),
    none: new Set(ptNotLevied.map((r) => r.name)),
  },
  { key: "wages", hub: WAGE_HUB_PATH, label: "Minimum wages", page: (s) => (has(WAGE_STATE_SLUGS, s) ? wageStatePath(s) : undefined) },
  { key: "se", hub: SE_PATH, label: "Shops and Establishments", page: (s) => (has(SE_STATE_SLUGS, s) ? seStatePath(s) : undefined) },
  {
    key: "lwf",
    hub: LWF_PATH,
    label: "Labour Welfare Fund",
    page: (s) => (has(LWF_STATE_SLUGS, s) ? lwfStatePath(s) : undefined),
    none: new Set(lwfNoFund),
  },
];

const stateName = (slug: string) =>
  slug === "central"
    ? "Central government"
    : slug
        .split("-")
        .map((w) => (w === "and" ? w : w[0].toUpperCase() + w.slice(1)))
        .join(" ");

function routerData(): ResourcesData {
  const columns = COLUMNS.filter((c) => linkable(c.hub, "en-IN"));
  const slugs = new Set<string>([...WAGE_STATE_SLUGS, ...HOLIDAY_STATE_SLUGS, ...SE_STATE_SLUGS, ...PT_STATE_SLUGS, "karnataka", ...LWF_STATE_SLUGS]);
  const rows = [...slugs]
    .map((slug) => {
      const name = stateName(slug);
      const cells = columns.map((c) => {
        const href = c.page(slug);
        if (href && linkable(href, "en-IN")) return href;
        return c.none?.has(name) ? ("none" as const) : ("gap" as const);
      });
      // This state's topics, most searched first (India-wide where the study has no figure).
      const demand = STATE_TOPIC_DEMAND[slug];
      const order = columns
        .map((c, i) => ({ i, n: demand?.[c.key] ?? INDIA_TOPIC_DEMAND[c.key] }))
        .sort((a, b) => b.n - a.n)
        .map((x) => x.i);
      return { slug, name, cells, order };
    })
    .filter((row) => row.cells.some((c) => c !== "none" && c !== "gap"))
    // The central government first, then the states A to Z.
    .sort((a, b) => (a.slug === "central" ? -1 : b.slug === "central" ? 1 : a.name.localeCompare(b.name)));
  return {
    topics: columns.map((c, i) => ({
      hub: c.hub,
      name: c.label,
      count: rows.filter((r) => r.cells[i] !== "none" && r.cells[i] !== "gap").length,
    })),
    states: rows,
    tools: TOOLS.filter((t) => linkable(t.href.split("#")[0], "en-IN")).map((t) => ({ href: t.href, label: t.label, note: t.note, states: t.stated ? costStateSlugs() : undefined })),
    national: NATIONAL.filter((l) => linkable(l.href, "en-IN")).sort((a, b) => (INDIA_TOPIC_DEMAND[b.href] ?? 0) - (INDIA_TOPIC_DEMAND[a.href] ?? 0)),
  };
}

export function ResourcesPage() {
  return <ResourcesRouter data={routerData()} crumbs={<Breadcrumbs path={RESOURCES_PATH} locale="en-IN" name="Resources" />} />;
}
