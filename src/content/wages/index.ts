/**
 * The minimum wage dataset (PLAN §5.5): one JSON file per state, entered by
 * hand from the state's own notification. `checked.by` is set only once a
 * named person at VSPL has signed the figures off against the documents.
 * Every figure traces to a source in the same file, and `verification`
 * records what was read and how. Setu can read these files later.
 *
 * content:check (C8) validates every file against ./schema.ts. Keep this
 * module free of heavy imports: pages, scripts and tests read it.
 */
import type { WageStateSlug } from "@/content/registry/identifiers";
import andhraPradesh from "./andhra-pradesh.json" with { type: "json" };
import central from "./central.json" with { type: "json" };
import delhi from "./delhi.json" with { type: "json" };
import gujarat from "./gujarat.json" with { type: "json" };
import haryana from "./haryana.json" with { type: "json" };
import karnataka from "./karnataka.json" with { type: "json" };
import punjab from "./punjab.json" with { type: "json" };
import telangana from "./telangana.json" with { type: "json" };
import uttarPradesh from "./uttar-pradesh.json" with { type: "json" };
import uttarakhand from "./uttarakhand.json" with { type: "json" };
import westBengal from "./west-bengal.json" with { type: "json" };

export const SKILLS = {
  unskilled: "Unskilled",
  "semi-skilled": "Semi-skilled",
  skilled: "Skilled",
  "highly-skilled": "Highly skilled",
  "clerical-non-matric": "Clerical: below matriculation",
  "clerical-matric": "Clerical: matriculate, not graduate",
  "clerical-graduate": "Clerical: graduate and above",
  "clerical-grade-1": "Clerical grade I",
  "clerical-grade-2": "Clerical grade II",
  // Punjab's staff categories (1 May 2026 notification), alongside its four skill levels.
  "staff-a": "Staff A: postgraduate or professional",
  "staff-b": "Staff B: graduate or supervisor",
  "staff-c": "Staff C: above matric (clerk, storekeeper, timekeeper)",
  "staff-d": "Staff D: Class IV (peon, attendant)",
  // The central sphere's categories, as its orders name them (2017 notifications, VDA orders).
  "semi-skilled-supervisory": "Semi-skilled or unskilled supervisory",
  "skilled-clerical": "Skilled or clerical",
  "all-workers": "All workers",
  "watch-ward-unarmed": "Without arms",
  "watch-ward-armed": "With arms",
  // Gujarat's job classes where its notifications name jobs, not skill levels (brick 2021, tobacco and garments 2020).
  "brick-patlawala-a": "Patlawala-A: moulder who also digs the earth (490 bricks)",
  "brick-patlawala-b": "Patlawala-B: moulder given the earth (490 bricks)",
  "brick-bhartiwala": "Bhartiwala: raw brick carrier (1,100 bricks)",
  "brick-khadkania": "Khadkania: brick arranger (1,000 bricks)",
  "brick-nakashi": "Nakashi: finished brick carrier (1,000 bricks)",
  "brick-staff": "Accountant, supervisors, mukadam, mistry, fireman, clerk, chowkidar, peon and other labour",
  "bidi-maker": "Bidi makers, for 1,000 bidis a day",
  "tobacco-clerical": "Accountants, motor vehicle drivers and clerks",
  "tobacco-machine": "Mill and grinding machine attendants, hand grinders and vehicle cleaners",
  "tobacco-other": "Bidi wrappers, chowkidars, packers, labourers and all others",
  "garments-cat-1-2": "Categories I and II: managers, designers, cutters, tailors grade 1, accountants",
  "garments-cat-3-4": "Categories III and IV: tailors grades 2 and 3, machine operators, clerks, ironers, drivers",
  "garments-cat-5": "Category V: thread cutters, helpers, peons, sweepers, watchmen",
  "garments-process": "Process work to the 8-hour production norm (Categories VI and VII, Schedule II category 2)",
} as const;
export type Skill = keyof typeof SKILLS;

/**
 * Categories that sit at one of the four common skill levels under another
 * name, for views that compare places side by side (the hub's columns). The
 * central orders' "Semi-Skilled/Unskilled Supervisory" is their semi-skilled
 * level and "Skilled/Clerical" their skilled level.
 */
