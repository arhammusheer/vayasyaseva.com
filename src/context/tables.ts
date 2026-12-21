/**
 * The tables resolveContext reads (src/context/core.ts), built once from
 * src/markets and the page registry. Serialisable: the boot script carries
 * them as JSON (boot.ts), with collectData for reading a page view.
 */
import { builtPages, clusters, linkable, pageEntry } from "@/content/registry";
import { REGION_STATE_SLUGS, WAGE_STATE_REGIONS, jobsHubPath, wageStatePath, type ClusterId, type WageStateSlug } from "@/content/registry/identifiers";
import { MARKETS, MARKET_IDS, MARKET_STATES, NEARBY, PLACE_GROUPS, isMarketId, marketForRegion } from "@/markets/index";
import { LANGUAGE_MARKET_HINTS, LANGUAGE_SETS, STATE_LANGUAGE_SETS } from "@/markets/languages";
import { FALLBACK_LOCALE, allLocales, locales, localesOf, type Locale } from "@/lib/i18n";
import { LANGUAGE_COOKIE } from "@/lib/language-cookie";
import type { ContextTables, Side } from "./core";
import type { CollectData } from "./collect";
import { BANDS, CONTEXT_VERSION, HOLDOUT_SHARE, PICK_DAYS, WEIGHTS, WORK } from "./weights";
import { JOB_ROLE_SLUGS } from "@/lib/talent-intake/rules";

/** How many languages the picker shows as large choices; English is always one of them. */
export const PICKER_TOP = 3;

/** What each market has on each side of the site: its buyer page and its jobs hub, only where published. */
export function marketSurfaces(): Record<string, { business?: string; jobs?: string }> {
  const out: Record<string, { business?: string; jobs?: string }> = {};
  for (const c of clusters) {
    const jobs = jobsHubPath(c.id as Exclude<ClusterId, "other">);
    out[c.id] = {
      business: c.buyerHub && linkable(c.buyerHub, "en-IN") ? c.buyerHub : undefined,
      jobs: pageEntry(jobs)?.kind === "jobs-city" && linkable(jobs, "en-IN") ? jobs : undefined,
    };
  }
  return out;
}

/** The states with a published minimum wage, so a manday rate to show (src/content/manday-cost.ts rateStates). */
const RATE_STATES: string[] = (Object.keys(WAGE_STATE_REGIONS) as WageStateSlug[])
  .filter((s) => s !== "central" && linkable(wageStatePath(s), "en-IN"))
  .map((s) => WAGE_STATE_REGIONS[s]);

/** Delhi NCR's states in the order tried when the visitor's own state is none of them; its estate pages name their own. */
const NCR_STATES = ["HR", "UP", "DL"];
const PAGE_STATES: Record<string, string> = {
  "/locations/delhi-ncr/gurugram-manesar": "HR",
  "/locations/delhi-ncr/noida-greater-noida": "UP",
  "/locations/delhi-ncr/delhi-industrial-areas": "DL",
  "/professional-tax/karnataka": "KA",
};
const SLUG_REGIONS: Record<string, string> = Object.fromEntries(Object.entries(REGION_STATE_SLUGS).filter(([code]) => code !== "OR").map(([code, slug]) => [slug, code]));

/** The state a page is about: a state's reference page, or an estate in a market of several states. */
const pageState = (path: string, kind: string): string | undefined => PAGE_STATES[path] ?? (kind.endsWith("-state") ? SLUG_REGIONS[path.split("/").pop()!] : undefined);

let cached: ContextTables | undefined;

