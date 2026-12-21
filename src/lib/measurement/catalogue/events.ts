/**
 * Every event the site sends, with its properties typed: the gateway's
 * track() and the server's reportServerCount() take a name from here and
 * the props its interface lists, so a misspelt name or property fails tsc.
 * Layer 1 (pure). The group's rules (Group Wiki, "Web Tracking Standard"):
 *   - nothing Umami records itself (page URL and title, referrer, UTM and
 *     click ids, device, geo, browser language, visit duration, entry and
 *     exit, web vitals, heatmaps and replays) is sent again, so no `page`
 *     property and no timers, scroll or impression events;
 *   - every browser event comes from something the visitor did (a click, a
 *     tap, a key press, a submit): a visit that lands and leaves sends one
 *     page view and no event, so Umami's bounce rate stays true.
 * Visitor context goes in session data (SESSION_PROPS), which
 * does not count as an interaction.
 *
 * Data classes:
 *   - anonymous: fixed labels, known paths, counts and model output;
 *   - pseudonymous: says something about the visit that could narrow down a
 *     person with other data (referring host, campaign tags, which carry
 *     whatever the link's author put in them);
 *   - personal: what a person typed or an identifier of them.
 * No personal property goes to an analytics sink, with one documented
 * exception: form_abandon_draft (see its `exception`).
 */
import type { AdsConversion } from "../config";
import type { PurposeId } from "../purposes";

export type DataClass = "anonymous" | "pseudonymous" | "personal";
export type Sink = "umami" | "ga4" | "meta" | "google-ads" | "umami-server";
/** Who reads an event: an Umami board or funnel, a GA4 key event, bidding, a doc's metric (data-demand: use of the wage data files). */
export type Consumer =
  | "area-intent-board"
  | "area-intent-metrics"
  | "form-funnel"
  | "jobs-ads-board"
  | "ga4-key-event"
  | "ads-bidding"
  | "site-health"
  | "data-demand";

type YesNo = "yes" | "no";
/** Where a link sits on the page (AnalyticsTracker zoneOf). */
export type Zone = "picker" | "mobile_menu" | "header" | "footer" | "call_desk" | "main";
/** The enquiry forms: the crew form (contact, or site_assessment from ?type=assessment), the compliance form and the callback form. */
export type FormType = "contact" | "site_assessment" | "compliance_help" | "callback";
/** Why a send failed on the way or at the server (failureOfStatus, src/lib/form-analytics.ts). */
export type SendFailure = "verification" | "network" | "rate_limit" | "server";
/** A market pick against what the context had put first on that side. */
export type PickOutcome = "confirmed" | "corrected" | "self_chosen";

/** Campaign facts of the visit's first page, sent with a submission (src/lib/measurement/attribution.ts). */
export type FirstTouch = { first_utm_source?: string; first_utm_campaign?: string; landing?: string };

/** The browser's events (gateway track): Umami and GA4 for every visitor. */
export interface BrowserEventProps {
  // The job application (src/components/jobs/quick-apply.tsx).
  /** The first answer, tap or file in the jobs form. */
  job_form_start: { entry: "fresh" | "preset" | "restored"; variant: "quick" };
  /** One question answered; the area question also says how the answer was found. */
  job_form_step: {
    step: string;
    answer: string;
    changed?: YesNo;
    area_source?: string;
    decided?: string;
    band?: string;
    pick?: string;
    position?: number;
    guesses?: number;
    home_state?: string;
    v?: number;
    /** The area's market ("other" for Somewhere else) and the pick's outcome, when the context chose the options or the form asked. */
    market?: string;
    outcome?: PickOutcome;
  };
  /** Send pressed and refused, a send that failed, or a file turned away. */
  job_form_error: {
    reason: "validation" | SendFailure | "expired" | "file_rejected" | "upload_failed";
    checks?: string;
    file_kind?: string;
    challenged?: YesNo;
  };
  /** One per application the server accepted. */
  job_form_submit: {
    work: string;
    experience: string;
    questions: number;
    files: number;
    /** How many of the files were photos shrunk in the browser before upload (src/lib/prepare-upload.ts). */
    files_resized: number;
    cluster: string;
    area_source: string;
    band: string;
    home_state: string;
    form_seconds: number;
    corrections: string;
    pastes: string;
    challenged: YesNo;
    /** "no" when the browser check never gave a token and the application went unchecked. */
    checked: YesNo;
  };