export const SKILL_LEVEL: Partial<Record<Skill, "unskilled" | "semi-skilled" | "skilled" | "highly-skilled">> = {
  "semi-skilled-supervisory": "semi-skilled",
  "skilled-clerical": "skilled",
};
/** Whether a rate's category is this level, by its own key or as SKILL_LEVEL places it. */
export const atLevel = (skill: Skill, level: Skill) => skill === level || SKILL_LEVEL[skill] === level;

export type WageSource = {
  id: string;
  kind: "notification" | "order" | "corrigendum";
  title: string;
  number: string;
  /** ISO date the instrument was issued. */
  date: string;
  authority: string;
  legalBasis?: string;
  url: string;
  /** The department page that lists the document. */
  listing: string;
  language: "en" | "hi" | "kn" | "te" | "gu";
  /** SHA-256 of the file as retrieved, for the daily source monitor. */
  sha256: string;
  /** File size, shown in the link text so data-conscious readers know before they tap. */
  sizeKb?: number;
  retrievedOn: string;
  /**
   * Where the state does not publish the document itself: who did, in a
   * sentence. `url` and `listing` then point at that copy, and the monitor
   * watches the file but not the third party's page.
   */
  via?: string;
  /** Our own compressed copy (cdn.vayasyaseva.com/sources/), linked in place of `url`; the original bytes are kept beside it. */
  copy?: string;
  copyKb?: number;
};

export type WageRate = {
  zone: string;
  skill: Skill;
  /** Per month, or per day where the table's `basis` is "day". */
  basic: number;
  /** Per month, or per day where the table's `basis` is "day". */
  vda: number;
  /** Per month; derived (daily × 26) where the table's `basis` is "day". */
  monthly: number;
  /** Per day; null where the instrument sets no daily rate. */
  daily: number | null;
};

export type WageTable = {
  id: string;
  /** The table behind the page's headline rate (lede, facts strip, hub row). Exactly one per state. */
  headline?: boolean;
  title: string;
  appliesTo: string;
  /** Source ids; the first is the instrument that fixes the rates. */
  sources: string[];
  effectiveFrom: string;
  zones: { id: string; name: string; areas: string }[];
  /** stated: the daily rate is in the instrument; derived: monthly / 26 by the state's rule; none: not set. */
  daily: "stated" | "derived" | "none";
  dailyRule?: string;
  /**
   * "day": the instrument fixes day rates only (the central sphere). `basic`
   * and `vda` are then per day as printed, `daily` is their sum, and
   * `monthly` is derived as daily × 26 under `monthlyRule`, which names its
   * legal basis. Absent: rates are per month, as everywhere else.
   */
  basis?: "day";
  monthlyRule?: string;
  basicLabel: string;
  vdaLabel: string;
  vdaNote?: string;
  /** The instrument prints basic and VDA as one figure (West Bengal): `basic` holds it, `vda` is 0, and the VDA tracker says it is included. */
  vdaIncluded?: true;
  rates: WageRate[];
};

export type WageHistory = {
  table: string;
  effectiveFrom: string;
  effectiveTo: string;
  source: string;
  /** The earlier schedule's own zones, where they differ from the table's (Karnataka's four before 22 May 2026). */
  zones?: { id: string; name: string }[];
  note?: string;
  rates: { zone?: string; skill: Skill; monthly: number; daily?: number }[];
};

/**
 * One notification in the state's full list of scheduled employments. The
 * main tables carry the figures most readers need; this list answers "what
 * about my employment?" for every other one. Rows hold the notification's
 * basic wage as printed; the page adds the schedule's VDA.
 */
