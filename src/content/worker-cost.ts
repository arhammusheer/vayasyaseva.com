/**
 * What one worker costs an employer a month and a day, for /ctc-calculator
 * and the "what one worker costs you" figure on each wage state page. Pure
 * and dependency-free apart from the scheme arithmetic in contributions.ts
 * (each scheme's own rounding), so the client calculator and the server
 * figure give the same numbers; tests/worker-cost.spec.mjs checks it.
 *
 * The rules it follows, each cited on /ctc-calculator:
 * - Wages (Code on Wages s.2(y), Code on Social Security s.2(88)): basic,
 *   DA and every other payment except the listed exclusions (HRA,
 *   conveyance, overtime, commission, special expenses of the job and so
 *   on); where the exclusions are more than half of all pay, the part
 *   above half counts as wages. EPF, ESIC, bonus and gratuity are worked
 *   out on these wages.
 * - Leave with wages (OSH Code s.32): one day for every 20 days worked, at
 *   the day's full-time earnings without overtime or bonus. Worked on 26
 *   days a month, that is 1.3 days, or one twentieth of the month's pay.
 * - Paid national and festival holidays: the state's Holidays Act count a
 *   year, at a day's pay.
 * - Gratuity: 15 days' wages a year (monthly wages ÷ 26 × 15), as a
 *   monthly provision.
 * - Professional tax and the welfare fund: averaged over the year, since
 *   states collect them monthly, half-yearly or yearly.
 */
import { BONUS_ELIGIBLE_UP_TO, ESIC_LIMIT, bonus, delhiLwf, epf, esic, haryanaLwf, karnatakaPt, lwfFixed, ptTax, type LwfFixed, type PtRule } from "./contributions";

/** Working days a month, as the wage pages count them (src/content/wages DAYS_A_MONTH). */
export const COST_DAYS_A_MONTH = 26;
/** ESIC: a worker averaging this a day or less pays no share (the employer still pays). */
export const ESIC_WORKER_EXEMPT_UP_TO_A_DAY = 176;

/**
 * How a payment counts:
 * - wages: counts for EPF, ESIC, bonus and gratuity (basic, DA, special
 *   allowance, attendance or night-shift allowance)
 * - excluded: one of the Code's exclusions (HRA, conveyance, washing or
 *   uniform, overtime), counted only past half of pay
 */
export type PayKind = "wages" | "excluded";

export type PayLine = {
  id: string;
  label: string;
  amount: number;
  kind: PayKind;
  /** Overtime: left out of the leave and holiday day rate. */
  overtime?: boolean;
};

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

/** Each charge can be switched off: the calculator's toggles. */
export type CostSwitches = {
  epf: boolean;
  /** In the pension scheme (EPS): moves 8.33% of the employer's 12% to the pension fund; the cost is the same. */
  pension: boolean;
  esic: boolean;
  bonus: boolean;
  /** 8⅓% to 20%. */
  bonusRate: number;
  lwf: boolean;
  pt: boolean;
  gratuity: boolean;
  /** Leave with wages as a cost on top of the days worked. */
  leave: boolean;
  /** Paid national and festival holidays as a cost on top of the days worked. */
  holidays: boolean;
};

