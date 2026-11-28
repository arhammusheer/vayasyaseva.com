/**
 * Lookups over the event catalogue (./events.ts). Layer 1 (pure).
 *
 * The types already stop an unknown name or property at compile time;
 * sanitise() checks the values at run time in development and test (OBSERVE
 * mode: it returns the issues it finds and never drops or changes a property).
 */
import { EVENTS, type EventId, type EventSpec, type Sink } from "./events";

export { EVENTS, PAGE_VIEW_PROPS, SESSION_PROPS } from "./events";
export type { BrowserEvent, Consumer, DataClass, EventId, EventSpec, PropsOf, ServerEvent, SessionData, Sink } from "./events";

const SPECS: Readonly<Record<string, EventSpec>> = EVENTS;
/** Sinks that are analytics (everything the site sends events to). */
export const ANALYTICS_SINKS: readonly Sink[] = ["umami", "ga4", "meta", "google-ads", "umami-server"];

/** Every event name the catalogue lists. */
export function wireNames(): string[] {
  return Object.keys(SPECS);
}

/** The catalogue entry for a wire name. */
export function resolveEvent(name: string): { id: EventId; spec: EventSpec } | null {
  return Object.hasOwn(SPECS, name) ? { id: name as EventId, spec: SPECS[name] } : null;
}

/**
 * What is wrong with one call, as messages; never changes the call.
 * `sinks` are where the gateway is about to send it.
 */
export function sanitise(name: string, props: Readonly<Record<string, unknown>> | undefined, sinks: readonly Sink[]): string[] {
  const found = resolveEvent(name);
  if (!found) return [`unknown event "${name}" (add it to src/lib/measurement/catalogue/events.ts)`];
  const { spec } = found;
  const issues: string[] = [];
  for (const sink of sinks) if (!spec.sinks.includes(sink)) issues.push(`"${name}" is sent to ${sink}, which the catalogue does not list`);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === undefined) continue;
    const cls = spec.props[key] ?? spec.props["*"];
    if (!cls) issues.push(`"${name}" carries undeclared property "${key}"`);
    else if (cls === "personal" && !spec.exception && sinks.some((s) => ANALYTICS_SINKS.includes(s))) issues.push(`"${name}" sends personal property "${key}" to analytics`);
    if (typeof value !== "string" && typeof value !== "number") issues.push(`"${name}".${key} is a ${typeof value}, not a string or number`);
  }
  return issues;
}

/**
 * Development and test only (the gateway calls it behind a NODE_ENV check,
 * so production bundles drop it): logs in development, throws in test.
 */
export function observe(name: string, props: Readonly<Record<string, unknown>> | undefined, sinks: readonly Sink[]) {
  const issues = sanitise(name, props, sinks);
  if (!issues.length) return;
  const message = `[measurement] ${issues.join("; ")}`;
  if (process.env.NODE_ENV === "test") throw new Error(message);
  console.warn(message);
}
