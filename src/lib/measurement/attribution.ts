/**
 * Campaign tags, read once for the whole site (Layer 1 with two browser
 * helpers): which tags page views keep, and the visit's first touch.
 *
 * First touch: the first page's campaign source and campaign and the page
 * itself (a known path, else /other), kept in this tab (sessionStorage) and
 * sent only with an application or enquiry the visitor sends, as a request
 * header. The server adds it to its count (application_received,
 * enquiry_received), so a server-confirmed conversion says which campaign
 * started the visit. Modelled on nevaehfirstsource.com lib/attribution.ts.
 */
import type { FirstTouch } from "./catalogue/events";

/** Campaign tags kept on page views, and ?cluster= (the market a link names). */
export const CAMPAIGN_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "cluster"] as const;

/** The campaign tags in a query string, each cut to 100 characters. */
export function campaignOf(search: string): Partial<Record<(typeof CAMPAIGN_PARAMS)[number], string>> {
  const params = new URLSearchParams(search);
  const out: Partial<Record<(typeof CAMPAIGN_PARAMS)[number], string>> = {};
  for (const key of CAMPAIGN_PARAMS) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 100);
  }
  return out;
}

const KEY = "vs-first-touch-v1";
/** The request header that carries the first touch with a submission. */
export const FIRST_TOUCH_HEADER = "x-first-touch";

/** On each page view: keep the first one's campaign and path; later ones change nothing. */
export function rememberFirstTouch(landing: string, search: string) {
  try {
    if (window.sessionStorage.getItem(KEY)) return;
    const tags = campaignOf(search);
    const touch = new URLSearchParams({ l: landing });
    if (tags.utm_source) touch.set("s", tags.utm_source);
    if (tags.utm_campaign) touch.set("c", tags.utm_campaign);
    window.sessionStorage.setItem(KEY, touch.toString());
  } catch {
    // Storage blocked: the submission is counted without it.
  }
}

/** The header to send with a submission (URL-encoded, so any tag is safe in a header). */
export function firstTouchHeaders(): Record<string, string> {
  try {
    const value = window.sessionStorage.getItem(KEY);
    return value ? { [FIRST_TOUCH_HEADER]: value } : {};
  } catch {
    return {};
  }
}

const TAG = /^[\w .:+|-]{1,100}$/;
const PATH = /^\/[\w./-]{0,200}$/;

/** The server's reading of the header: known shapes only, anything else left out. */
export function firstTouchOf(value: string | null | undefined): FirstTouch {
  if (!value || value.length > 600) return {};
  const touch = new URLSearchParams(value);
  const source = touch.get("s")?.trim();
  const campaign = touch.get("c")?.trim();
  const landing = touch.get("l");
  return {
    ...(source && TAG.test(source) && { first_utm_source: source }),
    ...(campaign && TAG.test(campaign) && { first_utm_campaign: campaign }),
    ...(landing && PATH.test(landing) && { landing }),
  };
}
