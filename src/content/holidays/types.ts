import type { StatutorySource } from "@/content/statutory";
import type { TopicRow } from "@/content/topics/types";

/**
 * Holiday pages (/holidays and /holidays/<state>, 1 Dec 2026): each
 * government's holiday list for the year, where it has been notified, and
 * the law that gives factories and shops their national and festival
 * holidays, which applies every year whether or not the list is out. One
 * file per jurisdiction in ./states, read against the notification and the
 * state's Acts; dates come only from the notification itself.
 */

/**
 * The years each page carries a list for (2 Dec 2026): the year ahead, which
 * the pages lead with, and the year before, kept in full so a page is
 * complete while the new list is awaited and for anyone checking a past date.
 */
export const HOLIDAY_YEARS = [2026, 2027] as const;
export type HolidayYear = (typeof HOLIDAY_YEARS)[number];
/** The year the pages lead with: titles, the hub, the freshness check. */
export const HOLIDAY_YEAR = 2027 satisfies HolidayYear;
/** The year before, shown under the lead year's list. */
export const HOLIDAY_PREVIOUS_YEAR = 2026 satisfies HolidayYear;

/**
 * A secondary reference (owner rule, 1 Dec 2026): a publisher other than the
 * government (a payroll or compliance publisher, a newspaper) whose copy of
 * the list was compared with ours date for date. Never the source of a date:
 * dates come from the notification. For the record and the checks; the page
 * links How we check instead of naming other publishers (22 Dec 2026).
 */
export type HolidaySecondary = {
  /** "StaffNews", "The Hindu". */
  publisher: string;
  url: string;
  /** When the publisher posted or last updated it, ISO; left out where the page carries no date. */
  date?: string;
  /** What it agreed with, one short clause for the source comment: "all 17 dates and the 32 restricted". */
  agrees: string;
};

export type HolidayList = {
  sourceId: string;
  /** "G.O.(Ms.) No. 613, Public (Miscellaneous) Department, 6 October 2026": shown under the table. */
  notified: string;
  holidays: HolidayEntry[];
  /**
   * The number the government itself gives, only where it is not the count of
   * statewide public rows (src/content/holidays/list.ts), and why: completes
   * "24 public holidays in 2027, …".
   */
  count?: { n: number; note: string };
  /** The government's number of restricted holidays, only where it is not the number of restricted rows (one runs over several days, or some are for one group). */
  restrictedCount?: number;
  /** The notification's own remarks (how many restricted holidays may be taken, days left out for falling on a Sunday), each sentence one point under the list. */
  restrictedNote?: string;
  /**
   * Where the list carries the courts' own days (kind "court"): the court's
   * calendar they are read from, and who suggested them, named with a link in
   * the small line under the list (owner, 25 Dec 2026: the one publisher these
   * pages name, since they gave us the idea).
   */
  courts?: { sourceId: string; suggestedBy: { name: string; href: string } };
  /** At least two, each agreeing date for date with `holidays` (content:check C16). */
  secondary: HolidaySecondary[];
};

/**
 * One day in the list. `kind`: a public (gazetted or general) holiday, a
 * restricted or optional one, or a Negotiable Instruments Act holiday that
 * closes banks only, or a day only the courts close (Delhi, 25 Dec 2026),
 * which stays out of every count like a bank's. `to`: the last day, for a
 * court vacation. `only`: the province, district or group it is for,
 * where not the whole state ("Jammu Province"), shown as "Jammu Province
 * only" and left out of the count. `note`: any other small print.
 * `undeclared`: a festival the notification names but does not count, since
 * the day is already off (Kerala's Sundays and second Saturdays).
 */
export type HolidayEntry = { date: string; to?: string; name: string; only?: string; note?: string; undeclared?: true; kind: "public" | "restricted" | "bank" | "court" };

export type HolidayStateDetail = {
  slug: string;
  name: string;
  /**
   * The government's list for each year in HOLIDAY_YEARS, once notified and
   * read from a copy the government hosts (or, by owner decision, a scan of
   * the signed notification, as for Uttar Pradesh 2027). A year left out is
   * not out, or not online.
   */
  lists: Partial<Record<HolidayYear, HolidayList>>;
  /**
   * When the HOLIDAY_YEAR list is not out: when the year before's list came,
   * so a reader knows when to look. `lastNotified`: "17 November 2025".
   */
  expected?: { lastNotified: string; note: string };
  /** The government's own words: general, gazetted or public holidays; restricted or optional ones. */
  terms: { main: "public" | "general" | "gazetted"; extra: "restricted" | "optional" };
  /** What private employers give, one row per kind of establishment: "8 paid holidays per year", then which days and the pay for working one. */
  applies: { who: string; days: string; text: string }[];
  /** The bank holidays answer, only where the notification itself gives them. */
  bank?: string;
  /** The holidays law and its paid days a year, read by the worker's cost figure (src/content/worker-cost-states.ts); 0 where the law gives none. */
  factory: { act: string; total: number };
  /** Before " | Vayasya Seva": at most 55 characters. */
  title: string;
  /** 140 to 160 characters. */
  description: string;
  /** Completes "Updated <date> from …". */
  updatedFrom: string;
  rules: { heading: string; rows: TopicRow[] }[];
  /** On factories, shops and pay; the questions about the list are written by holidayFaqs (list.ts). */
  faqs: { question: string; answer: string }[];
  /** Ids in statutorySources, in the order listed. */
  sourceIds: string[];
  /** New documents this page cites; ids unique across statutory.ts. */
  sources: StatutorySource[];
  /** The hub table's factories cell, in a few words; `list` only where no HOLIDAY_YEAR list is out (else the status is worked out). */
  hub: { list?: string; factory: string };
  checked: string;
};
