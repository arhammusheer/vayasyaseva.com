import type { StatutorySource } from "@/content/statutory";
import type { TopicRow } from "@/content/topics/types";

/**
 * Professional Tax state pages (/professional-tax/<state>, 1 Dec 2026).
 * One file per state in ./states, read against that state's own Act,
 * amending Acts, rules and notifications; every number on the page comes
 * from `slabs` (and `february`), so the ladder, the calculator and the hub
 * table cannot disagree. Karnataka keeps its own page
 * (src/content/topics/professional-tax.ts) and is listed here only in the
 * hub table.
 */

/**
 * How the state frames the tax on salaries:
 * - monthly: a band of the month's salary, deducted every month
 * - annual: a band of the year's salary, the year's tax spread over its months
 * - half-yearly: a band of the half-year's income (April to September,
 *   October to March), collected by the local body (Tamil Nadu, Kerala,
 *   Puducherry)
 */
export type PtFrame = "monthly" | "annual" | "half-yearly";

/**
 * One salary band, in the frame's own unit (a month's salary, a year's or a
 * half-year's). `to` is inclusive; leave it out on the top band. `gender`
 * only where the Schedule sets separate bands (Maharashtra).
 */
export type PtSlab = { from: number; to?: number; tax: number; gender?: "men" | "women" };

/** A month that takes a different amount (Maharashtra's February ₹300 on the top band). */
export type PtSpecialMonth = { month: string; tax: number; whenTax: number };

/**
 * How an annual tax is taken from monthly salaries:
 * - twelfths: the same amount each month, the rounding left over in the
 *   last month (Madhya Pradesh Rule 13: ₹208 × 11 + ₹212)
 * - text: as the note says (single instalment, instalments)
 */
export type PtAnnualSplit = { kind: "twelfths"; lastMonth: string } | { kind: "text"; note: string };

export type PtStateDetail = {
  slug: string;
  name: string;
  frame: PtFrame;
  /** Empty for a flat tax described in the text (Punjab's development tax). */
  slabs: PtSlab[];
  february?: PtSpecialMonth;
  annualSplit?: PtAnnualSplit;
  /** Who sets the actual rate where it varies by place (local bodies), shown under the ladder. */
  localBodyNote?: string;
  /**
   * Local bodies that charge their own rates: `rest` names the places `slabs`
   * applies to. Both the figure and the calculator offer the choice.
   */
  places?: { rest: string; own: { name: string; slabs: PtSlab[] }[] };
  /** Before " | Vayasya Seva": at most 55 characters. */
  title: string;
  /** 140 to 160 characters. */
  description: string;
  heading: string;
  lede: string;
  glance: { label: string; note?: string; value: string; key?: boolean }[];
  /** Completes "Updated <date> from …". */
  updatedFrom: string;
  /** The ladder's heading and one-line intro. */
  figure: { heading: string; intro: string };
  /** Under the calculator's result: who deducts and by when. */
  calculatorNote: string;
  rules: { heading: string; rows: TopicRow[] }[];
  faqs: { question: string; answer: string }[];
  /** Ids in `sources`, in the order they are listed. */
  sourceIds: string[];
  sources: StatutorySource[];
  /** The hub table's two short cells. */
  hub: { amount: string; who: string };
  /** ISO date the page was checked against its documents. */
  checked: string;
};

/** A state that levies no professional tax on salaries, for the hub table. */
export type PtNotLevied = { name: string; note: string; sourceIds: string[] };

/**
 * A state that levies one but has no page yet (the documents did not settle
 * every rule), shown in the hub with what is known.
 */
export type PtHubOnly = { name: string; amount: string; who: string; sourceIds: string[] };