  // The business enquiry: the crew and compliance form, and the callback form (contact/).
  /** The first change in the form. */
  contact_form_start: { form_type: FormType; prefilled: YesNo };
  /** Continue to the contact step. */
  contact_form_step: {
    form_type: FormType;
    step: "requirement" | "contact";
    headcount_band?: string;
    needs?: number;
    start_window?: string;
    duration_band?: string;
    roles?: number;
    /** The site suggestion picked (1 = first), 0 when the place was typed (src/markets/site-suggest.ts). */
    site_pick_rank?: number;
  };
  contact_form_error: { form_type: FormType; reason: "validation" | SendFailure; step?: "requirement" | "contact"; checks?: string; challenged?: YesNo };
  /** One per enquiry the server accepted. GA4 receives it as generate_lead. */
  contact_form_submit: {
    form_type: FormType;
    cluster: string;
    headcount_band: string;
    site_state?: string;
    needs?: string;
    duration_band?: string;
    start_window?: string;
    qualified: YesNo;
    form_seconds: number;
    challenged: YesNo;
  };
  /** A started tracked form left unsent: field names and counts, never values. */
  form_abandon: { form: string; last_field: string; filled: string; empty: string; errors: string; tried_send: YesNo; form_seconds: number };

  // Links (AnalyticsTracker's one click listener).
  /**
   * line: which hiring line on a jobs hub's call desk was tapped, "1" to "3" in the desk's order.
   * phone_copy: a number copied, not tapped (laptop readers dial from their own phone).
   */
  contact_click: { method: "phone" | "phone_copy" | "email" | "whatsapp"; zone: Zone; line?: string };
  file_download: { file: string };
  outbound_click: { domain: string };

  // Choices with no URL of their own.
  /** A market link or the "Jobs in" row (src/context/report.ts reportMarketPick). */
  market_pick: { market: string; surface: string; outcome: PickOutcome; decided: string; band: string; position: number; explicit: YesNo; v: number };
  /** A language picked in the header or on the language picker. */
  language_select: { to: string; surface: "header" | "picker"; position?: number | "more"; order_key?: string };

  // Minimum wage rate alerts (docs/rate-alerts.md): the state, never the address.
  rate_alert_subscribe: { state: string };
  rate_alert_error: { state: string; reason: "validation" | SendFailure };
  /** The worker cost calculator's first change on a page view: the state it was on, and what was changed first. */
  cost_calc_use: { state: string; first: "state" | "pay" | "charge" };
}

/** Server counts (src/lib/measurement/server.ts): the separate "Vayasya Seva (server events)" website. */
export interface ServerEventProps {
  application_received: {
    channel: string;
    form: string;
    role: string;
    hub: string;
    source: string;
    locale: string;
    cluster: string;
    page_cluster: string;
    area: string;
    files: number;
    /** "no" when the jobs form's browser check never passed (sent unchecked, rate limited). */
    checked: YesNo;
  } & FirstTouch;
  /** request_type is left out by the agent route. */
  enquiry_received: { channel: string; cluster: string; qualified: YesNo; request_type?: string } & FirstTouch;
  rate_alert: { action: string; states: number; result: string };
  /** A crawler or assistant, never a person; the event URL is the path it read. */
  ai_fetch: { bot: string; operator: string; kind: string; signed: YesNo; country: string };
  /**
   * A wage data file fetched (src/lib/data-fetch.ts): file is the
   * jurisdiction's slug, "all" or "changes"; format json, csv or atom;
   * client the AI bot's name or script, crawler, browser or other. The event
   * URL is the file's path.
   */
  data_fetch: { file: string; format: string; client: string };
}

export interface EventProps extends BrowserEventProps, ServerEventProps {
  /** Umami only (gateway trackDraft): what an unsent form held, by field name. */
  form_abandon_draft: { form: string; last_field: string; [field: string]: string | number };
  /** The Google tag's Ads conversion (gateway trackConversion). */
  conversion: { send_to: AdsConversion };
}

export type BrowserEvent = keyof BrowserEventProps;
export type ServerEvent = keyof ServerEventProps;
export type EventId = keyof EventProps;
export type PropsOf<E extends EventId> = EventProps[E];

