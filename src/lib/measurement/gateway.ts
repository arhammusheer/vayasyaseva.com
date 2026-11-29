"use client";
/**
 * The one way the browser sends measurement. Layer 3: call sites name an
 * event from the catalogue (catalogue/events.ts) with the props its type
 * lists; the gateway routes it.
 *
 * Route table:
 *   - Umami: every event, every visitor (cookie-free, our own servers);
 *   - GA4: the same event, under the name in routes.ts GA4_NAMES where it
 *     has one (contact_form_submit is GA4's generate_lead key event);
 *   - Meta: the three outcome events in routes.ts META_EVENTS, when the
 *     pixel runs (a pixel id is set);
 *   - routes.ts formStep: an event that starts or completes a tracked form
 *     tells AnalyticsTracker, which counts a started, unsent form as
 *     abandoned.
 * Every event must come from something the visitor did. Session data
 * (setSession) is the place for what the site knows without an interaction.
 * In development and test each call is checked against the event catalogue
 * (observe mode: logs or throws, never changes the call). The check loads
 * the catalogue with a dynamic import behind a NODE_ENV test, so production
 * bundles carry neither the check nor the catalogue.
 */
import type { AdClick } from "@/lib/talent-intake/contract";
import type { BrowserEvent, PropsOf, SessionData, Sink } from "./catalogue";
import type { AdsConversion } from "./config";
import { measurementEnv } from "./config";
import { runs, type PurposeId } from "./purposes";
import { FORM_STEP_EVENT, GA4_NAMES, META_EVENTS, formStep } from "./routes";
import type { AnalyticsParams } from "./types";
import { ga4Event } from "./vendors/ga4";
import { adsConversionEvent } from "./vendors/google-ads";
import { metaTrack } from "./vendors/meta";
import { umamiIdentify, umamiPageView, umamiTrack } from "./vendors/umami";

export { FORM_STEP_EVENT } from "./routes";
export { flushUmami } from "./vendors/umami";
export type { AnalyticsParams } from "./types";

/** Whether a purpose runs in this build (there is no consent gate: purposes.ts). */
const allowed = (id: PurposeId) => runs(id, measurementEnv);

type Loose = Readonly<Record<string, string | number | undefined>>;

/** The props as sent: optional props left unset are dropped, not sent as undefined. */
function clean(props: object): AnalyticsParams {
  const out: AnalyticsParams = {};
  for (const [k, v] of Object.entries(props as Loose)) if (v !== undefined) out[k] = v;
  return out;
}

/** Development and test: check a call against the catalogue (catalogue/index.ts observe). */
function check(name: string, props: AnalyticsParams | undefined, sinks: Sink[]) {
  if (process.env.NODE_ENV !== "production") {
    import("./catalogue").then(({ observe }) => observe(name, props, sinks)).catch((error: unknown) => {
      if (process.env.NODE_ENV === "test") throw error;
    });
  }
}

/** One event for something the visitor did: Umami and GA4, and Meta when mapped. */
export function track<E extends BrowserEvent>(name: E, props: PropsOf<E>) {
  try {
    const params = clean(props);
    check(name, params, ["umami", "ga4", ...(META_EVENTS[name] ? (["meta"] as const) : [])]);
    umamiTrack(name, params);
    const step = formStep(name, params);
    if (step) window.dispatchEvent(new CustomEvent(FORM_STEP_EVENT, { detail: step }));
    if (!allowed("ga4")) return;
    ga4Event(GA4_NAMES[name] ?? name, params);
    // Meta's standard events for the outcomes only, no parameters.
    if (META_EVENTS[name] && allowed("meta-pixel")) metaTrack(META_EVENTS[name]);
  } catch {
    // Analytics must never interrupt the visitor's task.
  }
}

/** A page view in Umami with a sanitised URL (see AnalyticsTracker). */
export function trackPage(url: string) {
  try {
    umamiPageView(url);
  } catch {
    // Analytics must never interrupt the visitor's task.
  }
}

// Session data so far: each call merges into it and sends the whole set, and
// only when something changed. Identify with data only, never an id.
let session: Partial<SessionData> = {};
let sentSession = "";

/**
 * Umami session data (identify, no identifier): language,
 * holdout and the visitor context's latest decision. Not an event, so it
 * never stops a visit counting as a bounce.
 */
export function setSession(data: Partial<SessionData>) {
  try {
    session = { ...session, ...data };
    const key = JSON.stringify(session);
    if (key === sentSession) return;
    sentSession = key;
    umamiIdentify(clean(session));
  } catch {
    // Analytics must never interrupt the visitor's task.
  }
}

/**
 * One Google Ads conversion through the browser's Google tag (secondary in
 * Google Ads: the server's click import is the primary job conversion,
 * server.ts).
 */
export function trackConversion(conversion: AdsConversion) {
  try {
    check("conversion", { send_to: conversion }, ["google-ads"]);
    if (!allowed("ads-measurement")) return;
    adsConversionEvent(conversion);
  } catch {
    // Analytics must never interrupt the visitor's task.
  }
}

/**
 * What an unfinished form held. Umami alone (our own servers), never Google
 * or Meta, as the separate event `form_abandon_draft` so a nightly job can
 * delete its data after 30 days (vayasya-infra apps/umami). Used to fix the
 * forms and to follow up with the person (privacy §2 Unfinished forms). The
 * catalogue's one personal event (its exception).
 */
export function trackDraft(props: PropsOf<"form_abandon_draft">) {
  try {
    if (!allowed("form-drafts")) return;
    const params = clean(props);
    check("form_abandon_draft", params, ["umami"]);
    umamiTrack("form_abandon_draft", params);
  } catch {
    // Analytics must never interrupt the visitor's task.
  }
}

/* ---------- The ad-click report (ads-click-report) ---------- */

/**
 * The Google Ads click a visit came from (gclid, or gbraid/wbraid from iOS),
 * read from the landing URL and kept in this browser tab (sessionStorage)
 * until a job application is sent with it. The server then reports the
 * conversion to Google Ads (server.ts).
 */
const AD_CLICK_KEY = "vayasya-ad-click";
const AD_CLICK_TYPES = ["gclid", "gbraid", "wbraid"] as const;
const AD_CLICK_ID = /^[\w-]{10,300}$/;

/** On every page load: keep the click id if the URL carries one. */
export function rememberAdClick() {
  try {
    const params = new URLSearchParams(window.location.search);
    for (const type of AD_CLICK_TYPES) {
      const id = params.get(type);
      if (id && AD_CLICK_ID.test(id)) {
        sessionStorage.setItem(AD_CLICK_KEY, JSON.stringify({ type, id } satisfies AdClick));
        return;
      }
    }
  } catch {
    // Storage off: the conversion just isn't reported.
  }
}

/** The click to send with an application, if any. */
export function currentAdClick(): AdClick | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(AD_CLICK_KEY) ?? "null") as AdClick | null;
    return saved && AD_CLICK_TYPES.includes(saved.type) && AD_CLICK_ID.test(saved.id) ? saved : null;
  } catch {
    return null;
  }
}
