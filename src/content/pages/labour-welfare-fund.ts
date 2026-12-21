/**
 * Copy for /labour-welfare-fund: each state's Labour Welfare Fund, read from
 * the employer dues in src/content/statutory.ts (the same rows the wage
 * state pages show), so the two never disagree and every figure keeps its
 * cited source. Nothing about a state's fund is typed here.
 *
 * Reference voice: short sentences, read by employers and workers alike,
 * no agency words, nothing that implies we supply crews in a
 * state outside our markets.
 */
import { lwfNoFund, lwfStates } from "@/content/lwf";
import type { WageStateSlug } from "@/content/registry/identifiers";
import { STATUTORY_CHECKED, employerDues, statutorySources, type Deadline, type DueRow } from "@/content/statutory";
import { formatShortMonth, getWageState } from "@/content/wages";

const LWF = "Labour Welfare Fund";

export type StateFund = {
  /** A wage state's slug, or (1 Dec 2026) a state with only a Labour Welfare Fund page. */
  slug: string;
  name: string;
  row: DueRow;
  /** The due date from the state's strip; undefined if the strip has none. */
  due: Deadline | undefined;
  /** No regular contribution (the U.P. Act, also in force in Uttarakhand). */
  noContribution: boolean;
  sources: typeof statutorySources;
};

/** Every state with a Labour Welfare Fund row, alphabetical (no state first, 17 Oct 2026). */
export function stateFunds(): StateFund[] {
  return (Object.keys(employerDues) as WageStateSlug[])
    .map((slug): StateFund | null => {
      const dues = employerDues[slug]!;
      const row = dues.rows.find((r) => r.name === LWF);
      if (!row) return null;
      const due = dues.deadlines.find((d) => d.what.startsWith(LWF));
      const ids = new Set([...row.sources, ...(due?.sources ?? [])]);
      return {
        slug,
        name: getWageState(slug)?.name ?? slug,
        row,
        due,
        noContribution: row.worker === "Nothing",
        sources: statutorySources.filter((s) => ids.has(s.id)),
      };
    })
    .filter((f): f is StateFund => f !== null)
    .concat(pageOnlyFunds())
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * States with no wage page, so no employer dues row (1 Dec 2026): their
 * row comes from the state's own Labour Welfare Fund page (`hub`), with the
 * same shape, so the table and the sections treat every state alike.
 */
function pageOnlyFunds(): StateFund[] {
  return Object.values(lwfStates)
    .filter((d) => d.hub && !(d.slug in employerDues))
    .map((d) => {
      const ids = new Set(d.sources);
      return {
        slug: d.slug,
        name: d.name,
        row: { name: LWF, topic: "lwf" as const, applies: d.hub!.covers, worker: d.hub!.worker, employer: d.hub!.employer, sources: d.sources },
        due: { when: d.hub!.due, detail: "", what: LWF, sources: d.sources },
        noContribution: false,
        sources: statutorySources.filter((x) => ids.has(x.id)),
      };
    });
}

/** "Rajasthan, Bihar … and Puducherry": the states with no fund, for the hub's note. */
export const lwfNoFundList = () => list(lwfNoFund);

const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : (names[0] ?? ""));

/** "Updated Oct 2026": the date the dues were checked against the documents. */
export const lwfStamp = () => {
  // The latest check: the dues rows (STATUTORY_CHECKED) or a state page's own (1 Dec 2026).
  const latest = [STATUTORY_CHECKED, ...Object.values(lwfStates).map((d) => d.checked ?? "")].sort().at(-1)!;
  return `Updated ${formatShortMonth(latest)}`;
};

export const lwfCopy = {
  /** Before " | Vayasya Seva": at most 55 characters. */
  title: "Labour Welfare Fund (LWF) 2026: Contribution by State",
  description: (names: string[]) => {
    // Every state with a fund (1 Dec 2026): too many to name in 160 characters.
    if (names.length > 10) return `Labour Welfare Fund in all ${names.length} states that have one: the worker's and employer's share, who it covers and when it is due. ${lwfStamp()}.`;
    const states = list(names.map((n) => ({ "Andhra Pradesh": "AP", "Uttar Pradesh": "UP" } as Record<string, string>)[n] ?? n));
    // Nine states (Gujarat, 29 Nov 2026) run past 160 characters with the longer frame.
    return names.length > 8 ? `LWF in ${states}: worker and employer shares, coverage and due dates. ${lwfStamp()}.` : `LWF in ${states}: worker and employer shares, who it covers and the due date. ${lwfStamp()}.`;
  },
  breadcrumb: "Labour Welfare Fund",
  heading: "Labour Welfare Fund contributions by state.",
  /** The answer first: how many take one, the two funds with no regular contribution, and the states with none (22 Dec 2026). */
  lede: (names: string[], noContribution: string[]) =>
    `${names.length - noContribution.length} states and union territories collect LWF contribution, each with its own rate, due date and applicability.${
      noContribution.length ? ` ${list(noContribution)} have a fund but no regular contribution. The states listed below the table have no fund.` : ""
    }`,
  table: {
    caption: "Labour Welfare Fund by state: who it covers, the worker's and the employer's share, and when it is due",
    state: "State",
    covers: "Who it covers",
    worker: "Worker",
    employer: "Employer",
    due: "When it is due",
  },
  state: {
    heading: (name: string) => `Labour Welfare Fund in ${name}`,
    covers: "Who it covers",
    worker: "Worker pays",
    employer: "Employer pays",
    due: "When",
    sources: "From",
    wages: (name: string) => `Minimum wages in ${name}`,
    full: (name: string) => `Labour Welfare Fund in ${name}: examples, payment and penalties`,
  },
  faqs: (funds: StateFund[]) => {
    const none = funds.filter((f) => f.noContribution).map((f) => f.name);
    return [
      {
        question: "Is the Labour Welfare Fund the same as EPF or ESIC?",
        answer:
          "No. EPF and ESIC are national schemes with the same rates in every state. The Labour Welfare Fund is a state fund under the state's own Act, run by the state's Labour Welfare Board, and each state sets its own amounts and dates.",
      },
      ...(none.length
        ? [
            {
              question: `Do employers in ${list(none)} pay a Labour Welfare Fund contribution?`,
              answer: `No regular contribution. Under the U.P. Labour Welfare Fund Act, 1965, which also applies in Uttarakhand, units with 50 or more persons pay in the fines deducted from workers' wages and any wages still unpaid two years after they fell due, every quarter.`,
            },
          ]
        : []),
    ];
  },
  links: { compliance: "Compliance help", wages: "Minimum wages by state" },
};
