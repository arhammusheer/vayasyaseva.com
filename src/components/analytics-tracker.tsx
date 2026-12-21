"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FORM_STEP_EVENT, rememberAdClick, track, trackConversion, trackDraft, trackPage } from "@/lib/measurement/gateway";
import { campaignOf, rememberFirstTouch } from "@/lib/measurement/attribution";
import type { Zone } from "@/lib/measurement/catalogue/events";
import { safeAnalyticsPath } from "@/lib/analytics-pages";
import { draftOf, fieldOf, formTiming, formWatch, statusOf } from "@/lib/form-analytics";
import { FALLBACK_LOCALE, splitLocalePath } from "@/lib/i18n";

/**
 * The page view, and the few events that need no code at the call site:
 * phone, email and WhatsApp taps (and a phone number copied), file
 * downloads and outbound links (one click listener), and a started form
 * left unsent. Everything else Umami
 * records itself (the page, referrer, campaign tags, time on page, web
 * vitals; heatmaps and replays), so nothing here fires
 * without the visitor doing something. Every value is a fixed label, a file
 * name, a host name or a count. The one exception is draftOf: with "Allow
 * All", what an unfinished form held goes to Umami only (trackDraft).
 */

/** The page path for analytics, keeping only campaign tags (utm_*) and ?cluster=; a 404 as /_404/<path>. */
function pageViewUrl(pathname: string) {
  const query = new URLSearchParams(campaignOf(window.location.search)).toString();
  // A not-found page marks itself (NotFoundMark): its own path, so broken links show by URL.
  const notFound = document.querySelector("[data-not-found]");
  const path = notFound ? `/_404${/^[a-z0-9/._-]{1,80}$/i.test(pathname) ? pathname : "/other"}` : safeAnalyticsPath(pathname);
  return `${path}${query ? `?${query}` : ""}`;
}

function zoneOf(el: Element): Zone {
  if (el.closest(".language-choices")) return "picker";
  // A jobs hub's hiring lines (CallDesk): a call from a poster or handbill.
  if (el.closest(".call-desk")) return "call_desk";
  if (el.closest("[role=dialog]")) return "mobile_menu";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  return "main";
}

/** A contact tap, a file (on this site or the CDN) or another site; internal links send nothing (the next page view says it). */
function trackLink(link: HTMLAnchorElement) {
  const href = link.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) {
    // A call desk's line says its place in the desk's order (data-line), never the number.
    const line = link.dataset.line;
    const zone = zoneOf(link);
    // A hiring line is a job lead for the Search ads that land on the call desk.
    if (zone === "call_desk") trackConversion("hiringLineTap");
    return track("contact_click", { method: "phone", zone, ...(line ? { line } : {}) });
  }
  if (href.startsWith("mailto:")) return track("contact_click", { method: "email", zone: zoneOf(link) });
  let url: URL;
  try {
    url = new URL(link.href);
  } catch {
    return;
  }
  if (/(^|\.)(wa\.me|whatsapp\.com)$/.test(url.hostname)) return track("contact_click", { method: "whatsapp", zone: zoneOf(link) });
  // A file before the origin check, so files on cdn.vayasyaseva.com count as downloads.
  const file = /\/([^/]+\.(pdf|docx?|xlsx?|pptx?|odt|ods|rtf|csv|zip|png|jpe?g|webp|svg|txt|json|mp3|mp4))$/i.exec(url.pathname)?.[1];
  if (file) return track("file_download", { file: file.slice(0, 80) });
  if (url.origin !== window.location.origin) track("outbound_click", { domain: url.hostname });
}

export function AnalyticsTracker() {
  const pathname = usePathname();

  // Everything below is per page view: counters reset on navigation.
  useEffect(() => {
    trackPage(pageViewUrl(pathname));
    rememberAdClick();
    rememberFirstTouch(safeAnalyticsPath(pathname), window.location.search);

    // Each key once per page view.
    const fired = new Set<string>();
    const once = (key: string) => !fired.has(key) && Boolean(fired.add(key));

    // Forms: which tracked forms were started (their *_start event) and
    // which field was used last, to report one left unsent when the page
    // is left (not when the tab is hidden: people switch apps mid-form and
    // come back). Corrections and pastes: counts only (form-analytics).
    const started = new Set<string>();
    const lastField = new Map<string, string>();
    // Where each form stood after the last thing done in it: on a client
    // navigation the form has left the DOM by the time this view ends.
    const seen = new Map<string, NonNullable<ReturnType<typeof statusOf>>>();
    const note = (form: string) =>
      setTimeout(() => {
        const status = statusOf(form);
        if (status) seen.set(form, status);
      }, 0);

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const form = event.target.closest<HTMLElement>("[data-analytics-form]")?.dataset.analyticsForm;
      if (form) note(form);
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (link) trackLink(link);
    };
    const onFocus = (event: FocusEvent) => {
      const target = fieldOf(event.target);
      if (!target) return;
      lastField.set(target.form, target.field);
      formWatch.focus(target.form);
      note(target.form);
    };
    const onInput = (event: Event) => {
      const target = fieldOf(event.target);
      if (!target) return;
      note(target.form);
      if (event instanceof InputEvent && event.inputType.startsWith("delete")) formWatch.correction(target.form, target.field);
    };
    // A phone number copied from the page: on a laptop the number is read
    // and dialled on the reader's own phone, so a tap never shows (21 Dec 2026).
    const onCopy = () => {
      const node = document.getSelection()?.anchorNode;
      const el = node instanceof Element ? node : node?.parentElement;
      const number = el?.closest<HTMLAnchorElement>('a[href^="tel:"]');
      if (number && once(`copy:${number.getAttribute("href")}`)) track("contact_click", { method: "phone_copy", zone: zoneOf(number) });
    };
    const onPaste = (event: ClipboardEvent) => {
      const target = fieldOf(event.target);
      if (target) formWatch.paste(target.form, target.field);
    };
    const onFormStep = (event: Event) => {
      const { form, at } = (event as CustomEvent<{ form: string; at: "start" | "done" }>).detail;
      if (at === "start") {
        started.add(form);
        formWatch.focus(form);
        note(form);
        return;
      }
      started.delete(form);
      lastField.delete(form);
      formWatch.reset(form);
    };
    const onLeave = () => {
      for (const form of started) {
        if (!once(`abandon:${form}`)) continue;
        const status = statusOf(form) ?? seen.get(form);
        if (!status) continue;
        const last_field = lastField.get(form) ?? "none";
        track("form_abandon", { form, last_field, ...status, form_seconds: formTiming(form).form_seconds });
        const draft = draftOf(form);
        if (draft && Object.keys(draft).length) trackDraft({ ...draft, form, last_field });
      }
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("input", onInput, true);
    document.addEventListener("paste", onPaste, true);
    document.addEventListener("copy", onCopy);
    window.addEventListener(FORM_STEP_EVENT, onFormStep);
    window.addEventListener("pagehide", onLeave);
    return () => {
      onLeave();
      for (const form of new Set([...started, ...lastField.keys()])) formWatch.reset(form);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("paste", onPaste, true);
      document.removeEventListener("copy", onCopy);
      window.removeEventListener(FORM_STEP_EVENT, onFormStep);
      window.removeEventListener("pagehide", onLeave);
    };
  }, [pathname]);

  return null;
}

/** Page language for session data. */
export function pageLocale(pathname: string) {
  return splitLocalePath(pathname).locale ?? FALLBACK_LOCALE;
}