export type EventSpec = {
  purpose: PurposeId;
  sinks: readonly Sink[];
  /** Every property it may carry ("*" for any key), with its data class. */
  props: Readonly<Record<string, DataClass>>;
  consumers: readonly Consumer[];
  /** The Meta standard event it maps to (routes.ts META_EVENTS). */
  meta?: string;
  /** The name GA4 receives instead (routes.ts GA4_NAMES). */
  ga4Name?: string;
  /** The Google Ads conversion sent beside it (gateway trackConversion). */
  adsConversion?: AdsConversion;
  /** The tracked form (data-analytics-form) it starts or completes (routes.ts FORM_STARTS, FORM_DONE). */
  startsForm?: string;
  completesForm?: string;
  /** Why a personal property is allowed to this sink. */
  exception?: string;
  /** Where it is sent from. */
  source: string;
};

/** A spec whose `props` names exactly the properties the event's type has. */
type Spec<P> = Omit<EventSpec, "props"> & { props: { readonly [K in keyof Required<P>]: DataClass } };

const A = "anonymous" as const;
const P = "pseudonymous" as const;
const X = "personal" as const;

const TRACKED: readonly Sink[] = ["umami", "ga4"];
const UMAMI: readonly Sink[] = ["umami"];
const SERVER: readonly Sink[] = ["umami-server"];
const TRACKER = "src/components/analytics-tracker.tsx";
const QUICK = "src/components/jobs/quick-apply.tsx";
const CONTACT = "src/app/[locale]/(marketing)/contact/contact-form.tsx, callback-form.tsx";
const ALERT = "src/components/reference/rate-alert-signup.tsx";
const FIRST_TOUCH = { first_utm_source: P, first_utm_campaign: P, landing: A } as const;

