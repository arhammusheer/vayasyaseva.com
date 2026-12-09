import { ArrowRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { Section } from "@/components/layout/section";
import { costStateOf, startingRate } from "@/content/worker-cost-states";
import { defaultSwitches, minimumPay, workerCost, type ChargeId } from "@/content/worker-cost";
import type { WageStateSlug } from "@/content/registry/identifiers";

/**
 * "What one worker costs you" on each wage state page, under the rates: the
 * unskilled minimum wage with the dues the law adds, as one bar, ending in
 * the cost a day; then the calculator for the reader's own pay, and our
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

export function WorkerCostFigure({ slug, place }: { slug: WageStateSlug; place: string }) {
  const state = costStateOf(slug);
  if (!state) return null;
  const rate = startingRate(state);
  const r = workerCost(minimumPay(rate.basic, rate.vda), rate.monthly, state.rules, defaultSwitches(state.rules));
  const parts = [
    { key: "pay", name: "Minimum wage", amount: r.gross },
    ...r.employer.filter((c) => c.on && c.due && c.amount >= 1 && NAMES[c.id]).map((c) => ({ key: c.id, name: NAMES[c.id]!, amount: c.amount })),
  ];
  const zone = state.zones.length > 1 ? state.zones.find((z) => z.id === rate.zone)?.name : undefined;
  const who = `An unskilled worker${zone ? ` in ${zone}` : ""}`;
  return (
    <Section id="worker-cost" className="border-t border-border pt-12 pb-12 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
      <div className="wcost">
        <div>
          <h2 className="wage-h2">What one worker costs you {place}.</h2>
          <p className="wcost-intro">
            {who} on the minimum wage of {rupees(r.gross)} a month, with what the law adds on top.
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
            <strong>{rupees(r.day)}</strong>
            <span>
              a day, or {rupees(r.month)} a month: the month&apos;s cost ÷ 26 working days. Gratuity, overtime and allowances not included.
            </span>
          </figcaption>
        </figure>
        <div className="wcost-links">
          <Link href={`/ctc-calculator?state=${slug}#calculator`} className="wage-inline-link">
            Work it out with your own pay and skill <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p>
            Or let us supply the workers: we charge a rate per manday, with these dues paid by us.{" "}
            <Link href="/contact" className="wage-inline-link">
              Request manpower <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </div>
    </Section>
  );
}
