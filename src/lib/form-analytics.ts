import type { AnalyticsParams } from "@/lib/measurement/types";

/**
 * Reading tracked forms for analytics (src/components/analytics-tracker.tsx
 * and the forms' own events). Forms opt in with data-analytics-form="<name>".
 * statusOf reports field names and flags only; draftOf reads typed values
 * and is sent with "Allow All" only (the gateway's trackDraft).
 */

/** Forms opt in with data-analytics-form="<name>"; fields report by name, never value. */
export function fieldOf(el: EventTarget | null) {
  if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) return null;
  const form = el.closest<HTMLElement>("[data-analytics-form]")?.dataset.analyticsForm;
  if (!form) return null;
  const field = (el.name || el.id || el.type || "field").replace(/[^a-z0-9_-]/gi, "").slice(0, 40);
  return { form, field };
}

const DRAFT_MAX = 500; // Umami stores event data strings up to 500 characters

type FormInput = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/** A tracked form's visible fields with what each holds (files and the honeypot skipped). */
function formFields(form: string) {
  const el = document.querySelector<HTMLElement>(`[data-analytics-form="${form}"]`);
  if (!el) return null;
  const fields: { field: string; value: string; input: FormInput }[] = [];
  for (const input of el.querySelectorAll<FormInput>("input, textarea, select")) {
    if (input instanceof HTMLInputElement && ["file", "password", "hidden"].includes(input.type)) continue;
    if (input.closest("[aria-hidden='true']")) continue;
    const target = fieldOf(input);
    if (!target) continue;
    const value = input instanceof HTMLInputElement && input.type === "checkbox" ? (input.checked ? "yes" : "") : input.value.trim();
    fields.push({ field: target.field, value, input });
  }
  return { el, fields };
}

/**
 * Where an unfinished form stood, for every visitor: which fields had
 * something in them, which were empty, and which checks failed if Send was
 * pressed. Field names and flags only, never what was typed. The form marks
 * files and failed checks in data-* attributes (data-draft-*, data-form-errors).
 */
export function statusOf(form: string) {
  const found = formFields(form);
  if (!found) return null;
  const { el, fields } = found;
  const filled = fields.filter((f) => f.value).map((f) => f.field);
  const empty = fields.filter((f) => !f.value).map((f) => f.field);
  if (el.dataset.draftFiles) filled.push("files");
  return {
    filled: filled.join(",").slice(0, DRAFT_MAX) || "none",
    empty: empty.join(",").slice(0, DRAFT_MAX) || "none",
    errors: el.dataset.formErrors || "none",
    tried_send: el.dataset.formErrors !== undefined ? ("yes" as const) : ("no" as const),
  };
}

/**
 * The typed contents of an unfinished form, by field name ("Allow All" only,
 * see the gateway's trackDraft). Files are never read: the form marks only
 * their count.
 */
export function draftOf(form: string): AnalyticsParams | null {
  const found = formFields(form);
  if (!found) return null;
  const draft: AnalyticsParams = {};
  for (const { field, value } of found.fields) if (value) draft[field] = value.slice(0, DRAFT_MAX);
  for (const [key, value] of Object.entries(found.el.dataset)) {
    if (key.startsWith("draft") && value) draft[key.slice(5).replace(/^./, (c) => c.toLowerCase())] = value;
  }
  return draft;
}


/** "a:12,b:3" for a count per field, capped to fit an Umami property. */
const perField = (counts: Map<string, number>) =>
  [...counts].map(([field, n]) => `${field}:${n}`).join(",").slice(0, DRAFT_MAX) || "none";

type Watch = { start: number; corrections: Map<string, number>; pastes: Map<string, number> };

/**
 * Behaviour inside tracked forms, per form: when its first field was used,
 * and corrections (deletions) and pastes per field. Counts only, never
 * content. AnalyticsTracker feeds it; formTiming reads it for the submit
 * and abandon events.
 */
const watched = new Map<string, Watch>();

function watchOf(form: string) {
  let w = watched.get(form);
  if (!w) watched.set(form, (w = { start: Date.now(), corrections: new Map(), pastes: new Map() }));
  return w;
}
const bump = (counts: Map<string, number>, field: string) => counts.set(field, (counts.get(field) ?? 0) + 1);

export const formWatch = {
  focus: (form: string) => void watchOf(form),
  correction: (form: string, field: string) => bump(watchOf(form).corrections, field),
  paste: (form: string, field: string) => bump(watchOf(form).pastes, field),
  /** A form sent: the next attempt starts afresh. */
  reset: (form: string) => void watched.delete(form),
};

/**
 * Seconds since the form's first field was used (or since `startedAt`, for
 * a form that is not tracked), with its corrections and pastes per field.
 */
export function formTiming(form: string, startedAt?: number) {
  const w = watched.get(form);
  const start = w?.start ?? startedAt ?? Date.now();
  return {
    form_seconds: Math.max(0, Math.round((Date.now() - start) / 1000)),
    corrections: w ? perField(w.corrections) : "none",
    pastes: w ? perField(w.pastes) : "none",
  };
}

/** Why a form's send was refused, from the HTTP status (the contact, callback and rate alert forms). */
export function failureOfStatus(status: number): "rate_limit" | "verification" | "server" {
  return status === 429 ? "rate_limit" : status === 403 ? "verification" : "server";
}
