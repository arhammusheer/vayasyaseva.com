/**
 * What one unskilled worker costs a manday, for the business pages: the
 * minimum wage of the place with what the law adds (EPF, ESIC, bonus,
 * leave, paid holidays, welfare fund), a month ÷ 26. The same arithmetic
 * and defaults as /ctc-calculator and the wage pages, so every page agrees.
 * Our service charge and GST are never in these figures; the pages say so.
 */
import { costStateOf, startingRate } from "@/content/worker-cost-states";
import { COST_DAYS_A_MONTH, defaultSettings, minimumPay, workerCost, type ChargeId } from "@/content/worker-cost";
import { wageStatePath, type WageStateSlug } from "@/content/registry/identifiers";

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** The employer's charges on one unskilled worker in a zone (the state's first zone if none is given). */
export function unskilledCost(slug: WageStateSlug, zone?: string) {
  const state = costStateOf(slug);
  if (!state) return null;
  if (zone && !state.zones.some((z) => z.id === zone)) throw new Error(`${slug} has no wage zone ${zone}`);
  const rate = startingRate(state, zone, "unskilled");
  const cost = workerCost(minimumPay(rate.basic, rate.vda), rate.monthly, state.rules, defaultSettings(state.rules));
  return { state, cost, due: cost.employer.filter((c) => c.on && c.due && c.amount >= 1) };
}

/** The wage zones behind each market's figure (src/markets/data.ts ids): where its sites are. */
const MARKET_ZONES: Record<string, [WageStateSlug, string][]> = {
  bengaluru: [["karnataka", "zone-3"], ["karnataka", "zone-1"]],
  "delhi-ncr": [["haryana", "haryana"], ["delhi", "delhi"], ["uttar-pradesh", "category-1"]],
  hyderabad: [["telangana", "zone-3"], ["telangana", "zone-1"]],
  jalandhar: [["punjab", "punjab"]],
  uttarakhand: [["uttarakhand", "uttarakhand"]],
  haridwar: [["uttarakhand", "uttarakhand"]],
  dehradun: [["uttarakhand", "uttarakhand"]],
  visakhapatnam: [["andhra-pradesh", "andhra-pradesh"]],
};

/** A day's cost in rupees: "₹659", or "₹697 to 936" where the market has more than one rate. */
export function marketDayCost(market: string): string | undefined {
  const days = (MARKET_ZONES[market] ?? []).flatMap(([slug, zone]) => {
    const u = unskilledCost(slug, zone);
    return u ? [Math.round(u.cost.day)] : [];
  });
  if (days.length === 0) return undefined;
  const [low, high] = [Math.min(...days), Math.max(...days)];
  return low === high ? rupees(low) : `${rupees(low)} to ${rupees(high).slice(1)}`;
}

const LINES: Partial<Record<ChargeId, { name: string; how: string }>> = {
  epf: { name: "EPF", how: "Employer’s 13% of wages" },
  esic: { name: "ESIC", how: "Employer’s 3.25% of wages, for workers up to ₹21,000 a month" },
  bonus: { name: "Bonus", how: "8.33% of wages, paid once a year" },
  leave: { name: "Leave with wages", how: "One day for every 20 days worked" },
  holidays: { name: "National and festival holidays", how: "Paid days off under the state’s law" },
  lwf: { name: "Labour Welfare Fund", how: "Employer’s share, where the state has one" },
};

/** One unskilled worker's month, line by line, as a manday rate is built. */
export function rateBreakup(slug: WageStateSlug, zone?: string) {
  const u = unskilledCost(slug, zone);
  if (!u) return null;
  const { state, cost, due } = u;
  return {
    place: state.name,
    from: state.table.from,
    href: wageStatePath(slug),
    calculator: `/ctc-calculator?state=${slug}#calculator`,
    lines: [
      { name: "Minimum wage", how: "Basic and VDA for the grade", amount: rupees(cost.gross) },
      ...due.map((c) => ({ ...(LINES[c.id] ?? { name: c.id.toUpperCase(), how: "" }), amount: rupees(c.amount) })),
    ],
    month: rupees(cost.month),
    day: rupees(cost.day),
    days: COST_DAYS_A_MONTH,
  };
}
