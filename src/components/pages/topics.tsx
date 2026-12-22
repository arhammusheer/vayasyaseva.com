import Link from "@/components/i18n/link";
import { Section } from "@/components/layout/section";
import { Doors } from "@/components/pages/minimum-wages";
import { BonusCalculator, EpfCalculator, EsicCalculator, GratuityCalculator, KarnatakaPtCalculator, type BonusPlace } from "@/components/reference/calculators";
import { BonusCalendar, DatedSteps, EpfSplit, EsicPeriods, GratuityStairs, PtSlabTable } from "@/components/reference/figures";
import { Phrase, RefSection, RefWide, RuleGroups, TopicEnd, TopicHero, wordy } from "@/components/reference/primitives";
import { stateBusinessDoor, wageDoors } from "@/content/pages/minimum-wages";
import { linkable } from "@/content/registry";
import { epfCeilingChange, epfTopic } from "@/content/topics/epf";
import { esicTopic } from "@/content/topics/esic";
import { bonusTopic } from "@/content/topics/bonus";
import { gratuityTopic } from "@/content/topics/gratuity";
import { ctcTopic } from "@/content/topics/ctc";
import { costStates } from "@/content/worker-cost-states";
import { WorkerCostCalculator } from "@/components/reference/worker-cost-calculator";
import { headlineTable, wageStates } from "@/content/wages";
import { wageStatePath } from "@/content/registry/identifiers";
import { karnatakaPtSteps, karnatakaPtTopic, professionalTaxTopic } from "@/content/topics/professional-tax";
import { ptHubOnly, ptNotLevied, ptStates } from "@/content/pt";
import { PT_STATE_SLUGS, ptStatePath } from "@/content/registry/identifiers";
import type { TopicPage } from "@/content/topics/types";
import { JsonLd, faqSchema, topicSchema } from "@/lib/structured-data";
import { statutorySources } from "@/content/statutory";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * The reference topic pages (redesign, 18 Oct 2026). Each composes its own
 * order around one signature figure that explains how its scheme works and
 * a calculator, on the parts in src/components/reference. Owner: the earlier
 * template looked like "a skeleton structure slapped onto random info".
 */

export function topicMetadata(topic: TopicPage) {
  return pageMetadata({ title: topic.title, description: topic.description, alternates: { canonical: localePath(topic.path, "en-IN") }, locale: "en-IN" });
}

function Schema({ topic }: { topic: TopicPage }) {
  return (
    <>
      <JsonLd
        data={topicSchema({
          headline: topic.title,
          description: topic.description,
          url: localePath(topic.path, "en-IN"),
          checked: topic.checked,
          sources: topic.sources.flatMap((id) => statutorySources.filter((s) => s.id === id)),
          calculator: topic.calculator,
        })}
      />
      <JsonLd data={faqSchema(topic.faqs)} />
    </>
  );
}

function Hero({ topic }: { topic: TopicPage }) {
  return <TopicHero path={topic.path} breadcrumb={topic.breadcrumb} heading={topic.heading} lede={topic.lede} glance={topic.glance} checked={topic.checked} updatedFrom={topic.updatedFrom} />;
}

const doors = [wageDoors.business, wageDoors.jobsAll];

