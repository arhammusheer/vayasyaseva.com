/**
 * Each published wage state's numbers for the worker cost calculator and
 * figure, read from the content that already has one home: the headline
 * minimum wage table (src/content/wages), professional tax (src/content/pt,
 * contributions.ts for Karnataka), the welfare fund (src/content/lwf) and
 * the Holidays Act count (src/content/holidays). Built on the server and
 * passed to the client calculator as plain data.
 */
import { linkable } from "@/content/registry";
import { WAGE_STATE_REGIONS, wageStatePath, type WageStateSlug } from "@/content/registry/identifiers";
import { SKILLS, formatDate, headlineTable, inPhrase, isCentralSphere, perMonth, wageStates, type Skill, type WageState } from "@/content/wages";
import { ptStates } from "@/content/pt";
import { lwfStates } from "@/content/lwf";
import { holidayStates } from "@/content/holidays";
import type { PtStateDetail } from "@/content/pt/types";
import type { LwfStateDetail } from "@/content/lwf-states";
import type { LwfLevy, PtLevy, StateRules } from "@/content/worker-cost";

/** Punjab's State Development Tax: ₹200 a month, only for people who pay income tax on their salary. */
const PUNJAB_DEVELOPMENT_TAX = 200;

export type CostRate = { zone: string; skill: Skill; basic: number; vda: number; monthly: number };

export type CostState = {
  slug: WageStateSlug;
  name: string;
  /** ISO 3166-2:IN without "IN-" (TS for Telangana), to match the visitor's state; "IN" for the central sphere. */
  region: string;
  /** "Uttar Pradesh", "the central sphere": for "in …". */
  place: string;
  /** The wage page, for "the full rates". */
  path: string;
  /** `from`: the date the rates apply from, written out ("1 June 2026"). */
  table: { title: string; from: string; basicLabel: string; vdaLabel: string };
  zones: { id: string; name: string }[];
  skills: { id: Skill; label: string }[];
  rates: CostRate[];
  rules: StateRules;
  /** What the professional tax and fund rows say for this state. */
  notes: { pt?: string; lwf?: string; holidays?: string };
};

function ptLevy(state: WageState): { levy?: PtLevy; note?: string } {
  if (state.state === "karnataka") return { levy: { kind: "karnataka" }, note: "₹200 a month from ₹25,000 (₹300 in February)" };
  if (state.state === "punjab") return { levy: { kind: "flat", month: PUNJAB_DEVELOPMENT_TAX }, note: "Development tax, ₹200 a month, only if the worker pays income tax" };
  const pt = (ptStates as Partial<Record<string, PtStateDetail>>)[state.state];
  if (!pt || pt.slabs.length === 0) return {};
  return { levy: { kind: "slabs", rule: { frame: pt.frame, slabs: pt.slabs, february: pt.february, annualSplit: pt.annualSplit } }, note: pt.hub.amount };
}

function lwfLevy(state: WageState): { levy?: LwfLevy; note?: string } {
  if (state.state === "haryana") return { levy: { kind: "haryana" }, note: "0.2% of pay up to ₹35, the employer twice that" };
  if (state.state === "delhi") return { levy: { kind: "delhi" }, note: "₹0.75 and ₹2.25 a half-year" };
  const lwf = (lwfStates as Partial<Record<string, LwfStateDetail>>)[state.state];
  if (!lwf?.scheme) return {};
  const band = lwf.scheme.bands[0];
  const per = { month: "a month", "half-year": "a half-year", year: "a year" }[lwf.scheme.period];
  return { levy: { kind: "fixed", scheme: lwf.scheme }, note: lwf.scheme.bands.length === 1 ? `₹${band.worker} and ₹${band.employer} ${per}` : `By wage band, ${per}` };
}

function costState(state: WageState): CostState {
  const table = headlineTable(state);
  const order = Object.keys(SKILLS);
  const skills = [...new Set(table.rates.map((r) => r.skill))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const pt = ptLevy(state);
  const lwf = lwfLevy(state);
  const holidays = isCentralSphere(state) ? undefined : (holidayStates as Partial<Record<string, { factory: { total: number; act: string } }>>)[state.state]?.factory;
  return {
    slug: state.state,
    name: state.name,
    region: WAGE_STATE_REGIONS[state.state],
    place: inPhrase(state),
    path: wageStatePath(state.state),
    table: { title: table.title, from: formatDate(table.effectiveFrom), basicLabel: table.basicLabel, vdaLabel: table.vdaLabel },
    zones: table.zones.map((z) => ({ id: z.id, name: z.name })),
    skills: skills.map((id) => ({ id, label: SKILLS[id] })),
    // Per month everywhere: a table of day rates (the central sphere) is multiplied out by its own rule.
    rates: table.rates.map((r) => ({ zone: r.zone, skill: r.skill, basic: perMonth(table, r.basic), vda: perMonth(table, r.vda), monthly: r.monthly })),
    rules: { pt: pt.levy, lwf: lwf.levy, holidays: holidays?.total },
    notes: { pt: pt.note, lwf: lwf.note, holidays: holidays ? `${holidays.total} paid days a year by state law` : undefined },
  };
}

/** Every published wage state, by name, the central sphere last. */
export function costStates(): CostState[] {
  return wageStates
    .filter((s) => linkable(wageStatePath(s.state), "en-IN"))
    .map(costState)
    .sort((a, b) => Number(a.slug === "central") - Number(b.slug === "central") || a.name.localeCompare(b.name));
}

export function costStateOf(slug: WageStateSlug): CostState | undefined {
  return costStates().find((s) => s.slug === slug);
}

/** The rate a calculation starts from: the zone and skill given, else the first zone's unskilled rate. */
export function startingRate(state: CostState, zone?: string, skill?: string): CostRate {
  return (
    state.rates.find((r) => r.zone === zone && r.skill === skill) ??
    state.rates.find((r) => r.zone === (zone ?? state.zones[0].id) && r.skill === "unskilled") ??
    state.rates.find((r) => r.skill === "unskilled") ??
    state.rates[0]
  );
}