export const EVENTS: { readonly [E in EventId]: Spec<EventProps[E]> } = {
  job_form_start: { purpose: "form-behaviour", sinks: TRACKED, props: { entry: A, variant: A }, consumers: ["form-funnel", "jobs-ads-board"], startsForm: "quick", source: QUICK },
  job_form_step: {
    purpose: "form-behaviour",
    sinks: TRACKED,
    props: { step: A, answer: A, changed: A, area_source: A, decided: A, band: A, pick: A, position: A, guesses: A, home_state: P, v: A, market: A, outcome: A },
    consumers: ["form-funnel", "area-intent-metrics", "area-intent-board"],
    source: QUICK,
  },
  job_form_error: { purpose: "form-behaviour", sinks: TRACKED, props: { reason: A, checks: A, file_kind: A, challenged: A }, consumers: ["form-funnel", "site-health"], source: `${QUICK}, src/components/jobs/job-files.tsx` },
  job_form_submit: {
    purpose: "form-behaviour",
    sinks: [...TRACKED, "meta"],
    props: { work: A, experience: A, questions: A, files: A, files_resized: A, cluster: A, area_source: A, band: A, home_state: P, form_seconds: A, corrections: A, pastes: A, challenged: A, checked: A },
    consumers: ["form-funnel", "jobs-ads-board", "ga4-key-event", "area-intent-metrics"],
    meta: "SubmitApplication",
    adsConversion: "jobApplication",
    completesForm: "quick",
    source: QUICK,
  },

  contact_form_start: { purpose: "form-behaviour", sinks: TRACKED, props: { form_type: A, prefilled: A }, consumers: ["form-funnel"], startsForm: "contact", source: CONTACT },
  contact_form_step: {
    purpose: "form-behaviour",
    sinks: TRACKED,
    props: { form_type: A, step: A, headcount_band: A, needs: A, start_window: A, duration_band: A, roles: A, site_pick_rank: A },
    consumers: ["form-funnel"],
    source: CONTACT,
  },
  contact_form_error: { purpose: "form-behaviour", sinks: TRACKED, props: { form_type: A, reason: A, step: A, checks: A, challenged: A }, consumers: ["form-funnel"], source: CONTACT },
  contact_form_submit: {
    purpose: "form-behaviour",
    sinks: [...TRACKED, "meta"],
    props: { form_type: A, cluster: A, headcount_band: A, site_state: A, needs: A, duration_band: A, start_window: A, qualified: A, form_seconds: A, challenged: A },
    consumers: ["form-funnel", "ga4-key-event"],
    meta: "Lead",
    ga4Name: "generate_lead",
    adsConversion: "businessEnquiry",
    completesForm: "contact",
    source: CONTACT,
  },
  form_abandon: {
    purpose: "form-behaviour",
    sinks: TRACKED,
    props: { form: A, last_field: A, filled: A, empty: A, errors: A, tried_send: A, form_seconds: A },
    consumers: ["form-funnel"],
    source: TRACKER,
  },

  contact_click: { purpose: "basic-counts", sinks: [...TRACKED, "meta"], props: { method: A, zone: A, line: A }, consumers: ["ga4-key-event", "jobs-ads-board"], meta: "Contact", source: TRACKER },
  file_download: { purpose: "basic-counts", sinks: TRACKED, props: { file: A }, consumers: [], source: TRACKER },
  outbound_click: { purpose: "basic-counts", sinks: TRACKED, props: { domain: P }, consumers: [], source: TRACKER },

  market_pick: {
    purpose: "area-intent",
    sinks: TRACKED,
    props: { market: A, surface: A, outcome: A, decided: A, band: A, position: A, explicit: A, v: A },
    consumers: ["area-intent-board", "area-intent-metrics"],
    source: "src/context/report.ts (header, market lists, the Jobs in row)",
  },
  language_select: {
    purpose: "basic-counts",
    sinks: TRACKED,
    props: { to: A, surface: A, position: A, order_key: A },
    consumers: [],
    source: "src/components/layout/header.tsx, src/app/(picker)/select-language/[rank]/[[...path]]/language-choices.tsx",
  },

  rate_alert_subscribe: { purpose: "form-behaviour", sinks: TRACKED, props: { state: A }, consumers: ["form-funnel"], source: ALERT },
  rate_alert_error: { purpose: "form-behaviour", sinks: TRACKED, props: { state: A, reason: A }, consumers: ["form-funnel"], source: ALERT },
  cost_calc_use: { purpose: "basic-counts", sinks: TRACKED, props: { state: A, first: A }, consumers: [], source: "src/components/reference/worker-cost-calculator.tsx" },

  form_abandon_draft: {
    purpose: "form-drafts",
    sinks: UMAMI,
    props: { form: A, last_field: A, "*": X },
    consumers: ["form-funnel"],
    exception:
      "The one personal event: what an unsent form held, by field name. Umami on our own servers only (never GA4 or Meta), deleted after 30 days by the nightly job in vayasya-infra apps/umami, used to fix the forms and follow up (privacy §2 Unfinished forms).",
    source: TRACKER,
  },
  conversion: { purpose: "ads-measurement", sinks: ["google-ads"], props: { send_to: A }, consumers: ["ads-bidding"], source: `${QUICK}, ${CONTACT}` },

  application_received: {
    purpose: "server-counts",
    sinks: SERVER,
    props: { channel: A, form: A, role: A, hub: A, source: A, locale: A, cluster: A, page_cluster: A, area: A, files: A, checked: A, ...FIRST_TOUCH },
    consumers: ["jobs-ads-board", "area-intent-metrics"],
    source: "src/lib/talent-intake/submit.ts",
  },
  enquiry_received: {
    purpose: "server-counts",
    sinks: SERVER,
    props: { channel: A, cluster: A, qualified: A, request_type: A, ...FIRST_TOUCH },
    consumers: [],
    source: "src/server/submissions/types/business-enquiry.ts",
  },
  rate_alert: { purpose: "server-counts", sinks: SERVER, props: { action: A, states: A, result: A }, consumers: [], source: "src/server/submissions/types/rate-alert.ts" },
  ai_fetch: { purpose: "server-counts", sinks: SERVER, props: { bot: A, operator: A, kind: A, signed: A, country: A }, consumers: ["site-health"], source: "src/proxy.ts" },
  // Who depends on the wage data, measured before any paid feed is considered (owner, 29 Nov 2026).
  data_fetch: { purpose: "server-counts", sinks: SERVER, props: { file: A, format: A, client: A }, consumers: ["data-demand"], source: "src/proxy.ts" },
};

/** Umami session data (gateway setSession), not events: identify with data only, never an id. */
export interface SessionData {
  locale: string;
  /** The visitor context's 10% comparison group (src/context). */
  holdout: YesNo;
  // The visitor context's latest decision (src/context/report.ts), re-sent when it changes.
  ctx_v: number;
  ctx_basis: string;
  ctx_band: string;
  ctx_aud: string;
  ctx_intent: string;
  ctx_jobs: string;
  ctx_business: string;
  ctx_lang: string;
}

export const SESSION_PROPS: { readonly [K in keyof SessionData]: DataClass } = {
  locale: A,
  holdout: A,
  ctx_v: A,
  ctx_basis: A,
  ctx_band: A,
  ctx_aud: A,
  ctx_intent: A,
  ctx_jobs: A,
  ctx_business: A,
  ctx_lang: A,
};

/** Umami page views (gateway trackPage): a known path plus campaign tags and ?cluster=, or /_404/<path>. */
export const PAGE_VIEW_PROPS: Readonly<Record<string, DataClass>> = { url: P };
