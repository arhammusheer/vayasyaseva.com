/**
 * The purpose registry: every reason the site measures something, which
 * tools carry it, what it collects and where the privacy notice describes
 * it. Layer 1 of src/lib/measurement (pure: no window, no server-only, no
 * enums; node tests import it through register-ts).
 *
 * There is no consent banner (owner decision, 29 Nov 2026): no Indian law in
 * force requires one, and the DPDP Act's notice and consent duties start on
 * 13 May 2027. Every purpose runs on every visit where the build can run it
 * (`enabled`), and the privacy notice (src/content/privacy.ts) describes it.
 * Before 13 May 2027 the site needs a DPDP notice and consent flow.
 */
import type { MeasurementEnv } from "./config";

export type Vendor = "vercel" | "umami" | "umami-server" | "ga4" | "google-ads" | "google-ads-server" | "meta";
export type PurposeSide = "client" | "server" | "both";

export type NoticeRow = { what: string; gets: string };
export type PurposeNotice = {
  /** Section of /privacy (src/content/privacy.ts) that describes it in full. */
  section: string;
  /** The bold lead-in of that paragraph, exactly as privacyContent has it. */
  lead: string;
  /** Its row in the §3 table (noticeRows), if it has one. */
  row?: NoticeRow;
};

export type Purpose = {
  id: PurposeId;
  vendors: readonly Vendor[];
  side: PurposeSide;
  /** Whether this build or server can run it at all (a tool id is set, production…). */
  enabled: (env: MeasurementEnv) => boolean;
  /** What it collects, in a sentence. */
  data: string;
  /** Browser storage and cookies it reads or writes ("where:key"). */
  storage: readonly string[];
  notice: PurposeNotice;
};

export const PURPOSE_IDS = [
  "basic-counts",
  "form-behaviour",
  "area-intent",
  "server-counts",
  "ads-click-report",
  "ga4",
  "replays",
  "form-drafts",
  "ads-measurement",
  "meta-pixel",
  "language-preference",
  "visitor-context",
] as const;
export type PurposeId = (typeof PURPOSE_IDS)[number];

/** The client tags mount only when a GA4 id is set (the <Analytics> tree in the layouts). */
const tagsMounted = (env: MeasurementEnv) => Boolean(env.gaId);
const umamiLoads = (env: MeasurementEnv) => tagsMounted(env) && Boolean(env.umamiWebsiteId);

const COUNTS_LEAD = "**Site counts.**";