export type EmploymentGroup = {
  id: string;
  /** A short name for a long list ("All 74 scheduled employments"); the names then show when the row opens. */
  title?: string;
  /** The notification's number as the state cites it ("286"). */
  number: string;
  date: string;
  /** The employments as the state names them, in plain English. */
  employments: string[];
  /** The notification, where the state publishes it. */
  source?: string;
  /** The rates are a main table on the page (by table id). */
  table?: string;
  /** The state cites the notification but has not published it, so there are no rates to show. */
  unpublished?: boolean;
  /** Areas or kinds of unit with their own rate; one column when absent. */
  columns?: { name: string; areas?: string }[];
  /**
   * values: one figure per column, in rupees: the basic wage where the
   * schedule adds its VDA (or the group is `linkedTo` a price index), else
   * the full rate in `unit`. group: a sub-heading (hotels' unit sizes).
   * perPoint: the VDA per index point, per column, where the notification
   * sets one per category (Andhra Pradesh). unit: a row paid by another
   * unit than the group's ("A day" among monthly rates).
   */
  rows?: { label: string; group?: string; values: number[]; perPoint?: number[]; unit?: string }[];
  /**
   * Andhra Pradesh: the notification links its basic wages to a consumer
   * price index (industrial workers for Part I of the schedule, agricultural
   * workers for Part II). The VDA is (the schedule's current index − base)
   * × the rate per point: the group's `perPoint`, or each row's. `index`
   * and `indexSource`: a notification whose index is declared on another
   * cycle (beedi making, once a year from 1 April).
   */
  linkedTo?: { series: "industrial" | "agricultural"; base: number; perPoint?: number; index?: number; indexSource?: string };
  /** The figures are the full rate as stated, with no schedule VDA added, in this unit ("Per 1,000 bricks"). */
  unit?: string;
  /** An allowance of the employment's own, in place of the schedule's VDA (agriculture). */
  allowance?: { amount: number; label: string; effectiveFrom: string; source: string };
  note?: string;
  /**
   * A court has quashed the notification the rows come from (Karnataka's
   * January 2023 textile notifications, June 2026). The rows stay, marked,
   * for reference: on (the order's date), court (the court and cases),
   * upheld (an appeal that confirmed it), meanwhile (what applies until the
   * state revises), link (a copy of the judgment).
   */
  quashed?: { on: string; court: string; upheld?: string; meanwhile: string; link?: string };
  /**
   * A court quashed a later notification for this work and its order makes
   * this earlier one apply until the state revises it (Karnataka's spinning
   * mills and cloth dyeing: the 30 December 2017 notifications, after KE 2
   * LWA 2023 was quashed on 3 June 2026). replaced: the quashed notification.
   */
  restored?: { on: string; court: string; replaced: string; link?: string };
};

export type EmploymentSchedule = {
  /** The VDA every listed notification adds to its basic wage; absent where the main tables already carry it. */
  vda?: { amount: number; effectiveFrom: string; source: string };
  /**
   * Andhra Pradesh: the price index points the Commissioner of Labour
   * declares each April and October, from which each `linkedTo` group's VDA
   * is worked out.
   */
  cpi?: { industrial: number; agricultural: number; effectiveFrom: string; source: string };
  groups: EmploymentGroup[];
};

const round2 = (v: number) => Math.round(v * 100) / 100;

/** The points above a group's base: its VDA is these times the rate per point. */
export const vdaPoints = (schedule: EmploymentSchedule, group: EmploymentGroup) =>
  group.linkedTo && schedule.cpi ? currentIndex(schedule, group) - group.linkedTo.base : 0;

/** The index a group's VDA is worked out from: its own, else the schedule's for its series. */
export const currentIndex = (schedule: EmploymentSchedule, group: EmploymentGroup) =>
  group.linkedTo?.index ?? (group.linkedTo && schedule.cpi ? schedule.cpi[group.linkedTo.series] : 0);

/** A row's VDA rate per point in one column: its own, else the group's. */
export const perPointRate = (group: EmploymentGroup, row: NonNullable<EmploymentGroup["rows"]>[number], column: number) =>
  row.perPoint?.[column] ?? group.linkedTo?.perPoint ?? 0;

/**
 * One figure of a scheduled employment's table, as the worker is paid it:
 * the basic wage plus the schedule's VDA, or plus the index-linked VDA
 * (points × rate per point, to the paisa), or the figure as stated in its
 * unit.
 */
export function employmentFigure(schedule: EmploymentSchedule, group: EmploymentGroup, row: NonNullable<EmploymentGroup["rows"]>[number], column: number) {
  const value = row.values[column];
  if (group.linkedTo) return round2(value + round2(vdaPoints(schedule, group) * perPointRate(group, row, column)));
  return schedule.vda && !group.unit ? value + schedule.vda.amount : value;
}

