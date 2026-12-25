/**
 * Every page on the site, by neutral path (no locale segment), with its
 * status in each language it has. Routes, the sitemap, hreflang, robots,
 * canonicals, the language picker, analytics paths and internal links all
 * read this list (src/content/registry/index.ts); there is no second list.
 *
 * Order is sitemap order. `updated` is the date of the page's last real
 * content change and becomes the sitemap lastmod: never set it to today by
 * default, because search engines ignore a lastmod that is always "now".
 * content:check (C17) fails when a page's copy changes and its date does not.
 *
 * Public repo: publishable facts only (content:check enforces part of this).
 */
import { JOB_HUB_SLUGS, JOB_ROLE_SLUGS } from "@/lib/talent-intake/rules";
import {
  LOCATIONS_PATH,
  LOCATION_CLUSTERS,
  LOCATION_ESTATES,
  MOVED_ESTATES,
  estatePath,
  locationPath,
  WAGE_HUB_PATH,
  WAGE_METHOD_PATH,
  WAGE_VDA_PATH,
  LWF_PATH,
  LWF_STATE_SLUGS,
  PT_PATH,
  PT_STATE_SLUGS,
  ptStatePath,
  SE_PATH,
  RESOURCES_PATH,
  SE_STATE_SLUGS,
  seStatePath,
  type SeStateSlug,
  HOLIDAYS_PATH,
  HOLIDAY_STATE_SLUGS,
  holidayStatePath,
  type HolidayStateSlug,
  lwfStatePath,
  WAGE_STATE_CODES,
  guidePath,
  jobsHubPath,
  wageStatePath,
  type Audience,
  type ClusterId,
  type GuideSlug,
  type LocaleTag,
  type LocationCluster,
  type PageStatus,
  type WageStateSlug,
} from "./identifiers";

export const PAGE_KINDS = [
  "home",
  "static",
  "service",
  "cluster-hub",
  "jobs-index",
  "jobs-apply",
  "job-role",
  "job-hub",
  "jobs-city",
  "estate",
  "wage-hub",
  "wage-state",
  "lwf-state",
  "pt-state",
  "se-state",
  "holiday-state",
  "guide",
  "legal",
] as const;
export type PageKind = (typeof PAGE_KINDS)[number];

export type PageEntry = {
  path: string;
  kind: PageKind;
  audience: Audience;
  /** Status per language. A language that isn't listed doesn't exist for the page. */
  locales: Partial<Record<LocaleTag, PageStatus>>;
  /**
   * What the neutral URL does. Unset: English, or the page's first language
   * if it has no English. A locale: that one. "prompt": the language picker,
   * for links shared with people whose language we don't know.
   */
  neutral?: LocaleTag | "prompt";
  /**
   * Breadcrumb parent and internal-linking parent. The visible breadcrumb and
   * the BreadcrumbList JSON-LD both follow this chain up to the home page
   * (src/components/layout/breadcrumbs.tsx).
   */
  parent?: string;
  cluster?: ClusterId;
  /** ISO date of the last content change: the sitemap lastmod. */
  updated: string;
  changeFrequency: "monthly" | "yearly";
  priority: number;
  /**
   * Where a retired URL 308s to; without a target it 404s. A path (an
   * optional #anchor allowed) when every language is retired. A map when only
   * some are: { "hi-Latn-IN": "/services/factory-labour" } sends the retired
   * language to the target, in that language when the target is published in
   * it, else in the target's default language. A retired language left out
   * of the map 404s (for versions that were never public).
   */
  retiredTo?: string | Partial<Record<LocaleTag, string>>;
  /**
   * Published but kept out of search: built, linkable and noindex, and left
   * out of the sitemap, hreflang and llms.txt (a form endpoint, the brand kit).
   */
  noindex?: true;
};

/** Dates of the content changes the current pages carry. */
const PHONE_FREE_JOBS = "2026-10-16";
const EDITORIAL_POLICY = "2026-10-16";
const CONTACT_CREW_FORM = "2026-10-16";
/** The business pages rebuilt in the site restructure (fewer pages, fewer words). */
const RESTRUCTURE = "2026-10-16";
/** Home, the services pages, /compliance and /faq: rates, quotation, headcount and principal employer answers. */
const BUYER_ANSWERS = "2026-12-22";
/** Bengaluru search pages: office cleaning, facility management, PF and ESI consultants (owner, 22 Dec 2026). */
const BENGALURU_SEARCH = "2026-12-22";
/** The role and city jobs pages: pay added to each (29 Nov 2026). */
const JOBS_PAY = "2026-11-29";
/** /jobs and /jobs/privacy: the wording pass of 10 Dec 2026. */
const JOBS_WORDING = "2026-12-10";
/** PT, LWF and Shops state pages: titles, slab and contribution wording (22 Dec 2026). */
const REFERENCE_WORDING = "2026-12-22";
const TERMS_PHONE_FREE = PHONE_FREE_JOBS;
/** The privacy notice's usage events now come only from what a visitor does, and counts say how a visit began (before: the minimum wage alerts paragraph, 10 Nov 2026). */
const TRACKING_NOTICE = "2026-11-28";

