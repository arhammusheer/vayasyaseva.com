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

/** The year the lists are for. */
export const HOLIDAY_YEAR = 2027;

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
  /** The government's list for HOLIDAY_YEAR, only once notified. */
  list?: {
    sourceId: string;
    /** "G.O.(Ms.) No. 613, Public (Miscellaneous) Department, 6 October 2026": shown under the table. */
    notified: string;
    holidays: HolidayEntry[];
    /** How many restricted holidays an employee may take, and from where; one sentence. */
    restrictedNote?: string;
  };
  /** When the list is not out: the previous year's list and when it came, so a reader knows when to look. */
  expected?: { lastYear: number; lastNotified: string; note: string };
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