export type WageState = {
  state: WageStateSlug;
  name: string;
  /** The name as people search it, used in the page title ("UP"). */
  titleName: string;
  /** The name as it reads inside a sentence, where it differs from `name` ("the central sphere"). */
  phrase?: string;
  /** expected: the next revision date; missed: earlier revision dates the state has not published. */
  nextRevision: { expected: string; missed?: string[]; basis: string };
  /**
   * on: the last check of the state's own sources. by: the person who signed
   * the figures off against the documents; absent until someone has.
   */
  checked: { on: string; by?: { name?: string; role: string } };
  sources: WageSource[];
  tables: WageTable[];
  /** Every scheduled employment, where the state's list has been entered (Uttarakhand). */
  employments?: EmploymentSchedule;
  history: WageHistory[];
  /** What was read, how, and what it said. Not rendered; kept for review. */
  verification: string[];
  /** The monitor's last clean read of the state's listings; attached at render (withListingChecks), never in the JSON. */
  listingCheck?: ListingCheck;
};

/**
 * One state's entry in the monitor's published listing checks
 * (scripts/wage-monitor/checks.mjs, cdn.vayasyaseva.com): `on`, the last
 * day it read every one of the state's wage listings and found no document
 * first seen after the hand check; `datasetCheckedOn`, the dataset's
 * `checked.on` it compared against.
 */
export type ListingCheck = { on: string; datasetCheckedOn: string };

/**
 * Alphabetical by name, so no state's market is listed first (owner
 * direction, 17 Oct 2026). The central sphere is not a state, so it follows
 * the states rather than sorting among them.
 */
export const wageStates = [andhraPradesh, delhi, gujarat, haryana, karnataka, punjab, telangana, uttarPradesh, uttarakhand, westBengal, central] as unknown as readonly WageState[];

/** The central sphere's dataset: the Centre's rates for its own establishments and their contractors, not a state's. */
export const CENTRAL_SPHERE = "central" satisfies WageStateSlug;
export const isCentralSphere = (state: Pick<WageState, "state">) => state.state === CENTRAL_SPHERE;
/** The name inside a sentence: "the central sphere", else the state's name. */
export const inPhrase = (state: Pick<WageState, "name" | "phrase">) => state.phrase ?? state.name;

/**
 * What a jurisdiction's zones are called in a sentence ("by zone"), where
 * "district category" would be wrong: the central sphere's areas A, B and C,
 * Gujarat's Zone I and Zone II (municipal limits, not districts), and the
 * zones Karnataka, Telangana and West Bengal draw by type of local body.
 */
const ZONE_TERMS: Partial<Record<WageStateSlug, string>> = { central: "area", gujarat: "zone", karnataka: "zone", telangana: "zone", "west-bengal": "zone" };
export const zoneTerm = (state: Pick<WageState, "state">) => ZONE_TERMS[state.state] ?? "district category";

/**
 * The rule that makes a month the day rate × 26, for jurisdictions whose
 * instruments fix day rates only (each table's `monthlyRule` says it in full).
 */
export const MONTH_RULES: Partial<Record<WageStateSlug, string>> = {
  central: "the Code on Wages (Central) Rules, 2026, rule 3(2)",
  gujarat: "the Code on Wages (Gujarat) Rules, 2021, rule 3(2)",
};

/** The month a day-basis table divides by: the Code on Wages (Central) Rules, 2026 and the Code on Wages (Gujarat) Rules, 2021, rule 3(2) each. */
export const DAYS_A_MONTH = 26;
/** A table's basic or VDA figure a month: as stored, or × 26 where the table's rates are per day. */
export const perMonth = (table: Pick<WageTable, "basis">, value: number) => (table.basis === "day" ? value * DAYS_A_MONTH : value);

export function getWageState(slug: string): WageState | undefined {
  return wageStates.find((s) => s.state === slug);
}

export function sourceById(state: WageState, id: string): WageSource {
  const source = state.sources.find((s) => s.id === id);
  if (!source) throw new Error(`${state.state}: unknown wage source ${id}`);
  return source;
}

/**
 * One flat record per rate with everything PLAN §5.5 asks of it: zone,
 * skill, monthly and daily, basic and VDA, notification number, date,
 * authority, source URL (and our archived copy), effective date, next
 * expected revision, checked on. The data downloads are built from these
 * (src/lib/wage-download.ts).
 */