/**
 * The sitemap date of each state's wage page: the later of its check date and
 * its newest effective date in src/content/wages/<state>.json. Kept here by
 * hand so the registry (imported by the proxy and, through the i18n Link, by
 * every page's client JS) never pulls in the wage datasets. tests/wages.spec.mjs
 * fails when a dataset moves on and this map does not.
 */
export const WAGE_STATE_UPDATED: Readonly<Partial<Record<WageStateSlug, string>>> = {
  uttarakhand: "2026-11-19",
  "uttar-pradesh": "2026-11-19",
  delhi: "2026-12-19",
  karnataka: "2026-12-19",
  haryana: "2026-11-19",
  punjab: "2026-11-29",
  "andhra-pradesh": "2026-11-19",
  telangana: "2026-11-24",
  central: "2026-12-19",
  gujarat: "2026-11-29",
  "west-bengal": "2026-12-22",
};
/**
 * The day each wage page was first published (its status first set to
 * published in this file, from git): the citation date in the page's head
 * tags and JSON-LD (src/lib/wage-citation.ts). Never moves after that.
 */
export const WAGE_STATE_PUBLISHED: Readonly<Partial<Record<WageStateSlug, string>>> = {
  uttarakhand: "2026-10-16",
  "uttar-pradesh": "2026-10-16",
  delhi: "2026-10-16",
  haryana: "2026-10-17",
  punjab: "2026-10-17",
  "andhra-pradesh": "2026-10-22",
  karnataka: "2026-11-01",
  telangana: "2026-11-24",
  central: "2026-12-19",
  gujarat: "2026-11-29",
};
/** The hub went up with the first three states; the VDA tracker on 18 October 2026. */
export const WAGE_HUB_PUBLISHED = "2026-10-16";
export const WAGE_VDA_PUBLISHED = "2026-10-18";
const wageUpdated = (state: WageStateSlug) => {
  const updated = WAGE_STATE_UPDATED[state];
  if (!updated) throw new Error(`No WAGE_STATE_UPDATED date for ${state}`);
  return updated;
};
const WAGE_HUB_UPDATED = () =>
  (Object.keys(WAGE_STATE_STATUS) as WageStateSlug[])
    .filter((state) => WAGE_STATE_STATUS[state] === "published")
    .map(wageUpdated)
    .sort()
    .at(-1)!;

/**
 * Minimum wage pages (PLAN §5.5), English first. A state is published only
 * when every figure on it was verified end to end against the state's own
 * notification (src/content/wages/<state>.json, `verification`); otherwise
 * it stays in review: built, noindex, unlinked and out of the sitemap.
 * Haryana is not built yet (PLAN §5.5).
 *
 * hi-IN has one wage page, the worker-first hub, in review until a native
 * Hindi reviewer signs it off: built and noindex, unlinked, and out of the
 * sitemap and llms.txt. The Hindi state pages (translations of the employer
 * pages, never public) are retired with no target, so they 404.
 */
