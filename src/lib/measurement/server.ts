/**
 * Measurement from the server: the only entry points for route handlers.
 * Layer 3 (server): wraps src/lib/server-events.ts (Umami server counts)
 * and src/lib/google-ads-conversions.ts (the Data Manager click import),
 * which nothing else may import (eslint.config.mjs).
 */
import { uploadJobApplicationConversion } from "@/lib/google-ads-conversions";
import { postServerEvent, trackServerEvent } from "@/lib/server-events";
import type { AdClick } from "@/lib/talent-intake/contract";
import { FIRST_TOUCH_HEADER, firstTouchOf } from "./attribution";
import type { FirstTouch, PropsOf, ServerEvent } from "./catalogue/events";
import { measurementEnv } from "./config";
import { blockedState, dataManagerConsent, decide, stateOfClaim, type MeasurementClaim } from "./policy";

/** Optional props left unset are dropped, not sent as undefined. */
const clean = (data: object) =>
  Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)) as Record<string, string | number>;

/**
 * One server count in Umami (application_received, enquiry_received,
 * rate_alert): every accepted submission, whatever the visitor chose
 * (server-counts: always; production only). Fixed labels only.
 */
export function reportServerCount<E extends Exclude<ServerEvent, "ai_fetch" | "data_fetch">>(name: E, url: string, data: PropsOf<E>) {
  if (!decide("server-counts", blockedState(Date.now()), measurementEnv)) return;
  trackServerEvent(name, url, clean(data));
}

/** The visit's first campaign and page, from the browser's header on a form submission (attribution.ts). */
export const firstTouchOfRequest = (headers: Headers): FirstTouch => firstTouchOf(headers.get(FIRST_TOUCH_HEADER));

/**
 * One `ai_fetch` count: an AI crawler or assistant fetched a page or a
 * machine-read file (src/lib/ai-fetch.ts); the event URL is that path. For
 * the proxy, which keeps the request alive with NextFetchEvent.waitUntil, so
 * this returns the send.
 */
export function reportAiFetch(path: string, data: PropsOf<"ai_fetch">): Promise<void> {
  if (!decide("server-counts", blockedState(Date.now()), measurementEnv)) return Promise.resolve();
  return postServerEvent("ai_fetch", path, data);
}

/**
 * One `data_fetch` count: a wage data file was fetched (src/lib/data-fetch.ts);
 * the event URL is the file's path. From the proxy, like reportAiFetch.
 */
export function reportDataFetch(path: string, data: PropsOf<"data_fetch">): Promise<void> {
  if (!decide("server-counts", blockedState(Date.now()), measurementEnv)) return Promise.resolve();
  return postServerEvent("data_fetch", path, data);
}

/**
 * The ad click to report for an accepted job application, or null. The
 * browser leaves the click out after "Required Only" (any consent version)
 * and sends its choice as `measurement`; with a claim the server decides
 * ads-click-report from it, the same rule as the browser. Without one (a
 * page built before the claim existed), today's rule: report whenever the
 * click is present.
 */
export function adClickToReport(request: { adClick?: AdClick | null; measurement?: MeasurementClaim | null }): AdClick | null {
  const { adClick, measurement } = request;
  if (!adClick) return null;
  if (measurement && !decide("ads-click-report", stateOfClaim(measurement, Date.now()), measurementEnv)) return null;
  return adClick;
}

/** After the response: tell Google Ads which click led to application `ref` (Data Manager; measurement only). */
export function reportAdClickConversion(click: AdClick, ref: string) {
  uploadJobApplicationConversion(click, ref, dataManagerConsent());
}
