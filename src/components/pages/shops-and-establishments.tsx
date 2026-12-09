import Link from "@/components/i18n/link";
import { Section } from "@/components/layout/section";
import { Doors } from "@/components/pages/minimum-wages";
import { SeThresholds } from "@/components/reference/figures";
import { RefWide, TopicEnd, TopicHero } from "@/components/reference/primitives";
import { wageDoors } from "@/content/pages/minimum-wages";
import { linkable } from "@/content/registry";
import { SE_STATE_SLUGS, seStatePath } from "@/content/registry/identifiers";
import { seHubOnly, seRegisterFrom, seStates } from "@/content/se";
import { statutorySources } from "@/content/statutory";
import { seTopic } from "@/content/topics/shops-and-establishments";
import { JsonLd, faqSchema, topicSchema } from "@/lib/structured-data";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * /shops-and-establishments (10 Dec 2026): where registration starts in
 * each state, drawn as one figure, then every state's row: who registers,
 * the fee and how long it lasts. Each state with a page links to it.
 */

export const seHubMetadata = () =>
  pageMetadata({ title: seTopic.title, description: seTopic.description, alternates: { canonical: localePath(seTopic.path, "en-IN") }, locale: "en-IN" });

/** Published state pages only: a row links where the page is live. */
const liveSlugs = () => SE_STATE_SLUGS.filter((s) => linkable(seStatePath(s), "en-IN"));

function hubRows() {
  return [
    ...liveSlugs().map((slug) => ({ name: seStates[slug].name, href: seStatePath(slug), ...seStates[slug].hub, act: seStates[slug].act })),
    ...seHubOnly.map((r) => ({ name: r.name, href: undefined, register: r.note, fee: "", validity: "", act: r.act })),
  ].sort((a, b) => a.name.localeCompare(b.name));
}

export function SeHubPage() {
  const t = seTopic;
  const thresholds = liveSlugs()
    .map((slug) => ({ name: seStates[slug].name, from: seRegisterFrom(seStates[slug]) }))
    .sort((a, b) => a.from - b.from || a.name.localeCompare(b.name));
  return (
    <>
      <JsonLd
        data={topicSchema({
          headline: t.title,
          description: t.description,
          url: localePath(t.path, "en-IN"),
          checked: t.checked,
          sources: t.sources.flatMap((id) => statutorySources.filter((s) => s.id === id)),
        })}
      />
      <JsonLd data={faqSchema(t.faqs)} />
      <TopicHero path={t.path} breadcrumb={t.breadcrumb} heading={t.heading} lede={t.lede} glance={t.glance} checked={t.checked} updatedFrom={t.updatedFrom} />
      <RefWide id="thresholds" heading="Where registration starts." intro="The smallest headcount at which each state's Act asks a business to register.">
        <SeThresholds rows={thresholds} />
      </RefWide>
      <Section id="states" className="border-t border-border">
        <div className="wage-table-scroll">
          <table className="wage-table is-index se-index">
            <caption className="sr-only">Shops and Establishments registration by state</caption>
            <thead>
              <tr>
                <th scope="col">State</th>
                <th scope="col">Who registers</th>
                <th scope="col">Fee</th>
                <th scope="col" className="col-split">Valid</th>
              </tr>
            </thead>
            <tbody>
              {hubRows().map((s) => (
                <tr key={s.name} className="wage-row">
                  <th scope="row">
                    {s.href ? (
                      <Link href={s.href} className="wage-row-link">
                        {s.name}
                      </Link>
                    ) : (
                      s.name
                    )}
                  </th>
                  <td className="is-text">{s.register}</td>
                  <td className="is-text">
                    {s.fee}
                    {s.validity && <span className="wage-phone-note">Valid: {s.validity}</span>}
                  </td>
                  <td className="col-split is-text">{s.validity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="wage-note">Each state has its own Act, so the registration, its fee and the working rules differ from state to state. Open a state for its working day, leave, night work for women and a calculator.</p>
      </Section>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={[wageDoors.business, wageDoors.jobsAll]} />
    </>
  );
}