const WAGE_STATE_STATUS: Partial<Record<WageStateSlug, PageStatus>> = {
  uttarakhand: "published",
  "uttar-pradesh": "published",
  delhi: "published",
  // Published 1 Nov 2026 (owner): the 22 May 2026 single notification is in
  // force and not stayed; the 31 Oct audit confirmed every figure and that
  // the VDA is paid on top (gazette condition 1). Still challenged in the
  // High Court and under a Cabinet sub-committee review: court news is not
  // watched by the monitor (karnataka.json, verification).
  karnataka: "published",
  // Published 17 Oct 2026 (owner): one statewide rate each, from the
  // official Gazette copies. Still open: a named checker, and Punjab's July
  // 2025 LWF bill (shown on the page as pending).
  haryana: "published",
  punjab: "published",
  // Published 22 Oct 2026 (owner asked for it published, groundwork for
  // Visakhapatnam): every scheduled employment from the department's own
  // sheets and the 28 Sep 2026 VDA gazette. Still open: a named checker,
  // and the notifications behind the sheets, which the department no longer
  // hosts (andhra-pradesh.json, verification).
  "andhra-pradesh": "published",
  // Published 24 Nov 2026 (owner, with the Hyderabad business pages): G.O.Ms.
  // No. 6 of 30 May 2026 is in force from 1 June 2026, published in the
  // extraordinary gazette of 1 June 2026 on the State's own statement to the
  // High Court (the issue is not on the e-Gazette portal), and no order
  // suspends it. Still open: the union's suspension applications in
  // W.P.(PIL) 14 of 2023 (watched daily by the monitor), no VDA declared
  // under the order, a named checker (telangana.json, verification).
  telangana: "published",
  // Published 29 Nov 2026 (owner asked for it published): the central
  // sphere's rates, the 2017 basic rates plus the Labour Bureau's VDA from
  // 1 October 2026 (S.O. 2451(E) moved the VDA to it), every figure read
  // from the order page images. Still open: a named checker; S.O. 2451(E)'s
  // supersession wording, stated on the page as written, not interpreted;
  // places added to Areas A and B for HRA since 2017 (central.json,
  // verification).
  central: "published",
  // Published 29 Nov 2026 (owner asked for it built for publication): the
  // basic day rates of the eleven notifications in force plus the special
  // allowance from 1 October 2026 (Labour Commissioner's circular of 5 October
  // 2026, News page), every figure read from the page images. Still open: a
  // named checker; the Code on Wages (Gujarat) Rules, 2021 and the 20 May 2026
  // notifications are cited from third-party copies; how the nine municipal
  // corporations announced in January 2025 sit in the zones and in sweeping's
  // Area B; the 2026 contract labour circulars cite the superseded 1972 rules,
  // stated as written (gujarat.json, verification).
  gujarat: "published",
  // Built and in review (owner, 22 Dec 2026): every figure is from the Labour
  // Commissionerate's own circulars for July to December 2026. The January 2027
  // circulars are due within days, so publish with those rates (west-bengal.json,
  // verification). Still open: a named checker.
  "west-bengal": "review",
};

/**
 * Guides (PLAN §5.6, decision 9): written and checked against the Gazette,
 * but in review until the owner names a legal reviewer and the guide's
 * `review` is filled in (src/content/guides). content:check fails a
 * published guide without a reviewer. The CLRA guide is Phase 3.
 */
const GUIDES_WRITTEN = "2026-12-19";
const GUIDE_STATUS: Partial<Record<GuideSlug, { audience: Audience; status: PageStatus }>> = {
  "new-labour-codes": { audience: "mixed", status: "review" },
  // Never public (review, noindex): retired with no redirect, so it 404s. It
  // competed with /services for "contract labour"; a future CLRA explainer
  // takes /guides/contract-labour-act.
  "what-is-contract-labour": { audience: "mixed", status: "retired" },
};
/** The Hindi wage hub: a draft in review. */
const WAGE_HI_STATUS: PageStatus = "review";
/**
 * Shops and Establishments pages kept in review (10 Dec 2026, src/content/se):
 * built, noindex and unlinked until a headline fact rests on two agreeing
 * secondaries or the primary, and the monitor can watch the state's page.
 */
const SE_REVIEW: ReadonlySet<SeStateSlug> = new Set<SeStateSlug>([
  // The Labour Department's own pages disagree on whether registration applies
  // at all (in abeyance since 1989 vs free online registration in the 2025 rules).
  "delhi",
  // Facts confirmed, but labour.ap.gov.in renders only with JavaScript: nothing to watch.
  "andhra-pradesh",
  // Act 38 of 2026: s.4(5) "valid until closure" beside an unamended s.4(4)
  // five-year renewal; only the PRS copy found.
  "karnataka",
  // The 10-worker line rests on Ordinance VIII of 2025 having lapsed (Art. 213,
  // the Bill absent from the Council's lists); only news reports confirm it,
  // and most guides still say 20.
  "maharashtra",
  // col.gujarat.gov.in serves a firewall captcha to plain clients: unwatchable.
  // Two amending Acts of 2025-26 await commencement.
  "gujarat",
  // The fee rests on an undated department page that still lists renewal, and
  // no current list of the areas the Act covers was found.
  "madhya-pradesh",
]);
/** Holiday pages kept in review: sources not stable or not watchable yet (2 Dec 2026, src/content/holidays). */
const HOLIDAY_REVIEW: ReadonlySet<HolidayStateSlug> = new Set<HolidayStateSlug>([
  "madhya-pradesh",
  "tripura",
]);
/** Every holiday page and the hub: the list first (owner, 22 Dec 2026). */
const HOLIDAYS_REBUILT = "2026-12-22";
/** Holiday and LWF pages changed since: Delhi (court days added and removed), the Rangareddy zone's 2027 orders, Karnataka's press note for 2026. */
const HOLIDAY_UPDATED: Partial<Record<HolidayStateSlug, string>> = { delhi: "2026-12-25", telangana: "2026-12-25" };
const LWF_UPDATED: Partial<Record<(typeof LWF_STATE_SLUGS)[number], string>> = { karnataka: "2026-12-25" };

