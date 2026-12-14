/**
 * What one worker costs an employer a month and a day, for /ctc-calculator
 * and the "what one worker costs you" figure on each wage state page. Pure
 * and dependency-free apart from the scheme arithmetic in contributions.ts
 * (each scheme's own rounding), so the client calculator and the server
 * figure give the same numbers; tests/worker-cost.spec.mjs checks it.
 *
 * Pay is a list of components, each worked out its own way (a month, a
 * day, a share of basic or of basic + DA, hours of overtime) and each with
 * its own ticks for EPF, ESIC, bonus, gratuity and leave pay, the way
 * payroll software sets up a pay head (owner, 14 Dec 2026: "wages in and
 * wages out" was not enough). The ticks start where the labour codes put
 * them, by the component's nature; an employer may set them otherwise.
 *
 * The rules it follows, each cited on /ctc-calculator:
 * - Wages (Code on Wages s.2(y), Code on Social Security s.2(88)): basic,
 *   DA and every other payment except the listed exclusions (HRA,
 *   conveyance, overtime, commission, special expenses of the job and so
 *   on); where the exclusions are more than half of all pay, the part
 *   above half counts as wages (the "50% rule"). Worked out for each scheme
 *   on what that scheme leaves out, so a structure set up otherwise is
 *   still held to half of pay. Not switchable: the owner found the switch
 *   confusing, and the codes leave no choice (14 Dec 2026).
 * - Leave with wages (OSH Code s.32): one day for every 20 days worked, at
 *   the day's full-time earnings without overtime or bonus. Worked on 26
 *   days a month, that is 1.3 days, or one twentieth of the month's pay.
 * - Paid national and festival holidays: the state's Holidays Act count a
 *   year, at a day's pay.
 * - Gratuity: 15 days' wages a year (monthly wages ÷ 26 × 15), as a
 *   monthly provision. The 26 is the Code's, whatever days are paid.
 * - Professional tax and the welfare fund: averaged over the year, since
 *   states collect them monthly, half-yearly or yearly.
 */
import { BONUS_ELIGIBLE_UP_TO, EPF_CEILING, ESIC_LIMIT, bonus, delhiLwf, epf, esic, haryanaLwf, karnatakaPt, lwfFixed, ptTax, type LwfFixed, type PtRule } from "./contributions";

/** Working days a month, as the wage pages count them (src/content/wages DAYS_A_MONTH). */
export const COST_DAYS_A_MONTH = 26;
/** ESIC: a worker averaging this a day or less pays no share (the employer still pays). */
export const ESIC_WORKER_EXEMPT_UP_TO_A_DAY = 176;

/** What a pay component can count for. "leave" is the day's pay for leave with wages and paid holidays. */
export const SCHEMES = ["epf", "esic", "bonus", "gratuity", "leave"] as const;
export type Scheme = (typeof SCHEMES)[number];
export type Counts = Record<Scheme, boolean>;

/**
 * What a component is under the labour codes:
 * - wages: basic, DA, special, attendance or night-shift allowance, and any
 *   pay not on the list of exclusions
 * - excluded: one of the exclusions (HRA, conveyance, washing or uniform,
 *   commission); still part of a day's full-time earnings for leave
 * - overtime: an exclusion that is also left out of the day's earnings
 */
export type Nature = "wages" | "excluded" | "overtime";

/** Where the codes put the ticks for a component of this nature. */
export function lawCounts(nature: Nature): Counts {
  const wages = nature === "wages";
  return { epf: wages, esic: wages, bonus: wages, gratuity: wages, leave: nature !== "overtime" };
}

/**
 * How a component's amount is worked out:
 * - month: rupees a month
 * - day: rupees a day, times the days paid in a month
 * - basic, basicDa: a percentage of basic, or of basic + DA
 * - otHours: hours of overtime at twice the ordinary hourly rate (basic + DA ÷ days ÷ 8)
 */
export type Basis = "month" | "day" | "basic" | "basicDa" | "otHours";

export type PayComponent = {
  id: string;
  label: string;
  basis: Basis;
  value: number;
  nature: Nature;
  counts: Counts;
};

/** A cost the employer adds (insurance, uniform, canteen) or a deduction from pay, a month or a year. */
export type ExtraLine = { id: string; label: string; amount: number; per: "month" | "year" };