export function contextTables(): ContextTables {
  if (cached) return cached;
  const surfaces = marketSurfaces();
  cached = {
    version: CONTEXT_VERSION,
    markets: MARKET_IDS,
    surfaces: Object.fromEntries(MARKET_IDS.map((id) => [id, { business: Boolean(surfaces[id]?.business), jobs: Boolean(surfaces[id]?.jobs) }])),
    standIn: Object.fromEntries(
      MARKET_IDS.map((id) => [id, ("standIn" in MARKETS[id] ? MARKETS[id].standIn : {}) as Partial<Record<Side, string>>]),
    ),
    rates: {
      states: RATE_STATES,
      market: Object.fromEntries(MARKET_IDS.map((id) => [id, (id === "delhi-ncr" ? NCR_STATES : MARKET_STATES[id]).filter((r) => RATE_STATES.includes(r))])),
    },
    nearby: NEARBY,
    weights: { jobs: WEIGHTS.jobs, business: WEIGHTS.business },
    audience: WEIGHTS.audience,
    bands: BANDS,
    days: PICK_DAYS,
    roles: JOB_ROLE_SLUGS,
    work: WORK,
    languages: {
      market: Object.fromEntries(MARKET_IDS.map((id) => [id, LANGUAGE_SETS[MARKETS[id].languageSet]])),
      state: Object.fromEntries(Object.entries(STATE_LANGUAGE_SETS).map(([state, set]) => [state, LANGUAGE_SETS[set]])),
      default: LANGUAGE_SETS.default,
      hint: LANGUAGE_MARKET_HINTS,
      always: FALLBACK_LOCALE,
      hindi: ["hi-IN", "hi-Latn-IN"],
      top: PICKER_TOP,
    },
  };
  return cached;
}

/**
 * Words in campaign tags that name a kind of work (model 12), for ads that
 * carry no ?work=. Single words, as in the Google Ads ad groups' names.
 */
export const ROLE_WORDS: readonly (readonly [string, string])[] = [
  ["packing", "packing"], ["packer", "packing"],
  ["forklift", "forklift-operator"],
  ["warehouse", "warehouse"], ["loading", "warehouse"], ["unloading", "warehouse"], ["godown", "warehouse"],
  ["helper", "factory-helper"], ["production", "factory-helper"],
  ["machine", "machine-operator"], ["cnc", "machine-operator"],
  ["electrician", "electrician"], ["welder", "welder"], ["welding", "welder"], ["fitter", "fitter"],
  ["iti", "iti-trades"], ["housekeeping", "housekeeping"], ["computer", "data-entry-operator"], ["typing", "data-entry-operator"],
];

/** Locale tag → the two-letter code in the boot data (and the picker's order keys). */
export const LOCALE_CODES = { "en-IN": "en", "hi-IN": "hi", "hi-Latn-IN": "hl", "pa-IN": "pa", "kn-IN": "kn", "te-IN": "te" } as const satisfies Record<Locale, string>;

/** Session length: 30 idle minutes (mobile browsers keep tabs, and their sessionStorage, for weeks). */
export const SESSION_IDLE_MS = 30 * 60 * 1000;

let cachedData: CollectData | undefined;

/** What collectSignals needs to read a page view (src/context/collect.ts). */
export function collectData(): CollectData {
  if (cachedData) return cachedData;
  const pages: Record<string, [string, string, string, string, string?]> = {};
  for (const p of builtPages()) {
    const wage = p.kind === "wage-state" ? marketForRegion(WAGE_STATE_REGIONS[p.path.split("/").pop() as WageStateSlug]) : undefined;
    pages[p.path] = [
      isMarketId(p.cluster) ? p.cluster : "",
      p.audience === "jobs" ? "j" : p.audience === "mixed" ? "m" : "b",
      localesOf(p.path).map((l) => LOCALE_CODES[l]).join(""),
      wage ?? "",
    ];
    const state = pageState(p.path, p.kind);
    if (state) pages[p.path].push(state);
  }
  cachedData = {
    pages,
    segments: Object.fromEntries(allLocales.map((l) => [locales[l].segment, l])),
    codes: Object.fromEntries(Object.entries(LOCALE_CODES).map(([l, c]) => [c, l])),
    markets: MARKET_IDS,
    words: PLACE_GROUPS.flatMap((g) => g.words.map((w) => [w, g.market] as const)),
    audienceWords: {
      jobs: ["job", "jobs", "naukri", "vacancy", "vacancies", "bharti", "hiring", "career", "careers"],
      business: ["crew", "crews", "manpower", "contractor", "contractors", "staffing", "outsourcing", "b2b"],
    },
    jobsParams: ["work", "hub", "role"],
    roles: JOB_ROLE_SLUGS,
    roleWords: ROLE_WORDS,
    arrivalParams: ["gclid", "gbraid", "wbraid", "utm_campaign", "utm_source", "cluster"],
    idleMs: SESSION_IDLE_MS,
    holdoutShare: HOLDOUT_SHARE,
    languageCookie: LANGUAGE_COOKIE,
  };
  return cachedData;
}
