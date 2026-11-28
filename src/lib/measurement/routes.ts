/**
 * The gateway's route tables (pure), kept apart from the catalogue so that
 * production routing never depends on catalogue lookups; tests check the two
 * agree.
 */

/** Site events that map to Meta's standard events (Meta Pixel, Allow All only, no parameters). */
export const META_EVENTS: Readonly<Record<string, string>> = {
  job_form_submit: "SubmitApplication",
  contact_form_submit: "Lead",
  contact_click: "Contact",
};

/** Site events GA4 receives under another name (its key events). */
export const GA4_NAMES: Readonly<Record<string, string>> = { contact_form_submit: "generate_lead" };

/**
 * Events that start a tracked form (data-analytics-form), so leaving it
 * unsent counts as abandoned. The callback form is not tracked, so its
 * contact_form_start (form_type callback) starts nothing.
 */
export const FORM_STARTS: Readonly<Record<string, string>> = { job_form_start: "quick", contact_form_start: "contact" };

/** Events that complete a tracked form, so it doesn't count as abandoned. */
export const FORM_DONE: Readonly<Record<string, string>> = { job_form_submit: "quick", contact_form_submit: "contact" };

/** The tracked form an event starts or completes, or null (the callback form is not tracked). */
export function formStep(name: string, props?: Readonly<Record<string, unknown>>): { form: string; at: "start" | "done" } | null {
  if (props?.form_type === "callback") return null;
  if (FORM_STARTS[name]) return { form: FORM_STARTS[name], at: "start" };
  if (FORM_DONE[name]) return { form: FORM_DONE[name], at: "done" };
  return null;
}

/** The window event that carries formStep's answer to AnalyticsTracker. */
export const FORM_STEP_EVENT = "vayasya:form-step";