/** Professional tax as a state levies it on salaries. */
export type PtLevy =
  | { kind: "slabs"; rule: PtRule }
  | { kind: "karnataka" }
  /** Punjab's development tax: a flat amount, only for income-tax payers. */
  | { kind: "flat"; month: number };

/** The welfare fund as a state collects it. */
export type LwfLevy = { kind: "fixed"; scheme: LwfFixed } | { kind: "haryana" } | { kind: "delhi" };

export type StateRules = {
  pt?: PtLevy;
  lwf?: LwfLevy;
  /** Paid national and festival holidays a year under the state's Holidays Act. */
  holidays?: number;
};

/** The calculator's settings: each due's switch and how it is worked out. */
export type CostSettings = {
  /** Days paid in a month: per-day pay, the day's rate for leave and holidays, overtime and the cost a day. */
  days: number;
  epf: boolean;
  /** On PF wages up to the ₹25,000 ceiling, or on all of them (both shares; EPS and EDLI stay on the ceiling). */
  epfOn: "ceiling" | "full";
  /** In the pension scheme (EPS): moves 8.33% of the employer's 12% to the pension fund; the cost is the same. */
  pension: boolean;
  esic: boolean;
  bonus: boolean;
  /** 8⅓% to 20%. */
  bonusRate: number;
  /** The Code's way (on ₹7,000 or the minimum wage, whichever is higher), or on the whole of bonus wages. */
  bonusOn: "code" | "full";
  /** A provision paid once a year, or paid with each month's wages (then part of in-hand). */
  bonusPaid: "year" | "month";
  gratuity: boolean;
  /** Leave with wages as a cost on top of the days worked. */
  leave: boolean;
  /** Days of paid leave a year; unset is the law's one for every 20 days worked. */
  leaveDays?: number;
  /** Paid national and festival holidays as a cost on top of the days worked. */
  holidays: boolean;
  /** Paid holidays a year; unset is the state's own count. */
  holidayDays?: number;
  lwf: boolean;
  pt: boolean;
};

/** The defaults: everything the law asks for, gratuity left out (due only after five years). Punjab's tax off (income-tax payers only). */
export function defaultSettings(rules: StateRules): CostSettings {
  return {
    days: COST_DAYS_A_MONTH,
    epf: true,
    epfOn: "ceiling",
    pension: true,
    esic: true,
    bonus: true,
    bonusRate: 100 / 12,
    bonusOn: "code",
    bonusPaid: "year",
    lwf: Boolean(rules.lwf),
    pt: Boolean(rules.pt) && rules.pt?.kind !== "flat",
    gratuity: false,
    leave: true,
    holidays: Boolean(rules.holidays),
  };
}

export type ChargeId = "epf" | "esic" | "bonus" | "lwf" | "pt" | "gratuity" | "leave" | "holidays";

/**
 * One line of the result. `amount` is a month's share (paise where the rule
 * averages a yearly sum); `on` is the switch; `due` false where the law
 * does not apply at these wages (ESIC above ₹21,000), with `why`.
 */
export type Charge = { id: ChargeId; amount: number; on: boolean; due: boolean; why?: string };

const paise = (x: number) => Math.round(x * 100) / 100;
const sum = (xs: number[]) => paise(xs.reduce((a, b) => a + b, 0));
const clean = (n: number) => Math.max(0, Number.isFinite(n) ? n : 0);
/** Nearest rupee, as the EPF Scheme rounds (contributions.ts). */
const nearest = (x: number) => Math.floor(x + 0.5 + 1e-9);

/** EPF on the whole of PF wages: both 12% shares and admin on all of it, EPS and EDLI on the ceiling. */
function epfOnFull(wages: number, pension: boolean) {
  if (wages <= EPF_CEILING) return epf(wages, pension);
  const ceiling = EPF_CEILING;
  const worker = nearest(wages * 0.12);
  const employerTotal = nearest(wages * 0.12);
  const eps = pension ? nearest(ceiling * 0.0833) : 0;
  const edli = nearest(ceiling * 0.005);
  const admin = nearest(wages * 0.005);
  return { base: wages, capped: false, worker, eps, employerEpf: employerTotal - eps, edli, admin, employerCost: employerTotal + edli + admin, total: worker + employerTotal + edli + admin };
}