/** The defaults: everything the law asks for, gratuity left out (due only after five years). Punjab's tax off (income-tax payers only). */
export function defaultSwitches(rules: StateRules): CostSwitches {
  return { epf: true, pension: true, esic: true, bonus: true, bonusRate: 100 / 12, lwf: Boolean(rules.lwf), pt: Boolean(rules.pt) && rules.pt?.kind !== "flat", gratuity: false, leave: true, holidays: Boolean(rules.holidays) };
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

export function workerCost(pay: PayLine[], minimumWage: number, rules: StateRules, s: CostSwitches) {
  const lines = pay.map((p) => ({ ...p, amount: Math.max(0, Number.isFinite(p.amount) ? p.amount : 0) }));
  const gross = sum(lines.map((p) => p.amount));
  const counted = sum(lines.filter((p) => p.kind === "wages").map((p) => p.amount));
  const excluded = sum(lines.filter((p) => p.kind === "excluded").map((p) => p.amount));
  // The part of the exclusions above half of all pay counts as wages.
  const addedBack = paise(Math.max(0, excluded - gross / 2));
  const wages = paise(counted + addedBack);
  // A day's full-time earnings, for leave and holidays: everything but overtime.
  const dayPay = sum(lines.filter((p) => !p.overtime).map((p) => p.amount)) / COST_DAYS_A_MONTH;

  const pf = epf(wages, s.pension);
  const esi = esic(wages);
  const esicDue = wages > 0 && esi.withinLimit;
  const workerEsicExempt = wages / COST_DAYS_A_MONTH <= ESIC_WORKER_EXEMPT_UP_TO_A_DAY;
  const bon = bonus(wages, minimumWage, s.bonusRate);
  const bonusDue = bon.eligible;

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

  const employer: Charge[] = [
    { id: "epf", amount: pf.employerCost, on: s.epf, due: wages > 0 },
    { id: "esic", amount: esicDue ? esi.employer : 0, on: s.esic, due: esicDue, why: esicDue ? undefined : `Not due on wages above ₹${ESIC_LIMIT.toLocaleString("en-IN")}` },
    { id: "bonus", amount: bonusDue ? paise(bon.atRate / 12) : 0, on: s.bonus, due: bonusDue, why: bonusDue ? undefined : `Not due on wages above ₹${BONUS_ELIGIBLE_UP_TO.toLocaleString("en-IN")}` },
    { id: "gratuity", amount: paise((wages / COST_DAYS_A_MONTH) * 15 / 12), on: s.gratuity, due: wages > 0 },
    { id: "leave", amount: paise(dayPay * (COST_DAYS_A_MONTH / 20)), on: s.leave, due: dayPay > 0 },
    { id: "holidays", amount: paise((dayPay * (rules.holidays ?? 0)) / 12), on: s.holidays, due: Boolean(rules.holidays) && dayPay > 0 },
    { id: "lwf", amount: lwfEmployer, on: s.lwf, due: Boolean(rules.lwf) },
  ];
  const worker: Charge[] = [
    { id: "epf", amount: pf.worker, on: s.epf, due: wages > 0 },
    {
      id: "esic",
      amount: esicDue && !workerEsicExempt ? esi.worker : 0,
      on: s.esic,
      due: esicDue,
      why: !esicDue ? `Not due on wages above ₹${ESIC_LIMIT.toLocaleString("en-IN")}` : workerEsicExempt ? `Nothing from a worker averaging ₹${ESIC_WORKER_EXEMPT_UP_TO_A_DAY} a day or less` : undefined,
    },
    { id: "pt", amount: ptMonth, on: s.pt, due: Boolean(rules.pt) },
    { id: "lwf", amount: lwfWorker, on: s.lwf, due: Boolean(rules.lwf) },
  ];
  const counts = (c: Charge) => c.on && c.due;
  const onTop = sum(employer.filter(counts).map((c) => c.amount));
  const deducted = sum(worker.filter(counts).map((c) => c.amount));
  const month = paise(gross + onTop);
  return {
    gross,
    /** Wages as the Codes count them: what EPF, ESIC, bonus and gratuity are worked on. */
    wages,
    /** Allowances counted as wages because they pass half of pay. */
    addedBack,
    /** The rate the minimum wage is compared with: wages as counted, not the allowances. */
    belowMinimum: minimumWage > 0 && wages < minimumWage,
    epfCapped: pf.capped,
    employer,
    worker,
    onTop,
    month,
    year: paise(month * 12),
    day: paise(month / COST_DAYS_A_MONTH),
    takeHome: paise(gross - deducted),
    deducted,
  };
}

export type WorkerCost = ReturnType<typeof workerCost>;

/** The minimum wage's own two lines, as a new calculation starts. */
export const minimumPay = (basic: number, vda: number, basicLabel = "Basic", vdaLabel = "VDA"): PayLine[] => [
  { id: "basic", label: basicLabel, amount: basic, kind: "wages" },
  { id: "vda", label: vdaLabel, amount: vda, kind: "wages" },
];