/**
 * Location pages (owner direction, 16 Oct 2026, publish as normal): drafts
 * until their copy in src/content/locations is written and checked; then
 * published, English only like the other business pages unless the region's
 * copy carries reviewed translations (LOCATION_HUB_LOCALES).
 */
const LOCATIONS_STATUS: PageStatus = "published";
/** The index: its wording pass, 10 Dec 2026. */
const LOCATIONS_UPDATED = "2026-12-10";
/** The day each region's pages (hub and industrial areas) last changed what they say. */
const LOCATION_UPDATED: Record<LocationCluster, string> = {
  haridwar: "2026-12-22",
  uttarakhand: "2026-12-22",
  bengaluru: "2026-12-22",
  "delhi-ncr": "2026-12-19",
  jalandhar: "2026-12-10",
  dehradun: "2026-12-10",
  visakhapatnam: "2026-12-10",
  hyderabad: "2026-12-10",
};

/** The three languages of every multi-language page (Punjabi and Kannada are per page: WITH_*). */
const ALL = { "en-IN": "published", "hi-IN": "published", "hi-Latn-IN": "published" } as const satisfies Partial<Record<LocaleTag, PageStatus>>;
/**
 * Regional languages, per page (owner direction, 17 Oct 2026): Punjabi on
 * the Punjab markets' hubs, Kannada on Bengaluru's, and both on the pages
 * every jobs visitor can reach (/jobs, the guided form, no fee, your
 * details). Drafts pending native review, like hi-IN.
 */
const WITH_PUNJABI = { ...ALL, "pa-IN": "published" } as const satisfies Partial<Record<LocaleTag, PageStatus>>;
const WITH_KANNADA = { ...ALL, "kn-IN": "published" } as const satisfies Partial<Record<LocaleTag, PageStatus>>;
const WITH_REGIONAL = { ...ALL, "pa-IN": "published", "kn-IN": "published" } as const satisfies Partial<Record<LocaleTag, PageStatus>>;
const EN = { "en-IN": "published" } as const;
/** Retired in the three languages it had (it never had Punjabi). */
const RETIRED_ALL = { "en-IN": "retired", "hi-IN": "retired", "hi-Latn-IN": "retired" } as const;
const RETIRED_EN = { "en-IN": "retired" } as const;
const RETIRED_REGIONAL = { "en-IN": "retired", "hi-IN": "retired", "hi-Latn-IN": "retired", "pa-IN": "retired", "kn-IN": "retired" } as const;
const RETIRED_EN_HINGLISH = { "en-IN": "retired", "hi-Latn-IN": "retired" } as const;

/**
 * Location pages are business pages: English by default, another language
 * only where search data supports it (owner direction, 24 Nov 2026).
 * Keyword Planner and Search Console, 24 Nov 2026: buyer searches naming a
 * place are English in every market; the non-English buyer words are
 * "thekedar" / "ठेकेदार" (Delhi NCR 1,300 / 320, Punjab 590 / 90,
 * Uttarakhand 320 / 110), so Hindi and Hinglish stay in the Hindi belt and
 * the Jalandhar region. Punjabi (0 buyer searches) and Telugu (0 naming a
 * place) are retired: each 308s to the page's neutral URL. Their copy stays
 * in src/content/locations for a return if the data changes. Drafts pending
 * native review; LocationPage throws if a listed language has no copy.
 */
const LOCATION_LOCALES: Partial<Record<LocationCluster, Partial<Record<LocaleTag, PageStatus>>>> = {
  haridwar: ALL,
  uttarakhand: ALL,
  dehradun: ALL,
  "delhi-ncr": ALL,
  jalandhar: { ...ALL, "pa-IN": "retired" },
  visakhapatnam: { "en-IN": "published", "te-IN": "retired" },
  hyderabad: { "en-IN": "published", "te-IN": "retired" },
};
/** Where a retired language of a location page goes: the same page, in its default language. */
const locationRetiredTo = (cluster: LocationCluster, path: string): PageEntry["retiredTo"] => {
  const retired = Object.entries(LOCATION_LOCALES[cluster] ?? {}).filter(([, s]) => s === "retired");
  return retired.length ? Object.fromEntries(retired.map(([l]) => [l, path])) : undefined;
};
/**
 * A jobs page. Its neutral URL (/jobs/packing) 308s to the English page in
 * one hop, like every other page (owner direction, 29 Nov 2026): until then
 * it answered 200 with a noindex language picker, so the unprefixed URLs
 * Google still knew from September passed nothing to /en-in/jobs/...
 * The header's language switch offers the other languages on the page.
 */
