import { ArrowUpRight } from "lucide-react";
import { Doors } from "@/components/pages/minimum-wages";
import { DelhiLwfCalculator, HaryanaLwfCalculator, LwfFixedCalculator } from "@/components/reference/calculators";
import { DelhiHalves, HaryanaCurve, LwfYear } from "@/components/reference/figures";
import { RefSection, RefWide, RuleGroups, TopicEnd, TopicHero } from "@/components/reference/primitives";
import { lwfStates } from "@/content/lwf";
import { stateBusinessDoor, wageDoors } from "@/content/pages/minimum-wages";
import { linkable } from "@/content/registry";
import { LWF_PATH, WAGE_STATE_SLUGS, lwfStatePath, wageStatePath, type LwfStateSlug, type WageStateSlug } from "@/content/registry/identifiers";
import { getWageState, headlineRate } from "@/content/wages";
import { JsonLd, faqSchema, webPageSchema } from "@/lib/structured-data";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * /labour-welfare-fund/<state>: Haryana around its cap curve and a wage
 * calculator, Delhi around its two half-years (18 Oct 2026); every other
 * state on the shared template (1 Dec 2026): its year strip of deposits and
 * a headcount calculator, both read from the state's `scheme`. Then the
 * rules, how to pay, questions and sources.
 */

export function lwfStateMetadata(slug: LwfStateSlug) {
  const d = lwfStates[slug];
  return pageMetadata({ title: d.title, description: d.description, alternates: { canonical: localePath(lwfStatePath(slug), "en-IN") }, locale: "en-IN" });
}

/** Haryana's unskilled minimum wage from the wage dataset, so the figure moves with the wage page. */
const haryanaMinimumWage = () => {
  const s = getWageState("haryana");
  return s ? headlineRate(s).low.monthly : 15220.71;
};

function Figure({ slug }: { slug: LwfStateSlug }) {
  const d = lwfStates[slug];
  if (slug === "haryana") return <HaryanaCurve minimumWage={haryanaMinimumWage()} />;
  if (slug === "delhi") return <DelhiHalves />;
  const s = d.scheme!;
  const top = s.bands[s.bands.length - 1];
  return <LwfYear name={d.name} period={s.period} dueMonths={s.dueMonths} worker={top.worker} employer={top.employer} aboveMinimum={s.employerMinimum ? Math.floor(s.employerMinimum / top.employer) : undefined} />;
}

function Calculator({ slug }: { slug: LwfStateSlug }) {
  const d = lwfStates[slug];
  if (slug === "haryana") return <HaryanaLwfCalculator minimumWage={haryanaMinimumWage()} />;
  if (slug === "delhi") return <DelhiLwfCalculator />;
  const s = d.scheme!;
  return <LwfFixedCalculator scheme={{ period: s.period, dueMonths: s.dueMonths, bands: s.bands, government: s.government, employerMinimum: s.employerMinimum }} dueLabel={s.dueLabel} />;
}

export function LwfStatePage({ slug }: { slug: LwfStateSlug }) {
  const d = lwfStates[slug];
  const path = lwfStatePath(slug);
  const wagePage = (WAGE_STATE_SLUGS as readonly string[]).includes(slug) ? wageStatePath(slug as WageStateSlug) : undefined;
  const links = [{ href: LWF_PATH, label: "Labour Welfare Fund in other states" }, ...(wagePage && linkable(wagePage, "en-IN") ? [{ href: wagePage, label: `Minimum wages in ${d.name}` }] : [])];
  return (
    <>
      <JsonLd data={webPageSchema({ name: d.title, description: d.description, url: localePath(path, "en-IN") })} />
      <JsonLd data={faqSchema(d.faqs)} />
      <TopicHero path={path} breadcrumb={d.name} heading={d.heading} lede={d.lede} glance={d.glance} checked={d.checked ?? "2026-10-18"} updatedFrom={`${d.name}'s Act and its Labour Welfare Board`} />
      <RefWide id="how-it-works" heading={d.figure.heading} intro={d.figure.intro}>
        <Figure slug={slug} />
      </RefWide>
      <RefSection id="calculator" heading={`LWF calculator for ${d.name}.`} intro={d.calculator.intro} subtle>
        <Calculator slug={slug} />
      </RefSection>
      <RefSection id="rules" heading={`Labour Welfare Fund rules in ${d.name}.`}>
        <RuleGroups
          groups={[
            ...d.rules,
            ...(d.pay
              ? [
                  {
                    heading: "How to pay",
                    rows: [
                      {
                        label: "Online",
                        text: (
                          <>
                            {d.pay.text}{" "}
                            <a href={d.pay.link.href} className="wage-inline-link" rel="noopener">
                              {d.pay.link.label} <ArrowUpRight size={16} aria-hidden="true" />
                            </a>
                          </>
                        ),
                      },
                    ],
                  },
                ]
              : []),
          ]}
        />
      </RefSection>
      <TopicEnd faqs={d.faqs} self={path} links={links} sources={d.sources} />
      <Doors doors={[stateBusinessDoor(slug, d.name), wageDoors.jobsAll]} />
    </>
  );
}