/** EPF: where the 25% goes, the ceiling that just changed, a calculator, the rules. */
export function EpfPage() {
  const t = epfTopic;
  return (
    <>
      <Schema topic={t} />
      <Hero topic={t} />
      <RefWide id="split" heading="Where the 25% goes." intro="Two shares of 12% on the same wages, and two small charges the employer pays on top.">
        <EpfSplit />
      </RefWide>
      <RefSection id="calculator" heading="EPF calculator." intro="For one worker, a full month. Above ₹25,000 the contributions stop at the ceiling." subtle>
        <EpfCalculator />
      </RefSection>
      <RefSection id="ceiling" heading="The ceiling rose on 17 September 2026." intro="What EPFO's FAQs ask employers to do now.">
        <div className="ref-change" aria-label="The wage ceiling went from ₹15,000 to ₹25,000 a month">
          <s>₹15,000</s>
          <strong>₹25,000</strong>
          <span>a month, the first change since September 2014</span>
        </div>
        <dl className="ref-rows mt-8">
          {epfCeilingChange.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      </RefSection>
      <RefSection id="rules" heading="EPF rules.">
        <RuleGroups groups={t.rules} />
      </RefSection>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={doors} />
    </>
  );
}

/** ESIC: the contribution period, which decides coverage; a calculator; the rules. */
export function EsicPage() {
  const t = esicTopic;
  return (
    <>
      <Schema topic={t} />
      <Hero topic={t} />
      <RefWide id="periods" heading="Coverage is decided twice a year." intro="ESIC runs in two contribution periods. A worker within ₹21,000 when one begins stays covered to its end, whatever happens to their wages.">
        <EsicPeriods />
      </RefWide>
      <RefSection id="calculator" heading="ESIC calculator." intro="For one worker, a full month." subtle>
        <EsicCalculator />
      </RefSection>
      <RefSection id="rules" heading="ESIC rules.">
        <RuleGroups groups={t.rules} />
      </RefSection>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={doors} />
    </>
  );
}

/** Karnataka PT: the slab, a calculator, what the employer does. */
export function KarnatakaPtPage() {
  const t = karnatakaPtTopic;
  return (
    <>
      <Schema topic={t} />
      <Hero topic={t} />
      <RefWide id="slab" heading="Professional tax slab in Karnataka, 2026-27." intro="As per salary or wages of the month. ₹200 for 11 months plus ₹300 in February, total ₹2,500 per year.">
        <PtSlabTable
          caption="Professional tax slab in Karnataka, 2026-27"
          rows={[
            { band: "Below ₹25,000", month: "Nil", february: "Nil", year: "Nil" },
            { band: "₹25,000 or more", month: "₹200", february: "₹300", year: "₹2,500" },
          ]}
        />
      </RefWide>
      <RefWide id="steps" heading="Professional tax payment, registration and due dates." intro="Registration is one time. The other three due dates come every year. Everything is filed on ptax.karnataka.gov.in, the Commercial Taxes Department portal.">
        <DatedSteps steps={karnatakaPtSteps} keyStep={1} label="Professional Tax in Karnataka, step by step" />
      </RefWide>
      <RefSection id="calculator" heading="Professional tax calculator for Karnataka." intro="For one employee, on the salary of the month." subtle>
        <KarnatakaPtCalculator />
      </RefSection>
      <RefSection id="rules" heading="Professional tax rules in Karnataka.">
        <RuleGroups groups={t.rules} />
      </RefSection>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={[stateBusinessDoor("karnataka", "Karnataka"), wageDoors.jobsAll]} />
    </>
  );
}

/** Every state's row in the hub table: the levying states first (by name), then those that levy none. */
function ptHubRows() {
  const levying = [
    { name: "Karnataka", href: "/professional-tax/karnataka", amount: "₹200 a month, ₹300 in February", who: "Salary of ₹25,000 or more in the month" },
    ...PT_STATE_SLUGS.map((slug) => ({ name: ptStates[slug].name, href: ptStatePath(slug), ...ptStates[slug].hub })),
    ...ptHubOnly.map((r) => ({ name: r.name, href: undefined, amount: r.amount, who: r.who })),
  ].sort((a, b) => a.name.localeCompare(b.name));
  return [...levying.map((r) => ({ ...r, levied: true })), ...ptNotLevied.map((r) => ({ name: r.name, href: undefined, amount: r.note, who: "", levied: false }))];
}

/** Every state: who levies professional tax, how much, on whom. */
export function ProfessionalTaxHubPage() {
  const t = professionalTaxTopic;
  return (
    <>
      <Schema topic={t} />
      <Hero topic={t} />
      <Section id="states" className="pt-10 sm:pt-14 lg:pt-16">
        <div className="wage-table-scroll">
          <table className="wage-table is-index">
            <caption className="sr-only">Professional tax on salaries by state</caption>
            <thead>
              <tr>
                <th scope="col">State</th>
                <th scope="col">Levied</th>
                <th scope="col">On salaries</th>
                <th scope="col" className="col-split">Who pays</th>
              </tr>
            </thead>
            <tbody>
              {ptHubRows().map((s) => (
                <tr key={s.name} className="wage-row">
                  <th scope="row">
                    {s.href && linkable(s.href, "en-IN") ? (
                      <Link href={s.href} className="wage-row-link">
                        <span className="sr-only">Professional tax in </span>
                        {s.name}
                      </Link>
                    ) : (
                      s.name
                    )}
                  </th>
                  <td>
                    <span className={s.levied ? "ref-status" : "ref-status is-none"}>{s.levied ? "Yes" : "No"}</span>
                  </td>
                  <td className={!s.levied || wordy(s.amount) ? "is-text" : undefined}>
                    {s.levied ? (
                      <strong>
                        <Phrase text={s.amount} />
                      </strong>
                    ) : (
                      s.amount
                    )}
                    {s.who && <span className="wage-phone-note">{s.who}</span>}
                  </td>
                  <td className="col-split is-text">{s.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="wage-note">Where it is levied, the employer deducts it from salary and pays it to the state; in Gujarat to the municipal corporation, municipality or district panchayat, and in Tamil Nadu, Kerala and Puducherry to the local body twice a year. Open a state for its bands, due dates and a calculator.</p>
      </Section>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={doors} />
    </>
  );
}

/** Each published wage state's unskilled minimum wage (each UP category on its own), for the bonus calculator. */
function bonusPlaces(): BonusPlace[] {
  return wageStates
    .filter((st) => linkable(wageStatePath(st.state), "en-IN"))
    .flatMap((st) => {
      const table = headlineTable(st);
      return table.zones.map((z) => ({
        label: table.zones.length > 1 ? `${st.name}, ${z.name}` : st.name,
        minimumWage: table.rates.find((r) => r.zone === z.id && r.skill === "unskilled")!.monthly,
      }));
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

/** Statutory bonus: the year it is earned and the eight months to pay it; a calculator on each state's minimum wage. */
export function BonusPage() {
  const t = bonusTopic;
  return (
    <>
      <Schema topic={t} />
      <Hero topic={t} />
      <RefWide id="calendar" heading="Earned over the year, paid by 30 November." intro="Bonus is worked out on the wages of the accounting year, and paid within the eight months that follow it.">
        <BonusCalendar />
      </RefWide>
      <RefSection id="calculator" heading="Bonus calculator." intro="On the state's unskilled minimum wage, for a full year. The ₹21,000 and ₹7,000 are the Central sphere's figures; Gujarat has notified the same ₹21,000 limit for its own establishments, and no other state we cover had notified its own when we checked." subtle>
        <BonusCalculator places={bonusPlaces()} />
      </RefSection>
      <RefSection id="rules" heading="Bonus rules.">
        <RuleGroups groups={t.rules} />
      </RefSection>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={doors} />
    </>
  );
}

/** Gratuity: what each year of service adds, and from when it is due; a calculator on each state's minimum wage. */
export function GratuityPage() {
  const t = gratuityTopic;
  const places = bonusPlaces();
  const shown = places.find((p) => p.label === "Haryana") ?? places[0];
  return (
    <>
      <Schema topic={t} />
      <Hero topic={t} />
      <RefWide id="years" heading="Every year adds 15 days' wages." intro="The amount grows by the same step for each year of service. What changes at five years is who can receive it.">
        <GratuityStairs wage={shown.minimumWage} label={`${shown.label}'s unskilled minimum wage`} />
      </RefWide>
      <RefSection id="calculator" heading="Gratuity calculator." intro="On the wages last drawn, basic and DA. Pick the state for its unskilled minimum wage, or type the worker's own." subtle>
        <GratuityCalculator places={places} initial={Math.max(places.indexOf(shown), 0)} />
      </RefSection>
      <RefSection id="rules" heading="Gratuity rules.">
        <RuleGroups groups={t.rules} />
      </RefSection>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={doors} />
    </>
  );
}

/** What one worker costs: the calculator first (it is the page), then the rules it follows. */
export function CtcPage() {
  const t = ctcTopic;
  return (
    <>
      <Schema topic={t} />
      <Hero topic={t} />
      <Section id="calculator" className="pt-10 sm:pt-12 lg:pt-14">
        <WorkerCostCalculator states={costStates()} />
      </Section>
      <RefSection id="rules" heading="How it is worked out.">
        <RuleGroups groups={t.rules} />
      </RefSection>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={doors} />
    </>
  );
}
