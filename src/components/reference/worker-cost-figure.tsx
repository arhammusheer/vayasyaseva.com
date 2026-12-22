import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { locationPages } from "@/content/locations";
import { stateBusinessDoor } from "@/content/pages/minimum-wages";
import { costStateOf, startingRate } from "@/content/worker-cost-states";
import { defaultSettings, minimumPay, workerCost, type ChargeId } from "@/content/worker-cost";
import type { WageStateSlug } from "@/content/registry/identifiers";

/**
 * "Cost of one worker" on each wage state page, under the rates: the
 * unskilled minimum wage with the dues the law adds, as one bar, ending in
 * the employer's cost, set small and named so it is not read as the minimum
 * wage (22 Dec 2026); then the calculator for the reader's own pay, and our
 * per-manday offer. The numbers are /ctc-calculator's defaults for the state
 * (src/content/worker-cost.ts), so both pages agree.
 */

const NAMES: Partial<Record<ChargeId, string>> = {
  epf: "EPF",
  esic: "ESIC",
  bonus: "Bonus, 8.33%",
  leave: "Leave with wages",
  holidays: "Paid holidays",
  lwf: "Welfare fund",
};

const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Wage pages that ask for the quote beside the cost (owner, 22 Dec 2026: Karnataka first; more once it proves itself). */
const QUOTE_STATES: readonly WageStateSlug[] = ["karnataka"];

/** The quote ask of a state with a buyer page: where we supply, and the form set to that place. */
function quoteFor(slug: WageStateSlug, name: string) {
  if (!QUOTE_STATES.includes(slug)) return null;
  const door = stateBusinessDoor(slug, name);
  const hub = locationPages.get(door.link.href);
  return hub ? { text: door.text, href: `/contact#location=${hub.placeId}` } : null;
}

export function WorkerCostFigure({ slug, place }: { slug: WageStateSlug; place: string }) {
  const state = costStateOf(slug);
  if (!state) return null;
  const rate = startingRate(state);
  const r = workerCost(minimumPay(rate.basic, rate.vda), rate.monthly, state.rules, defaultSettings(state.rules));
  const parts = [
    { key: "pay", name: "Minimum wage", amount: r.gross },
    ...r.employer.filter((c) => c.on && c.due && c.amount >= 1 && NAMES[c.id]).map((c) => ({ key: c.id, name: NAMES[c.id]!, amount: c.amount })),
  ];
  const zone = state.zones.length > 1 ? state.zones.find((z) => z.id === rate.zone)?.name : undefined;
  const quote = quoteFor(slug, state.name);
  const who = `An unskilled worker${zone ? ` in ${zone}` : ""}`;
  return (
    <Section id="worker-cost" className="pt-12 pb-12 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
      <div className="wcost">
        <div>
          <h2 className="wage-h2">Cost of one worker {place}.</h2>
          <p className="wcost-intro">
            {who} on minimum wages of {rupees(r.gross)} per month, plus the statutory dues payable by the employer.
          </p>
        </div>
        <figure className="wcost-fig">
          <div className="wcost-bar" role="img" aria-label={`${parts.map((p) => `${p.name} ${rupees(p.amount)}`).join(", ")}: ${rupees(r.month)} a month`}>
            {parts.map((p) => (
              <span key={p.key} className={`wcost-seg is-${p.key}`} style={{ flexGrow: p.amount }} />
            ))}
          </div>
          <ul className="wcost-legend" aria-hidden="true">
            {parts.map((p) => (
              <li key={p.key}>
                <i className={`is-${p.key}`} />
                <span>{p.name}</span>
                <b>{rupees(p.amount)}</b>
              </li>
            ))}
          </ul>
          <figcaption className="wcost-total">
            <strong>Cost to company (CTC): {rupees(r.month)} per month</strong>
            <span>
              This is the employer&apos;s cost, not the minimum wage. Cost per day is {rupees(r.day)} (÷ 26 days). Gratuity, overtime and allowances are extra.
            </span>
          </figcaption>
        </figure>
        {quote && (
          <div className="wcost-quote">
            <p>
              <strong>Need contract labour in {state.name}?</strong> {quote.text} The manday rate includes these statutory dues.
            </p>
            <Button asChild size="lg">
              <Link href={quote.href}>
                Get quotation <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        )}
        <div className="wcost-links">
          <Link href={`/ctc-calculator?state=${slug}#calculator`} className="wage-inline-link">
            CTC calculator for your own salary and skill category<ArrowRight size={16} aria-hidden="true" />
          </Link>
          {!quote && (
            <p>
              Or take contract labour from us. The manday rate includes these statutory dues.{" "}
              <Link href="/contact" className="wage-inline-link">
                Request manpower<ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}

/** The same cost in three lines, beside the rates (rates-first pages): the figure, what is in it, the calculator and the crew request. */
export function WorkerCostLine({ slug }: { slug: WageStateSlug }) {
  const state = costStateOf(slug);
  if (!state) return null;
  const rate = startingRate(state);
  const r = workerCost(minimumPay(rate.basic, rate.vda), rate.monthly, state.rules, defaultSettings(state.rules));
  return (
    <div className="wcost-line">
      <h2>Cost to company (CTC) of an unskilled worker</h2>
      <p className="wcost-line-figure">
        {rupees(r.month)} <span>per month</span>
      </p>
      <p>
        {rupees(r.gross)} minimum wage, plus employer EPF, ESIC, bonus, leave and paid holidays. {rupees(r.day)} per day (÷&nbsp;26).
      </p>
      <Link href={`/ctc-calculator?state=${slug}#calculator`} className="wage-inline-link">
        CTC calculator<ArrowRight size={16} aria-hidden="true" />
      </Link>
      <p>
        Or let us supply the workers, billed per manday.{" "}
        <Link href="/contact" className="wage-inline-link">
          Request manpower<ArrowRight size={16} aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}
