import { Doors } from "@/components/pages/minimum-wages";
import { PtCalculator } from "@/components/reference/calculators";
import { PtLadder } from "@/components/reference/figures";
import { RefSection, RefWide, RuleGroups, TopicEnd, TopicHero } from "@/components/reference/primitives";
import { stateBusinessDoor, wageDoors } from "@/content/pages/minimum-wages";
import { ptStates } from "@/content/pt";
import { linkable } from "@/content/registry";
import { PT_PATH, WAGE_STATE_SLUGS, ptStatePath, wageStatePath, type PtStateSlug, type WageStateSlug } from "@/content/registry/identifiers";
import { statutorySources } from "@/content/statutory";
import { JsonLd, faqSchema, topicSchema } from "@/lib/structured-data";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * /professional-tax/<state> (1 Dec 2026): the state's bands as a ladder,
 * a calculator on the same bands, then what the employer does, late
 * payment, questions and the documents. Everything numeric comes from the
 * state's file in src/content/pt/states.
 */

export function ptStateMetadata(slug: PtStateSlug) {
  const d = ptStates[slug];
  return pageMetadata({ title: d.title, description: d.description, alternates: { canonical: localePath(ptStatePath(slug), "en-IN") }, locale: "en-IN" });
}

/** Three amounts to try: just under the first taxed band, inside it, and a typical higher salary. */
function presets(slug: PtStateSlug): number[] {
  const d = ptStates[slug];
  const per = d.frame === "annual" ? 12 : d.frame === "half-yearly" ? 6 : 1;
  const taxed = d.slabs.filter((s) => s.tax > 0 && (!s.gender || s.gender === "men"));
  const first = taxed[0];
  if (!first) return [15000, 25000, 40000];
  const monthly = Math.ceil(first.from / per / 1000) * 1000;
  // Half-yearly states tax from about ₹2,000 a month: no salary sits below
  // that, so try three ordinary salaries instead (audit, 10 Dec 2026).
  if (monthly < 8000) return [15000, 25000, 40000];
  const below = Math.floor((first.from - 1) / per / 1000) * 1000;
  const higher = Math.max(monthly * 2, 40000);
  return [...new Set([below, monthly, higher])].sort((a, b) => a - b);
}

export function PtStatePage({ slug }: { slug: PtStateSlug }) {
  const d = ptStates[slug];
  const path = ptStatePath(slug);
  const wageState = (WAGE_STATE_SLUGS as readonly string[]).includes(slug) ? wageStatePath(slug as WageStateSlug) : undefined;
  const links = [{ href: PT_PATH, label: "Professional Tax in other states" }, ...(wageState && linkable(wageState, "en-IN") ? [{ href: wageState, label: `Minimum wages in ${d.name}` }] : [])];
  return (
    <>
      <JsonLd
        data={topicSchema({
          headline: d.title,
          description: d.description,
          url: localePath(path, "en-IN"),
          checked: d.checked,
          sources: d.sourceIds.flatMap((id) => statutorySources.filter((s) => s.id === id)),
        })}
      />
      <JsonLd data={faqSchema(d.faqs)} />
      <TopicHero path={path} breadcrumb={d.name} heading={d.heading} lede={d.lede} glance={d.glance} checked={d.checked} updatedFrom={d.updatedFrom} />
      <RefWide id="bands" heading={d.figure.heading} intro={d.figure.intro}>
        {/* Punjab's tax is one flat amount: no bands to draw (the heading says it). */}
        {d.slabs.length > 0 && <PtLadder name={d.name} frame={d.frame} slabs={d.slabs} february={d.february} note={d.localBodyNote} places={d.places} />}
      </RefWide>
      {d.slabs.length > 0 && (
        <RefSection id="calculator" heading={`Professional tax calculator for ${d.name}.`} intro="For one employee drawing the same salary every month." subtle>
          <PtCalculator rule={{ frame: d.frame, slabs: d.slabs, february: d.february, annualSplit: d.annualSplit }} presets={presets(slug)} note={d.calculatorNote} places={d.places} />
        </RefSection>
      )}
      <RefSection id="rules" heading={`Professional tax rules in ${d.name}.`}>
        <RuleGroups groups={d.rules} />
      </RefSection>
      <TopicEnd faqs={d.faqs} self={path} links={links} sources={d.sourceIds} />
      <Doors doors={[stateBusinessDoor(slug, d.name), wageDoors.jobsAll]} />
    </>
  );
}