export const PURPOSES: readonly Purpose[] = [
  {
    id: "basic-counts",
    vendors: ["vercel", "umami"],
    side: "client",
    enabled: tagsMounted,
    data: "Page views with a known path (unknown paths as /other), referrer, device and browser category, approximate location; Umami session data (locale, holdout, the visitor context's decision) and fixed-label interaction events: links, buttons, FAQ answers, copies, downloads.",
    storage: [],
    notice: {
      section: "2",
      lead: COUNTS_LEAD,
      row: {
        what: "Page counts (Vercel Web Analytics, and Umami on our own servers)",
        gets: "Pages viewed, referring site, device type, approximate location, and which links and form steps are used.",
      },
    },
  },
  {
    id: "form-behaviour",
    vendors: ["umami"],
    side: "client",
    enabled: umamiLoads,
    data: "Fixed-label form events: fields used (by name), time per field, corrections, pastes, digit and character counts, failed checks, files added, starts, steps, errors, completions and abandonment.",
    storage: [],
    notice: { section: "2", lead: COUNTS_LEAD },
  },
  {
    id: "area-intent",
    vendors: ["umami"],
    side: "client",
    enabled: umamiLoads,
    data: "The visitor context's decision (audience, market and language order) as Umami session data, and one market_pick event per market link or form area picked (docs/visitor-context.md).",
    storage: [],
    notice: { section: "2", lead: COUNTS_LEAD },
  },
  {
    id: "server-counts",
    vendors: ["umami-server"],
    side: "server",
    enabled: (env) => env.production,
    data: "One event per application or enquiry the server accepts (application_received, enquiry_received) with fixed labels, list answers and the visit's first campaign; AI crawler fetches and wage data file fetches.",
    storage: [],
    notice: { section: "2", lead: COUNTS_LEAD },
  },
  {
    id: "ads-click-report",
    vendors: ["google-ads-server"],
    side: "both",
    // The browser keeps the click in every build; the server upload also
    // needs its key, action id and VERCEL_ENV=production (google-ads-conversions.ts).
    enabled: () => true,
    data: "The Google Ads click id (gclid, gbraid or wbraid) from the landing URL, kept for the tab and sent with a job application; the server reports the click, the time and the application reference to Google Ads.",
    storage: ["sessionStorage:vayasya-ad-click"],
    notice: {
      section: "2",
      lead: "**Job applications from our ads.**",
      row: {
        what: "Ad-click report for job applications (Google Ads)",
        gets: "That one of our ad clicks led to an application: the click identifier, time and our reference.",
      },
    },
  },
  {
    id: "ga4",
    vendors: ["ga4"],
    side: "client",
    enabled: tagsMounted,
    data: "Google Analytics page views and the same fixed-label events, with Google signals and ad personalisation on.",
    storage: ["cookie:_ga", "cookie:_ga_<stream>"],
    notice: {
      section: "2",
      lead: "**Google Analytics.**",
      row: {
        what: "Google Analytics",
        gets: "Pages, traffic sources, approximate location, device details and site actions, linked to Google signals. Sets cookies.",
      },
    },
  },
  {
    id: "replays",
    vendors: ["umami"],
    side: "client",
    enabled: umamiLoads,
    data: "Umami session recordings and heatmaps, unmasked (forms and typed values included, file contents never), kept one year.",
    storage: [],
    notice: {
      section: "2",
      lead: "**Recordings and heatmaps.**",
      row: {
        what: "Recordings and heatmaps (Umami, on our own servers)",
        gets: "Your visit as you saw it, including what you type into forms, not file contents. Kept one year unless saved to fix a problem.",
      },
    },
  },
  {
    id: "form-drafts",
    vendors: ["umami"],
    side: "client",
    enabled: umamiLoads,
    data: "What an unsent form held, by field name (form_abandon_draft), deleted after 30 days.",
    storage: [],
    notice: {
      section: "2",
      lead: "**Unfinished forms.**",
      row: {
        what: "Unfinished forms (Umami, on our own servers)",
        gets: "What you typed in a form you left unsent, so we can fix the form or follow up with you. Deleted after 30 days.",
      },
    },
  },
  {
    id: "ads-measurement",
    vendors: ["google-ads"],
    side: "client",
    enabled: (env) => tagsMounted(env) && Boolean(env.googleAdsId),
    data: "The Google tag's Ads destination: conversions (job application, business enquiry), enhanced conversions, remarketing audiences and ad personalisation.",
    storage: ["cookie:_gcl_au", "cookie:_gcl_aw"],
    notice: {
      section: "2",
      lead: "**Google Ads.**",
      row: {
        what: "Google Ads",
        gets: "That a visit from one of our ads ended in an enquiry or application, and your visit, for showing you our ads later (remarketing).",
      },
    },
  },
  {
    id: "meta-pixel",
    vendors: ["meta"],
    side: "client",
    enabled: (env) => tagsMounted(env) && Boolean(env.metaPixelId),
    data: "The Meta Pixel: page views and three standard events (SubmitApplication, Lead, Contact), for ad measurement, audiences and remarketing on Facebook and Instagram.",
    storage: ["cookie:_fbp", "cookie:_fbc"],
    notice: {
      section: "2",
      lead: "**Meta (Facebook and Instagram).**",
      row: {
        what: "Meta Pixel (Facebook and Instagram)",
        gets: "Pages viewed and whether you applied, sent an enquiry or tapped to contact us, for ad measurement and showing you our ads. Sets cookies.",
      },
    },
  },
  {
    id: "language-preference",
    vendors: [],
    side: "both",
    enabled: () => true,
    data: "The language picked on a language-select page, so that page lists it first next time; not measurement.",
    storage: ["cookie:vspl_lang"],
    notice: { section: "2", lead: "**Language choice.**" },
  },
  {
    // Owner decisions, 18 Oct 2026 (docs/visitor-context.md): the site decides
    // in the browser which markets and languages to put first.
    id: "visitor-context",
    vendors: [],
    side: "both",
    enabled: () => true,
    data: "Which markets and languages the site puts first: the markets the visitor picked (labelled links, the jobs form's area, the crew form's site place) and whether they came for jobs or for workers, for up to 90 days; this visit's pages, campaign tags and a 10% comparison group; the country, state and market of the connection's IP for the browser session. Kept in the browser and read by the site's server only to order the language choices; not measurement.",
    storage: ["cookie:vs_ctx", "cookie:vs_geo", "sessionStorage:vs-ctx-session-v1", "sessionStorage:vs-ctx-geo-v1"],
    notice: { section: "2", lead: "**Where you want to work or hire.**" },
  },
];

const BY_ID = new Map(PURPOSES.map((p) => [p.id, p]));

export function purpose(id: PurposeId): Purpose {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`unknown measurement purpose ${id}`);
  return found;
}

/** Whether a purpose runs in this build or on this server. */
export const runs = (id: PurposeId, env: MeasurementEnv) => purpose(id).enabled(env);
