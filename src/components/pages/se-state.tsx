import { Doors } from "@/components/pages/minimum-wages";
import { SeCalculator } from "@/components/reference/calculators";
import { SeWorkingDayFigure } from "@/components/reference/figures";
import { RefSection, RefWide, RuleGroups, TopicEnd, TopicHero } from "@/components/reference/primitives";
import { stateBusinessDoor, wageDoors } from "@/content/pages/minimum-wages";
import { linkable } from "@/content/registry";
import { HOLIDAY_STATE_SLUGS, SE_PATH, WAGE_STATE_SLUGS, holidayStatePath, seStatePath, wageStatePath, type HolidayStateSlug, type SeStateSlug, type WageStateSlug } from "@/content/registry/identifiers";
import { SE_CODES_RULES, SE_CODES_SOURCE_IDS, seStates } from "@/content/se";
import { statutorySources } from "@/content/statutory";
import { JsonLd, faqSchema, topicSchema } from "@/lib/structured-data";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * /shops-and-establishments/<state> (10 Dec 2026): what a business of a
 * given size has to do (the calculator, on the state's registration bands),
 * the longest ordinary working day drawn to scale, then the rules, the
 * labour codes beside the Act, questions and the documents. Everything
 * comes from the state's file in src/content/se/states.
 */

export function seStateMetadata(slug: SeStateSlug) {
  const d = seStates[slug];
  return pageMetadata({ title: d.title, description: d.description, alternates: { canonical: localePath(seStatePath(slug), "en-IN") }, locale: "en-IN" });
}

/** Headcounts to try: one in each band the state draws, small to large. */
function presets(slug: SeStateSlug): number[] {
  const tiers = seStates[slug].registration.tiers;
  const picks = tiers.map((t) => (t.to === undefined ? Math.max(t.from * 2, t.from + 10, 25) : Math.max(t.from, Math.min(t.to, Math.round((t.from + t.to) / 2)))));
  const out = [...new Set(picks.filter((n) => n > 0))].slice(0, 3);
  while (out.length < 3) out.push(out.length ? out[out.length - 1] * 2 : 5);
  return [...new Set(out)].sort((a, b) => a - b);
}

export function SeStatePage({ slug }: { slug: SeStateSlug }) {
  const d = seStates[slug];
  const path = seStatePath(slug);
  const wage = (WAGE_STATE_SLUGS as readonly string[]).includes(slug) ? wageStatePath(slug as WageStateSlug) : undefined;
  const holidays = (HOLIDAY_STATE_SLUGS as readonly string[]).includes(slug) ? holidayStatePath(slug as HolidayStateSlug) : undefined;
  const links = [
    { href: SE_PATH, label: "Shops and Establishments in other states" },
    ...(holidays && linkable(holidays, "en-IN") ? [{ href: holidays, label: `Holidays in ${d.name}` }] : []),
    ...(wage && linkable(wage, "en-IN") ? [{ href: wage, label: `Minimum wages in ${d.name}` }] : []),
  ];
  const sourceIds = [...d.sourceIds, ...SE_CODES_SOURCE_IDS.filter((id) => !d.sourceIds.includes(id))];
  return (
    <>
      <JsonLd
        data={topicSchema({
          headline: d.title,
          description: d.description,
          url: localePath(path, "en-IN"),
          checked: d.checked,
          sources: sourceIds.flatMap((id) => statutorySources.filter((s) => s.id === id)),
        })}
      />
      <JsonLd data={faqSchema(d.faqs)} />
      <TopicHero path={path} breadcrumb={d.name} heading={d.heading} lede={d.lede} glance={d.glance} checked={d.checked} updatedFrom={d.updatedFrom} />
      <RefSection id="calculator" heading="What your business needs." intro="By the number of workers at the shop or office." subtle>
        <SeCalculator tiers={d.registration.tiers} within={d.registration.within} validity={d.registration.validity} note={d.calculatorNote} presets={presets(slug)} />
      </RefSection>
      <RefWide id="day" heading={d.figure.heading} intro={d.figure.intro}>
        <SeWorkingDayFigure name={d.name} day={d.day} />
      </RefWide>
      <RefSection id="rules" heading={`Shops and Establishments Act rules in ${d.name}.`}>
        <RuleGroups groups={[...d.rules, SE_CODES_RULES]} />
      </RefSection>
      <TopicEnd faqs={d.faqs} self={path} links={links} sources={sourceIds} />
      <Doors doors={[stateBusinessDoor(slug, d.name), wageDoors.jobsAll]} />
    </>
  );
}