export function wageRecords(state: WageState) {
  return state.tables.flatMap((table) => {
    const source = sourceById(state, table.sources[0]);
    return table.rates.map((rate) => ({
      state: state.state,
      table: table.id,
      employment: table.title,
      zone: table.zones.find((z) => z.id === rate.zone)?.name ?? rate.zone,
      skill: rate.skill,
      monthly: rate.monthly,
      daily: rate.daily,
      dailyBasis: table.daily,
      /** "day" where basic and VDA are per day as printed and monthly is derived (the central sphere); absent otherwise. */
      ...(table.basis === "day" && { ratesPer: "day" as const }),
      basic: rate.basic,
      vda: rate.vda,
      notificationNumber: source.number,
      notificationDate: source.date,
      authority: source.authority,
      sourceUrl: source.url,
      archiveUrl: source.copy ?? null,
      effectiveFrom: table.effectiveFrom,
      nextRevisionExpected: state.nextRevision.expected,
      checkedOn: state.checked.on,
    }));
  });
}

/** Daily rate from a monthly one under a "no less than 1/26" rule, rounded up to the paisa. */
export const dailyFromMonthly = (monthly: number) => Math.ceil((monthly * 100) / 26) / 100;

const DAY = 86_400_000;
const addDays = (iso: string, days: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
export const todayIso = (now = new Date()) => now.toISOString().slice(0, 10);

/** How long past the expected revision (or the last check after it) a page stays current. */
export const STALE_AFTER_DAYS = 14;

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * The monitor's listing check, where it counts: made against the figures
 * this build carries (its `datasetCheckedOn` is this dataset's
 * `checked.on`), after the hand check, and not in the future. Anything else
 * (a deploy behind the monitor, a malformed file) leaves the hand check alone.
 */
export function listingCheckOn(state: WageState, today = todayIso()) {
  const check = state.listingCheck;
  if (!check || check.datasetCheckedOn !== state.checked.on || !ISO_DAY.test(check.on)) return null;
  return check.on > state.checked.on && check.on <= today ? check.on : null;
}

/** The last check of the state's sources: by hand (`checked.on`), or the monitor's later clean read of its listings. */
export const lastCheck = (state: WageState, today = todayIso()) => listingCheckOn(state, today) ?? state.checked.on;

/**
 * The monitor's published checks, as read from cdn.vayasyaseva.com, kept to
 * the entries with the expected shape. Unknown states and stray fields are dropped.
 */
export function parseListingChecks(json: unknown): Partial<Record<string, ListingCheck>> {
  const states = (json as { version?: unknown; states?: unknown } | null)?.states;
  if ((json as { version?: unknown })?.version !== 1 || !states || typeof states !== "object") return {};
  const out: Partial<Record<string, ListingCheck>> = {};
  for (const [slug, entry] of Object.entries(states as Record<string, { on?: unknown; datasetCheckedOn?: unknown }>)) {
    if (!wageStates.some((s) => s.state === slug)) continue;
    const { on, datasetCheckedOn } = entry ?? {};
    if (typeof on === "string" && typeof datasetCheckedOn === "string" && ISO_DAY.test(on) && ISO_DAY.test(datasetCheckedOn)) out[slug] = { on, datasetCheckedOn };
  }
  return out;
}

/** The datasets with each state's listing check attached, for the pages to date themselves by. */
export const withListingChecks = (states: readonly WageState[], checks: Partial<Record<string, ListingCheck>>) =>
  states.map((s) => (checks[s.state] ? { ...s, listingCheck: checks[s.state] } : s));

/**
 * The staleness rule (PLAN §5.5): more than 14 days past the expected
 * revision with no newer check recorded. A check made after the expected
 * date counts as newer and keeps the page current for another 14 days.
 * A check is the hand check (`checked.on`) or the daily monitor's clean
 * read of every listing of the state (`listingCheck`, see lastCheck), so
 * a revision the state has not published does not age the page while the
 * monitor keeps reading the listing and finding nothing new.
 */
export function wageStatus(state: WageState, today = todayIso()) {
  const { expected } = state.nextRevision;
  const checkedOn = lastCheck(state, today);
  const staleFrom = addDays(checkedOn > expected ? checkedOn : expected, STALE_AFTER_DAYS + 1);
  return {
    /** The revision date has passed (a newer notification may be due or late). */
    revisionDue: today >= expected,
    /** The page shows the "may have been revised" notice; its title keeps the year (titleDate). */
    stale: today >= staleFrom,
    staleFrom,
    /** The last check, by hand or by the monitor. */
    checkedOn,
  };
}

/** The year the rates were last confirmed in force. */
export const ratesYear = (state: WageState, today = todayIso()) => lastCheck(state, today).slice(0, 4);

/**
 * The date in a state page's title and H1 (owner, 19 November 2026): the
 * month of the last check while that is this month and the page is current
 * ("November 2026"), otherwise the year the rates were last confirmed
 * ("2026"). Never an earlier month, which reads as out of date in search
 * results for the whole of the next month, and never nothing: a stale page
 * keeps its year, because the notice under the H1 already says the rates may
 * have been revised, and a title without the year stops matching the searches
 * that carry it (Delhi, 13 November 2026: position 8-12 to 23-37).
 */
export function titleDate(state: WageState, today = todayIso()) {
  const checkedOn = lastCheck(state, today);
  const thisMonth = !wageStatus(state, today).stale && checkedOn.slice(0, 7) === today.slice(0, 7);
  return { year: ratesYear(state, today), month: thisMonth ? formatMonth(checkedOn) : null };
}

const longDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthYear = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
const parse = (iso: string) => new Date(`${iso}T00:00:00Z`);

export const formatDate = (iso: string) => longDate.format(parse(iso));
export const formatShortDate = (iso: string) => shortDate.format(parse(iso));
export const formatMonth = (iso: string) => monthYear.format(parse(iso));
const shortMonthYear = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });
/** "Oct 2026": for meta descriptions, where every character counts. */
export const formatShortMonth = (iso: string) => shortMonthYear.format(parse(iso));