/** Each component's amount a month. Basic and DA are the components with the ids "basic" and "vda". */
export function payAmounts(pay: PayComponent[], days: number) {
  const d = days > 0 ? days : COST_DAYS_A_MONTH;
  const own = (c: PayComponent) => (c.basis === "day" ? clean(c.value) * d : clean(c.value));
  const basic = paise(sum(pay.filter((c) => c.id === "basic").map(own)));
  const da = paise(sum(pay.filter((c) => c.id === "vda").map(own)));
  const of = (c: PayComponent): number => {
    const v = clean(c.value);
    switch (c.basis) {
      case "month":
        return v;
      case "day":
        return v * d;
      case "basic":
        return c.id === "basic" ? 0 : (v / 100) * basic;
      case "basicDa":
        return c.id === "basic" || c.id === "vda" ? 0 : (v / 100) * (basic + da);
      case "otHours":
        return ((basic + da) / d / 8) * 2 * v;
    }
  };
  return { basic, da, amounts: pay.map((c) => ({ ...c, amount: paise(of(c)) })) };
}

export function workerCost(pay: PayComponent[], minimumWage: number, rules: StateRules, s: CostSettings, extra: { costs?: ExtraLine[]; deductions?: ExtraLine[] } = {}) {
  const days = s.days > 0 ? s.days : COST_DAYS_A_MONTH;
  const { amounts: lines, basic, da } = payAmounts(pay, days);
  const gross = sum(lines.map((p) => p.amount));

  // Each scheme's wages: what it counts, plus what it leaves out above half of pay.
  const base = (scheme: Scheme) => {
    const counted = sum(lines.filter((p) => p.counts[scheme]).map((p) => p.amount));
    const addedBack = scheme !== "leave" ? paise(Math.max(0, gross - counted - gross / 2)) : 0;
    return { counted, addedBack, wages: paise(counted + addedBack) };
  };
  const bases = Object.fromEntries(SCHEMES.map((k) => [k, base(k)])) as Record<Scheme, ReturnType<typeof base>>;

  // Wages as the codes count them, whatever the ticks say: what the minimum wage is compared with.
  const lawWages = sum(lines.filter((p) => p.nature === "wages").map((p) => p.amount));
  const lawAddedBack = paise(Math.max(0, gross - lawWages - gross / 2));
  const wages = paise(lawWages + lawAddedBack);

  // A day's full-time earnings, for leave and holidays: what counts for leave pay.
  const dayPay = bases.leave.wages / days;

  const pfWages = bases.epf.wages;
  const pf = s.epfOn === "full" ? epfOnFull(pfWages, s.pension) : epf(pfWages, s.pension);
  const esiWages = bases.esic.wages;
  const esi = esic(esiWages);
  const esicDue = esiWages > 0 && esi.withinLimit;
  const workerEsicExempt = esiWages / days <= ESIC_WORKER_EXEMPT_UP_TO_A_DAY;
  const bonusWages = bases.bonus.wages;
  const bon = bonus(bonusWages, minimumWage, s.bonusRate);
  const bonusDue = bon.eligible;
  const bonusMonth = !bonusDue ? 0 : s.bonusOn === "full" ? paise((bonusWages * bon.rate) / 100) : paise(bon.atRate / 12);
  const leaveDays = s.leaveDays ?? (days * 12) / 20;
  const holidayDays = s.holidayDays ?? rules.holidays ?? 0;

  let lwfEmployer = 0;
  let lwfWorker = 0;
  if (rules.lwf?.kind === "fixed") {
    const r = lwfFixed(rules.lwf.scheme, 1, gross);
    lwfEmployer = paise(r.yearEmployer / 12);
    lwfWorker = paise((r.band.worker * r.periods) / 12);
  } else if (rules.lwf?.kind === "haryana") {
    const r = haryanaLwf(gross);
    lwfEmployer = r.employer;
    lwfWorker = r.worker;
  } else if (rules.lwf?.kind === "delhi") {
    // Per worker per half-year.
    const r = delhiLwf(1);
    lwfEmployer = paise(r.employer / 6);
    lwfWorker = paise(r.workers / 6);
  }

  let ptMonth = 0;
  if (rules.pt?.kind === "slabs") ptMonth = paise(ptTax(rules.pt.rule, gross).year / 12);
  else if (rules.pt?.kind === "karnataka") ptMonth = paise(karnatakaPt(gross).year / 12);
  else if (rules.pt?.kind === "flat") ptMonth = rules.pt.month;

  const limit = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  const employer: Charge[] = [
    { id: "epf", amount: pf.employerCost, on: s.epf, due: pfWages > 0 },
    { id: "esic", amount: esicDue ? esi.employer : 0, on: s.esic, due: esicDue, why: esicDue ? undefined : esiWages > 0 ? `Not due on ESIC wages above ${limit(ESIC_LIMIT)}` : "Nothing counts for ESIC" },
    { id: "bonus", amount: bonusMonth, on: s.bonus, due: bonusDue, why: bonusDue ? undefined : bonusWages > 0 ? `Not due on bonus wages above ${limit(BONUS_ELIGIBLE_UP_TO)}` : "Nothing counts for bonus" },
    { id: "gratuity", amount: paise(((bases.gratuity.wages / COST_DAYS_A_MONTH) * 15) / 12), on: s.gratuity, due: bases.gratuity.wages > 0 },
    // Days set to 0 by hand cost nothing but keep the row and its options (owner, 14 Dec 2026: clearing the field hid both).
    { id: "leave", amount: paise((dayPay * leaveDays) / 12), on: s.leave, due: dayPay > 0 },
    { id: "holidays", amount: paise((dayPay * holidayDays) / 12), on: s.holidays, due: dayPay > 0 && (Boolean(rules.holidays) || s.holidayDays !== undefined) },
    { id: "lwf", amount: lwfEmployer, on: s.lwf, due: Boolean(rules.lwf) },
  ];
  const worker: Charge[] = [
    { id: "epf", amount: pf.worker, on: s.epf, due: pfWages > 0 },
    {
      id: "esic",
      amount: esicDue && !workerEsicExempt ? esi.worker : 0,
      on: s.esic,
      due: esicDue,
      why: !esicDue ? `Not due on ESIC wages above ${limit(ESIC_LIMIT)}` : workerEsicExempt ? `Nothing from a worker averaging ₹${ESIC_WORKER_EXEMPT_UP_TO_A_DAY} a day or less` : undefined,
    },
    { id: "pt", amount: ptMonth, on: s.pt, due: Boolean(rules.pt) },
    { id: "lwf", amount: lwfWorker, on: s.lwf, due: Boolean(rules.lwf) },
  ];
  const monthly = (l: ExtraLine) => ({ ...l, month: paise(l.per === "year" ? clean(l.amount) / 12 : clean(l.amount)) });
  const costs = (extra.costs ?? []).map(monthly);
  const deductions = (extra.deductions ?? []).map(monthly);

  const counts = (c: Charge) => c.on && c.due;
  const onTop = sum([...employer.filter(counts).map((c) => c.amount), ...costs.map((c) => c.month)]);
  const deducted = sum([...worker.filter(counts).map((c) => c.amount), ...deductions.map((c) => c.month)]);
  const bonusWithPay = s.bonus && bonusDue && s.bonusPaid === "month" ? bonusMonth : 0;
  const month = paise(gross + onTop);
  return {
    /** Each component with its amount a month. */
    lines,
    basic,
    da,
    gross,
    /** Each scheme's wages: what it counts, plus any part of the rest above half of pay. */
    bases,
    /** Wages as the codes count them (by each component's nature): what the minimum wage is compared with. */
    wages,
    /** Allowances counted as wages because they pass half of pay, as the codes count them. */
    addedBack: lawAddedBack,
    belowMinimum: minimumWage > 0 && wages < minimumWage,
    epfCapped: pf.capped,
    /** The day's pay for leave and holidays. */
    dayPay: paise(dayPay),
    leaveDays,
    holidayDays,
    days,
    employer,
    worker,
    costs,
    deductions,
    onTop,
    month,
    year: paise(month * 12),
    day: paise(month / days),
    /** Pay less the worker's dues and deductions, with a bonus paid monthly. */
    inHand: paise(gross - deducted + bonusWithPay),
    bonusWithPay,
    deducted,
  };
}

export type WorkerCost = ReturnType<typeof workerCost>;

/** Basic and DA, a month: the minimum wage's own two lines, as a new calculation starts. */
export const minimumPay = (basic: number, vda: number, basicLabel = "Basic", vdaLabel = "VDA"): PayComponent[] => [
  { id: "basic", label: basicLabel, basis: "month", value: basic, nature: "wages", counts: lawCounts("wages") },
  { id: "vda", label: vdaLabel, basis: "month", value: vda, nature: "wages", counts: lawCounts("wages") },
];