const jobsPage = (path: string, kind: PageKind, priority: number, changeFrequency: PageEntry["changeFrequency"] = "monthly"): PageEntry =>
  ({
    path,
    kind,
    audience: "jobs",
    locales: ALL,
    parent: path === "/jobs" ? "/" : "/jobs",
    updated: JOBS_PAY,
    changeFrequency,
    priority,
  }) satisfies PageEntry;

export const pageEntries: readonly PageEntry[] = [
  { path: "/", kind: "home", audience: "business", locales: EN, updated: BUYER_ANSWERS, changeFrequency: "monthly", priority: 1 },
  // The one services hub: crews, sectors (#sectors) and how an engagement runs.
  { path: "/services", kind: "static", audience: "business", locales: EN, parent: "/", updated: BUYER_ANSWERS, changeFrequency: "monthly", priority: 0.9 },
  // Merged into /services; the old /hi and /hinglish URLs take the same single hop.
  { path: "/services/contract-labour", kind: "service", audience: "business", locales: RETIRED_ALL, parent: "/services", retiredTo: "/services", updated: RESTRUCTURE, changeFrequency: "monthly", priority: 0.9 },
  // Merged into loading and unloading (its roles moved there).
  { path: "/services/warehouse-labour", kind: "service", audience: "business", locales: RETIRED_EN_HINGLISH, parent: "/services", retiredTo: "/services/loading-unloading-labour", updated: RESTRUCTURE, changeFrequency: "monthly", priority: 0.8 },
  // Service landings are English only: each Hinglish version 308s to the English page.
  ...["factory-labour", "loading-unloading-labour", "housekeeping"].map(
    (slug) =>
      ({
        path: `/services/${slug}`,
        kind: "service",
        audience: "business",
        locales: { "en-IN": "published", "hi-Latn-IN": "retired" },
        parent: "/services",
        retiredTo: { "hi-Latn-IN": `/services/${slug}` },
        updated: BUYER_ANSWERS,
        changeFrequency: "monthly",
        priority: 0.8,
      }) satisfies PageEntry,
  ),
  // The soft half of facility management, on the housekeeping teams (src/content/service-pages.ts).
  { path: "/services/facility-management", kind: "service", audience: "business", locales: EN, parent: "/services", updated: BENGALURU_SEARCH, changeFrequency: "monthly", priority: 0.8 },
  // Housekeeping by market (owner direction, 24 Nov 2026): the one service with city-level search demand (src/content/service-markets.ts).
  ...["delhi-ncr", "bengaluru", "hyderabad", "dehradun"].map(
    (market) =>
      ({ path: `/services/housekeeping/${market}`, kind: "service", audience: "business", locales: EN, parent: "/services/housekeeping", updated: BENGALURU_SEARCH, changeFrequency: "monthly", priority: 0.7 }) satisfies PageEntry,
  ),
  { ...jobsPage("/jobs", "jobs-index", 0.8), locales: WITH_REGIONAL, updated: JOBS_WORDING },
  // Focused guided application, also used by ads and direct application links.
  // A form, not a search landing page: the role and cluster pages rank instead.
  { ...jobsPage("/jobs/apply", "jobs-apply", 0.8), locales: WITH_REGIONAL, noindex: true },
  // Retired 19 Oct 2026 (owner): the "Spot a fake offer" link drew applicants
  // away from the form. The no-fee line stays in the form's footer.
  { ...jobsPage("/jobs/fees-and-fraud", "static", 0.5, "yearly"), locales: RETIRED_REGIONAL, retiredTo: "/jobs" },
  // What happens to an applicant's details, in plain words; the form's consent line above Send links here.
  { ...jobsPage("/jobs/privacy", "static", 0.4, "yearly"), locales: WITH_REGIONAL, updated: JOBS_WORDING },
  ...JOB_ROLE_SLUGS.map((slug) => jobsPage(`/jobs/${slug}`, "job-role", 0.8)),
  // Candidate categories (freshers, 10th, 12th pass), linked from the jobs overview.
  ...JOB_HUB_SLUGS.map((slug) => jobsPage(`/jobs/${slug}`, "job-hub", 0.7)),
  // Cluster jobs hubs (PLAN §5.3): /jobs/<cluster>, linked from /jobs and the cluster's buyer hub.
  { ...jobsPage(jobsHubPath("haridwar"), "jobs-city", 0.8), cluster: "haridwar" },
  // Jobs only: a worker list, no buyer hub yet (clusters.ts).
  { ...jobsPage(jobsHubPath("bengaluru"), "jobs-city", 0.7), locales: WITH_KANNADA, cluster: "bengaluru" },
  // A worker list since Kapurthala's own hub took the open packing work (20 Oct 2026).
  { ...jobsPage(jobsHubPath("jalandhar"), "jobs-city", 0.7), locales: WITH_PUNJABI, cluster: "jalandhar" },
  // Open work (Kapurthala packing), so priced like Haridwar's. Its own market since 20 Oct 2026.
  { ...jobsPage(jobsHubPath("kapurthala"), "jobs-city", 0.8), locales: WITH_PUNJABI, cluster: "kapurthala" },
  // A worker list (no open requirement named), its own market since 18 Oct 2026.
  { ...jobsPage(jobsHubPath("dehradun"), "jobs-city", 0.7), cluster: "dehradun" },
  // Worker lists for the rest of each state (owner direction, 17 Oct 2026).
  { ...jobsPage(jobsHubPath("uttarakhand"), "jobs-city", 0.7), cluster: "uttarakhand" },
  { ...jobsPage(jobsHubPath("punjab"), "jobs-city", 0.7), locales: WITH_PUNJABI, cluster: "punjab" },
  // Visakhapatnam and the rest of Andhra Pradesh (owner direction, 22 Oct 2026):
  // worker lists, no open requirement named; up before any ads run.
  { ...jobsPage(jobsHubPath("visakhapatnam"), "jobs-city", 0.7), cluster: "visakhapatnam" },
  { ...jobsPage(jobsHubPath("andhra-pradesh"), "jobs-city", 0.7), cluster: "andhra-pradesh" },
  // Hyderabad and Telangana outside it (owner direction, 27 Oct 2026): worker lists, like Visakhapatnam and Andhra Pradesh.
  { ...jobsPage(jobsHubPath("hyderabad"), "jobs-city", 0.7), cluster: "hyderabad" },
  { ...jobsPage(jobsHubPath("telangana"), "jobs-city", 0.7), cluster: "telangana" },
  // Haridwar's buyer page moved under /locations like every other market's
  // (owner direction, 17 Oct 2026); each language keeps its own on the hop.
  { path: "/haridwar-sidcul", kind: "cluster-hub", audience: "business", locales: RETIRED_ALL, parent: LOCATIONS_PATH, retiredTo: locationPath("haridwar"), updated: RESTRUCTURE, changeFrequency: "monthly", priority: 0.8 },
  // Location pages: the index, a hub per region, a page per industrial area.
  // Mixed audience: buyers and job seekers both search estate names. The
  // (locations) layout shows the business phone (owner decision, 29 Nov 2026).
  { path: LOCATIONS_PATH, kind: "static", audience: "mixed", locales: { "en-IN": LOCATIONS_STATUS }, parent: "/", updated: LOCATIONS_UPDATED, changeFrequency: "monthly", priority: 0.6 },
  ...LOCATION_CLUSTERS.flatMap((cluster) => [
    { path: locationPath(cluster), kind: "cluster-hub", audience: "mixed", locales: LOCATION_LOCALES[cluster] ?? { "en-IN": LOCATIONS_STATUS }, retiredTo: locationRetiredTo(cluster, locationPath(cluster)), parent: LOCATIONS_PATH, cluster, updated: LOCATION_UPDATED[cluster], changeFrequency: "monthly", priority: 0.8 } satisfies PageEntry,
    ...LOCATION_ESTATES[cluster].map((estate): PageEntry => {
      const path = estatePath(cluster, estate);
      // Moved to another region's hub: retired here, one 308 to the new page.
      const movedTo = MOVED_ESTATES[path];
      if (movedTo) return { path, kind: "estate", audience: "mixed", locales: RETIRED_EN, parent: locationPath(cluster), retiredTo: movedTo, updated: "2026-10-18", changeFrequency: "monthly", priority: 0.7 };
      return { path, kind: "estate", audience: "mixed", locales: LOCATION_LOCALES[cluster] ?? { "en-IN": LOCATIONS_STATUS }, retiredTo: locationRetiredTo(cluster, path), parent: locationPath(cluster), cluster, updated: LOCATION_UPDATED[cluster], changeFrequency: "monthly", priority: 0.7 };
    }),
  ]),
  // Sectors and engagement steps now live on /services.
  { path: "/industries", kind: "static", audience: "business", locales: RETIRED_EN, parent: "/", retiredTo: "/services#sectors", updated: RESTRUCTURE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/how-we-operate", kind: "static", audience: "business", locales: RETIRED_EN, parent: "/", retiredTo: "/services", updated: RESTRUCTURE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/compliance", kind: "static", audience: "business", locales: EN, parent: "/", updated: BUYER_ANSWERS, changeFrequency: "monthly", priority: 0.8 },
  // Compliance help for companies in Bengaluru (src/content/compliance-consultants.ts).
  { path: "/compliance/pf-esi-consultants-bengaluru", kind: "service", audience: "business", locales: EN, parent: "/compliance", updated: BENGALURU_SEARCH, changeFrequency: "monthly", priority: 0.7 },
  { path: "/vayasya-setu", kind: "static", audience: "business", locales: EN, parent: "/about", updated: RESTRUCTURE, changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", kind: "static", audience: "business", locales: EN, parent: "/", updated: RESTRUCTURE, changeFrequency: "monthly", priority: 0.7 },
  // Every buyer question, grouped; home, the service landings and the
  // location pages show their own few and link to /faq#<group>.
  { path: "/faq", kind: "static", audience: "business", locales: EN, parent: "/", updated: BUYER_ANSWERS, changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", kind: "static", audience: "business", locales: EN, parent: "/", updated: CONTACT_CREW_FORM, changeFrequency: "yearly", priority: 0.9 },
  { path: WAGE_HUB_PATH, kind: "wage-hub", audience: "mixed", locales: { ...EN, "hi-IN": WAGE_HI_STATUS }, parent: RESOURCES_PATH, updated: WAGE_HUB_UPDATED(), changeFrequency: "monthly", priority: 0.7 },
  ...Object.entries(WAGE_STATE_STATUS).map(
    ([state, status]) =>
      ({
        path: wageStatePath(state as WageStateSlug),
        kind: "wage-state",
        audience: "mixed",
        locales: { "en-IN": status, "hi-IN": "retired" },
        parent: WAGE_HUB_PATH,
        updated: wageUpdated(state as WageStateSlug),
        changeFrequency: "monthly",
        priority: 0.7,
      }) satisfies PageEntry,
  ),
  // Sources, method, checks and corrections for the wage pages and guides:
  // a static page beside the dynamic /minimum-wages/[state] route. The
  // editorial policy moved here from /about.
  // The VDA and DA revisions of the published states, from the same dataset:
  // "variable dearness allowance" ~6,600 searches a month, peaking each April
  // and October (Keyword Planner, 18 Oct 2026). Rebuilt daily like the hub;
  // `updated` moves with the newest state file.
  { path: WAGE_VDA_PATH, kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: WAGE_HUB_PATH, updated: WAGE_HUB_UPDATED(), changeFrequency: "monthly", priority: 0.6 },
  // Labour Welfare Fund by state, from src/content/statutory.ts (the wage
  // pages' employer dues): "labour welfare fund" ~12,100 searches a month,
  // Haryana 2,900, Delhi 1,600 (Keyword Planner, 18 Oct 2026). Reference
  // layout; its trail runs from home, like the wage hub.
  { path: LWF_PATH, kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: REFERENCE_WORDING, changeFrequency: "monthly", priority: 0.6 },
  // Haryana ("labour welfare fund haryana" ~2,900 a month) and Delhi (~1,600)
  // get pages of their own with what the hub has no room for: a worked
  // example, how to pay, late payment and penalties (src/content/lwf-states.ts).
  ...LWF_STATE_SLUGS.map(
    (state) =>
      ({ path: lwfStatePath(state), kind: "lwf-state", audience: "mixed", locales: { "en-IN": "published" }, parent: LWF_PATH, updated: LWF_UPDATED[state] ?? REFERENCE_WORDING, changeFrequency: "monthly", priority: 0.6 }) satisfies PageEntry,
  ),
  // EPF, ESIC and Professional Tax for employers (18 Oct 2026, src/content/topics):
  // employer-side searches ~25,000 (EPF), ~15,000 (ESIC) and ~12,100
  // ("professional tax karnataka") a month. Reference layout, English only.
  { path: "/epf", kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: "2026-10-18", changeFrequency: "monthly", priority: 0.6 },
  // Statutory bonus (18 Oct 2026): "bonus calculation" peaks at 18,100 a month in
  // October, "payment of bonus act" at 14,800 (Keyword Planner).
  { path: "/bonus", kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: "2026-11-29", changeFrequency: "monthly", priority: 0.6 },
  // What one worker costs (10 Dec 2026): the minimum wage, the dues and the
  // cost a day; the bridge from the wage pages to a crew enquiry.
  { path: "/ctc-calculator", kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
  { path: "/gratuity", kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: "2026-10-18", changeFrequency: "monthly", priority: 0.6 },
  { path: "/esic", kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: "2026-12-14", changeFrequency: "monthly", priority: 0.6 },
  { path: PT_PATH, kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: REFERENCE_WORDING, changeFrequency: "monthly", priority: 0.5 },
  { path: "/professional-tax/karnataka", kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: "/professional-tax", updated: BENGALURU_SEARCH, changeFrequency: "monthly", priority: 0.6 },
  // Every other state that levies it (1 Dec 2026, src/content/pt): "professional
  // tax west bengal" and "… karnataka" ~12,100 a month, Maharashtra 9,900,
  // Andhra Pradesh 5,400, Telangana 4,400, Kerala 2,400 (Keyword Planner).
  ...PT_STATE_SLUGS.map(
    (state) =>
      ({ path: ptStatePath(state), kind: "pt-state", audience: "mixed", locales: { "en-IN": "published" }, parent: PT_PATH, updated: REFERENCE_WORDING, changeFrequency: "monthly", priority: 0.6 }) satisfies PageEntry,
  ),
  // Shops and Establishments (10 Dec 2026, src/content/se): "shop act licence"
  // 14,800 a month, "gumasta licence" 12,100, "shop and establishment
  // registration" 8,100, Telangana's "labour licence" 22,200 (Keyword Planner,
  // reports/2026-12-10 compliance search demand.md).
  // The reference index (owner, 10 Dec 2026): every topic hub's parent, and
  // the business bar's Resources. Pick a state, then a topic.
  { path: RESOURCES_PATH, kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: "/", updated: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
  { path: SE_PATH, kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: "2026-12-10", changeFrequency: "monthly", priority: 0.6 },
  ...SE_STATE_SLUGS.map(
    (state) =>
      ({ path: seStatePath(state), kind: "se-state", audience: "mixed", locales: { "en-IN": SE_REVIEW.has(state) ? "review" : "published" }, parent: SE_PATH, updated: REFERENCE_WORDING, changeFrequency: "monthly", priority: 0.6 }) satisfies PageEntry,
  ),
  // Holiday lists and the factory and shop holidays law (1 Dec 2026, src/content/holidays):
  // "holiday list 2026" peaked at 110,000 a month in October 2025, "holiday list
  // 2027" is rising (2,400 → 12,100); one page per government, the year in the title.
  { path: HOLIDAYS_PATH, kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: RESOURCES_PATH, updated: HOLIDAYS_REBUILT, changeFrequency: "monthly", priority: 0.6 },
  // Every state and UT researched (2 Dec 2026); a page is published only where
  // its sources are stable and the monitor can watch for the next list. The
  // rest stay in review (built, noindex, unlinked) until they are.
  ...HOLIDAY_STATE_SLUGS.map(
    (state) =>
      ({ path: holidayStatePath(state), kind: "holiday-state", audience: "mixed", locales: { "en-IN": HOLIDAY_REVIEW.has(state) ? "review" : "published" }, parent: HOLIDAYS_PATH, updated: HOLIDAY_UPDATED[state] ?? HOLIDAYS_REBUILT, changeFrequency: "monthly", priority: 0.6 }) satisfies PageEntry,
  ),
  { path: WAGE_METHOD_PATH, kind: "static", audience: "mixed", locales: { "en-IN": "published" }, parent: WAGE_HUB_PATH, updated: EDITORIAL_POLICY, changeFrequency: "yearly", priority: 0.5 },
  // Guides sit in the reference section beside the wage pages (its header),
  // so their trail runs through the wage hub, not /compliance.
  ...Object.entries(GUIDE_STATUS).map(
    ([slug, guide]) =>
      ({
        path: guidePath(slug as GuideSlug),
        kind: "guide",
        audience: guide.audience,
        locales: { "en-IN": guide.status },
        parent: RESOURCES_PATH,
        updated: GUIDES_WRITTEN,
        changeFrequency: "monthly",
        priority: 0.6,
      }) satisfies PageEntry,
  ),
  // Where the links in our rate alert emails open (confirm, stop): reached only from those emails, kept out of search.
  { path: "/alerts", kind: "static", audience: "mixed", locales: EN, parent: WAGE_HUB_PATH, noindex: true, updated: "2026-11-10", changeFrequency: "yearly", priority: 0.1 },
  // For press and printers: linked from About and the footer, kept out of search.
  { path: "/brand", kind: "static", audience: "business", locales: EN, parent: "/about", noindex: true, updated: RESTRUCTURE, changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", kind: "legal", audience: "mixed", locales: EN, parent: "/", updated: TRACKING_NOTICE, changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", kind: "legal", audience: "mixed", locales: EN, parent: "/", updated: TERMS_PHONE_FREE, changeFrequency: "yearly", priority: 0.3 },
];

/**
 * Old or alternative URLs that 308 to a page and are never linked. Each one
 * keeps the locale it was asked in when the target has it.
 */
export const pathAliases: Readonly<Record<string, string>> = {
  // Short state codes (/minimum-wages/up) for the published state pages.
  ...Object.fromEntries(
    Object.entries(WAGE_STATE_CODES)
      .filter(([, state]) => WAGE_STATE_STATUS[state] === "published")
      .map(([code, state]) => [`${WAGE_HUB_PATH}/${code}`, wageStatePath(state)]),
  ),
};
