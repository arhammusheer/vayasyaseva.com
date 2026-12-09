import type { SeAction, SeTier, SeWorkingDay } from "./types";

/** The band an establishment of `workers` falls in: the last band that starts at or below it. */
export function seTierFor(tiers: SeTier[], workers: number): SeTier {
  const n = Math.max(0, Math.floor(workers));
  return tiers.find((t) => n >= t.from && (t.to === undefined || n <= t.to)) ?? tiers[tiers.length - 1];
}

export const SE_ACTION_LABEL: Record<SeAction, string> = {
  register: "Register",
  intimate: "File an intimation",
  none: "No registration",
};

/** "1 to 9 workers", "10 or more workers", "Any size". */
export function seBandLabel(t: SeTier, noun = "workers"): string {
  if (t.from <= 0 && t.to === undefined) return "Any size";
  if (t.to === undefined) return `${t.from.toLocaleString("en-IN")} or more ${noun}`;
  if (t.from <= 0) return `Up to ${t.to.toLocaleString("en-IN")} ${noun}`;
  if (t.from === t.to) return `${t.from.toLocaleString("en-IN")} ${noun.replace(/s$/, "")}`;
  return `${t.from.toLocaleString("en-IN")} to ${t.to.toLocaleString("en-IN")} ${noun}`;
}

/** One stretch of the working day, in hours from the start. */
export type SeDaySegment = { kind: "work" | "rest" | "spread"; from: number; hours: number };

/**
 * The longest ordinary day the Act allows, laid out from the start: work in
 * stretches of at most `restAfterHours`, a rest interval between them, and
 * whatever is left of the spread-over at the end.
 */
export function seDaySegments(day: SeWorkingDay): { segments: SeDaySegment[]; span: number } {
  const rest = day.restMinutes / 60;
  const segments: SeDaySegment[] = [];
  let left = day.dailyHours;
  let at = 0;
  while (left > 0) {
    const stretch = Math.min(left, day.restAfterHours);
    segments.push({ kind: "work", from: at, hours: stretch });
    at += stretch;
    left -= stretch;
    if (left > 0) {
      segments.push({ kind: "rest", from: at, hours: rest });
      at += rest;
    }
  }
  const span = Math.max(day.spreadOverHours ?? at, at);
  if (span > at) segments.push({ kind: "spread", from: at, hours: span - at });
  return { segments, span };
}

/** 9 → "9 hours", 0.5 → "30 minutes", 1.5 → "1½ hours". */
export function hoursLabel(h: number): string {
  if (h < 1) return `${Math.round(h * 60)} minutes`;
  const whole = Math.floor(h);
  const frac = h - whole;
  const f = frac === 0.5 ? "½" : frac === 0.25 ? "¼" : frac === 0.75 ? "¾" : frac ? `.${String(Math.round(frac * 100)).replace(/0$/, "")}` : "";
  return `${whole}${f} ${h === 1 ? "hour" : "hours"}`;
}