const rupees = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 0 });
const paise = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
/** ₹13,690 or ₹526.54: whole rupees without decimals, paise with two digits. */
export const formatRupees = (value: number) => `₹${Number.isInteger(value) ? rupees.format(value) : paise.format(value)}`;
const exact = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 3, minimumFractionDigits: 2 });
/** As printed, to three decimals where the instrument gives them (Punjab's ₹486.588 a day); never rounded. */
export const formatRupeesAsPrinted = (value: number) => (Number.isInteger(value) ? formatRupees(value) : `₹${exact.format(value)}`);

/**
 * Who signed the figures off: "<name>, <role>", or "a director of Vayasya
 * Seva" from the role alone. Null until someone has, and then the page says
 * only what is true: the figures were entered from the state's documents.
 */
export const checkedByLine = (state: WageState) => {
  const by = state.checked.by;
  if (!by) return null;
  return by.name ? `${by.name}, ${by.role}` : `a ${by.role.toLowerCase()} of Vayasya Seva`;
};

/** The table marked `headline` (validated: exactly one per state). */
export const headlineTable = (state: WageState) => state.tables.find((t) => t.headline) ?? state.tables[0];

/**
 * The headline unskilled rate: from the headline table only, lowest and
 * highest across its zones (equal where the state has one zone). It is the
 * rate for the employments that table covers, not a state-wide floor.
 */
export function headlineRate(state: WageState) {
  const table = headlineTable(state);
  const rows = table.rates.filter((r) => r.skill === "unskilled").sort((a, b) => a.monthly - b.monthly);
  return { table, low: rows[0], high: rows.at(-1)! };
}

/** "₹13,134", or "₹12,356 to ₹13,690" where the headline table has zones. */
export const headlineRange = (state: WageState) => {
  const { low, high } = headlineRate(state);
  return low.monthly === high.monthly ? formatRupees(low.monthly) : `${formatRupees(low.monthly)} to ${formatRupees(high.monthly)}`;
};

/** "751 KB" or "2.3 MB". */
export const formatSize = (kb: number) => (kb < 1000 ? `${kb} KB` : `${(kb / 1024).toFixed(1)} MB`);

/** Revisions the state has not published, oldest first: the missed ones, plus the expected one once it has passed. */
export function unpublishedRevisions(state: WageState, today = todayIso()) {
  const { expected, missed = [] } = state.nextRevision;
  return [...missed, ...(today >= expected ? [expected] : [])];
}
