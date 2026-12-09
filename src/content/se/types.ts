import type { StatutorySource } from "@/content/statutory";
import type { TopicRow } from "@/content/topics/types";

/**
 * Shops and Establishments state pages (/shops-and-establishments/<state>,
 * 10 Dec 2026). One file per state in ./states, read against that state's
 * own Act, amending Acts, rules and notifications. The registration tiers
 * drive the hub table and the "what do I need" calculator, and `day` drives
 * the working-day figure, so the page, the calculator and the hub cannot
 * disagree.
 */

/**
 * What an establishment of a given size does when it opens:
 * - register: apply for a registration certificate (the "shop act licence",
 *   "gumasta" or "labour licence")
 * - intimate: file an intimation only (Maharashtra and Gujarat below ten
 *   workers), with no certificate to renew
 * - none: the Act's registration does not apply at this size
 */
export type SeAction = "register" | "intimate" | "none";

/**
 * One band of headcount, as the Act counts it (workers, or employees, as
 * `counts` says on the state). `to` is inclusive; leave it out on the top
 * band. `fee` is the text shown ("₹1,000", "Nil", "₹200 to ₹2,000 by
 * place"); `feeAmount` only where the fee is one number for the band.
 */
export type SeTier = {
  from: number;
  to?: number;
  action: SeAction;
  fee: string;
  feeAmount?: number;
  /** Shown under the calculator's result for this band, one sentence: "The Act's other rules still apply." */
  note?: string;
};

/**
 * The working day the Act allows an adult worker. Hours are numbers so the
 * figure can draw them; `overtime` and `overtimeCap` are short phrases.
 * Leave a number out where the Act sets none (spread-over in some states).
 */
export type SeWorkingDay = {
  /** Most ordinary hours in a day. */
  dailyHours: number;
  /** Most ordinary hours in a week. */
  weeklyHours: number;
  /** No work for more than this many hours before a rest interval. */
  restAfterHours: number;
  /** The rest interval, in minutes. */
  restMinutes: number;
  /** Start to finish of the day, rest included. */
  spreadOverHours?: number;
  /** "Twice the ordinary rate of wages". */
  overtime: string;
  /** "125 hours in a quarter", "50 hours in a quarter". */
  overtimeCap?: string;
  /** "One day a week, with wages", "One and a half days for shops in Delhi". */
  weeklyHoliday: string;
};

export type SeStateDetail = {
  slug: string;
  name: string;
  /** The Act's short title, with its year: "Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017". */
  act: string;
  /** What people call the certificate in this state, if not "registration": "Shop Act licence", "Gumasta", "labour licence". */
  knownAs?: string;
  registration: {
    /** In ascending order of headcount; together they cover 0 upwards. */
    tiers: SeTier[];
    /** Who the headcount includes: "workers, contract workers included". */
    counts: string;
    /** "Within 60 days of starting". */
    within: string;
    /** "Valid for the life of the business; no renewal", "5 years, then renew". */
    validity: string;
    /** Where to apply. */
    portal: { name: string; url: string };
  };
  day: SeWorkingDay;
  /** Before " | Vayasya Seva": at most 55 characters. */
  title: string;
  /** 140 to 160 characters. */
  description: string;
  heading: string;
  lede: string;
  glance: { label: string; note?: string; value: string; key?: boolean }[];
  /** Completes "Updated <date> from …". */
  updatedFrom: string;
  /** The working-day figure's heading and one-line intro. */
  figure: { heading: string; intro: string };
  /** Under the calculator's result: where and how to apply, one or two sentences. */
  calculatorNote: string;
  rules: { heading: string; rows: TopicRow[] }[];
  faqs: { question: string; answer: string }[];
  /** Ids in `sources` (or documents defined elsewhere on the site), in the order they are listed. */
  sourceIds: string[];
  /** Documents first cited here. A document already cited elsewhere is reused by id in `sourceIds`, not redefined. */
  sources: StatutorySource[];
  /** The hub table's three short cells. */
  hub: { register: string; fee: string; validity: string };
  /** ISO date the page was checked against its documents. */
  checked: string;
};

/** A state whose Act is known but has no page yet, for the hub table. */
export type SeHubOnly = { name: string; act: string; note: string; sourceIds: string[] };
