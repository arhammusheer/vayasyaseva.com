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
 * dates come from the notification. Shown under the list as "Checked
 * against", so a reader can see the list was cross-checked.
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
  /** How many restricted holidays an employee may take, and from where; one sentence. */
  restrictedNote?: string;
  /** At least two, each agreeing date for date with `holidays` (content:check C16). */
  secondary: HolidaySecondary[];
};

/**
 * One day in the list. `kind`: a public (gazetted or general) holiday, a
 * restricted or optional one, or a Negotiable Instruments Act holiday that
 * closes banks only.
 */
export type HolidayEntry = { date: string; name: string; kind: "public" | "restricted" | "bank" };

/**
 * What a worker who works on a national or festival holiday gets:
 * - double: twice the day's wages
 * - double-or-substitute: twice the wages, or the wages and another day off
 * - double-and-substitute: twice the wages and another day off (Kerala)
 * - none: the law sets no holiday pay rule (the central government's list)
 */
export type HolidayWorkRule = "double" | "double-or-substitute" | "double-and-substitute" | "none";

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
  /**
   * The factory and shop law. `national`: the fixed days every worker gets
   * (Karnataka's 1 May and 1 November among them), listed in `compulsory` as
   * "26 January"; `festival`: the days chosen each year; 0 where none (the
   * central government).
   */
  factory: { act: string; national: number; festival: number; total: number; compulsory: string[]; workRule: HolidayWorkRule };
  /** Before " | Vayasya Seva": at most 55 characters. */
  title: string;
  /** 140 to 160 characters. */
  description: string;
  heading: string;
  lede: string;
  glance: { label: string; note?: string; value: string; key?: boolean }[];
  /** Completes "Updated <date> from …". */
  updatedFrom: string;
  rules: { heading: string; rows: TopicRow[] }[];
  faqs: { question: string; answer: string }[];
  /** Ids in statutorySources, in the order listed. */
  sourceIds: string[];
  /** New documents this page cites; ids unique across statutory.ts. */
  sources: StatutorySource[];
  /** The hub table's cells: the list's status, and the factory rule in a few words. */
  hub: { list: string; factory: string };
  checked: string;
};
