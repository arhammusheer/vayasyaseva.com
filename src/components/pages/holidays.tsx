import Link from "@/components/i18n/link";
import { Section } from "@/components/layout/section";
import { Doors } from "@/components/pages/minimum-wages";
import { HolidayPayCalculator } from "@/components/reference/calculators";
import { HolidayMix, HolidayYear } from "@/components/reference/figures";
import { RefSection, RefWide, RuleGroups, TopicEnd, TopicHero } from "@/components/reference/primitives";
import { holidayHubTopic } from "@/content/holidays/hub";
import { HOLIDAY_PREVIOUS_YEAR, HOLIDAY_YEAR, holidayStates } from "@/content/holidays";
import type { HolidayEntry, HolidayList, HolidaySecondary } from "@/content/holidays/types";
import { stateBusinessDoor, wageDoors } from "@/content/pages/minimum-wages";
import { ptStates } from "@/content/pt";
import { linkable } from "@/content/registry";
import { HOLIDAYS_PATH, HOLIDAY_STATE_SLUGS, PT_STATE_SLUGS, WAGE_STATE_SLUGS, holidayStatePath, ptStatePath, wageStatePath, type HolidayStateSlug, type PtStateSlug, type WageStateSlug } from "@/content/registry/identifiers";
import { statutorySources } from "@/content/statutory";
import { JsonLd, faqSchema, topicSchema } from "@/lib/structured-data";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/content/wages";

/**
 * /holidays and /holidays/<state> (1 Dec 2026): the government's list for
 * the year where it is out, drawn by month and listed in full; the factory
 * year as the state's Holidays Act builds it; what a worker gets for
 * working a holiday; then the rules, questions and the documents.
 *
 * Two years (2 Dec 2026): the page leads with HOLIDAY_YEAR's list and keeps
 * the year before's in full under it, folded when the new one is out. Each
 * list names the publishers it was checked against, date for date.
 */

const KIND = { public: "Public holiday", restricted: "Restricted", bank: "Banks only" } as const;

/** "Tue, 26 Jan", read in UTC so the server's zone cannot shift a date. */
function dayDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  const weekday = d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
  const date = d.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
  return { weekday, date };
}

function HolidayTable({ name, year, holidays }: { name: string; year: number; holidays: HolidayEntry[] }) {
  const sorted = [...holidays].sort((a, b) => a.date.localeCompare(b.date) || a.kind.localeCompare(b.kind));
  const kinds = new Set(sorted.map((h) => h.kind));
  return (
    <div className="wage-table-scroll mt-8">
      <table className="wage-table is-index holiday-table">
        <caption className="sr-only">
          Holidays in {name} in {year}
        </caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Day</th>
            <th scope="col">Holiday</th>
            {kinds.size > 1 && (
              <th scope="col" className="col-split">
                Kind
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {sorted.map((h) => {
            const { weekday, date } = dayDate(h.date);
            return (
              <tr key={`${h.date}-${h.name}`} className="wage-row">
                <th scope="row" className="font-data">
                  <time dateTime={h.date}>{date}</time>
                </th>
                <td>{weekday}</td>
                <td className="is-text">
                  {h.kind === "public" ? <strong>{h.name}</strong> : h.name}
                  {/* Phones drop the Kind column: say it under the name instead. */}
                  {kinds.size > 1 && h.kind !== "public" && <span className="wage-phone-note">{KIND[h.kind]}</span>}
                </td>
                {kinds.size > 1 && <td className="col-split is-text">{KIND[h.kind]}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** "Checked against StaffNews (18 Jul 2026) and People Matters (26 Oct 2026)": the secondary copies compared date for date. */
function CheckedAgainst({ secondary: all }: { secondary: HolidaySecondary[] }) {
  // One mention per publisher (StaffNews posts the holidays and the restricted holidays separately).
  const secondary = all.filter((s, i) => all.findIndex((x) => x.publisher === s.publisher) === i);
  return (
    <p className="wage-note">
      Checked date for date against{" "}
      {secondary.map((s, i) => (
        <span key={s.url}>
          {i > 0 && (i === secondary.length - 1 ? " and " : ", ")}
          <a href={s.url} className="wage-inline-link" rel="nofollow noopener">
            {s.publisher}
          </a>
          {s.date && ` (${formatDate(s.date)})`}
        </span>
      ))}
      . The dates above are the notification&apos;s.
    </p>
  );
}

/** One year's list: the months drawn to scale, the table, and the copies it was checked against. */
function ListBody({ name, year, list }: { name: string; year: number; list: HolidayList }) {
  const publicDates = list.holidays.filter((h) => h.kind === "public").map((h) => h.date);
  return (
    <>
      <HolidayYear name={name} year={year} dates={publicDates} />
      <HolidayTable name={name} year={year} holidays={list.holidays} />
      <CheckedAgainst secondary={list.secondary} />
    </>
  );
}

const listIntro = (list: HolidayList) => `${list.notified}.${list.restrictedNote ? ` ${list.restrictedNote}` : ""}`;

export function holidayStateMetadata(slug: HolidayStateSlug) {
  const d = holidayStates[slug];
  return pageMetadata({ title: d.title, description: d.description, alternates: { canonical: localePath(holidayStatePath(slug), "en-IN") }, locale: "en-IN" });
}

export function holidayHubMetadata() {
  const t = holidayHubTopic;
  return pageMetadata({ title: t.title, description: t.description, alternates: { canonical: localePath(t.path, "en-IN") }, locale: "en-IN" });
}

/** The other reference pages for the same state, where they are published. */
function stateLinks(slug: HolidayStateSlug, name: string) {
  const links = [{ href: HOLIDAYS_PATH, label: "Holidays in other states" }];
  if ((WAGE_STATE_SLUGS as readonly string[]).includes(slug)) links.push({ href: wageStatePath(slug as WageStateSlug), label: `Minimum wages in ${name}` });
  if ((PT_STATE_SLUGS as readonly string[]).includes(slug)) links.push({ href: ptStatePath(slug as PtStateSlug), label: `Professional Tax in ${ptStates[slug as PtStateSlug].name}` });
  if (slug === "karnataka") links.push({ href: "/professional-tax/karnataka", label: "Professional Tax in Karnataka" });
  return links.filter((l) => linkable(l.href, "en-IN"));
}

const dayWagePresets = [500, 650, 900];

export function HolidayStatePage({ slug }: { slug: HolidayStateSlug }) {
  const d = holidayStates[slug];
  const path = holidayStatePath(slug);
  const lead = d.lists[HOLIDAY_YEAR];
  const previous = d.lists[HOLIDAY_PREVIOUS_YEAR];
  const f = d.factory;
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
      {lead ? (
        <RefWide id="list" heading={`The ${HOLIDAY_YEAR} list.`} intro={listIntro(lead)}>
          <ListBody name={d.name} year={HOLIDAY_YEAR} list={lead} />
        </RefWide>
      ) : (
        d.expected && (
          <RefSection id="list" heading={`No ${HOLIDAY_YEAR} list here yet.`} intro={d.expected.note}>
            <dl className="ref-rows">
              <div>
                <dt>The {HOLIDAY_PREVIOUS_YEAR} list</dt>
                <dd>
                  Notified {d.expected.lastNotified}
                  {previous && (
                    <>
                      {": "}
                      <a href={`#list-${HOLIDAY_PREVIOUS_YEAR}`} className="wage-inline-link">
                        in full below
                      </a>
                    </>
                  )}
                </dd>
              </div>
              {slug !== "central" && linkable(holidayStatePath("central"), "en-IN") && (
                <div>
                  <dt>Central government</dt>
                  <dd>
                    <Link href={holidayStatePath("central")} className="wage-inline-link">
                      The {HOLIDAY_YEAR} list for central government offices is out
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
          </RefSection>
        )
      )}
      {previous &&
        (lead ? (
          <Section id={`list-${HOLIDAY_PREVIOUS_YEAR}`} className="pt-6 sm:pt-8">
            <details className="wage-more is-section">
              <summary>
                The {HOLIDAY_PREVIOUS_YEAR} list ({previous.holidays.filter((h) => h.kind === "public").length} public holidays)
              </summary>
              <p className="ref-intro mt-4 max-w-[62ch]!">{listIntro(previous)}</p>
              <div className="ref-wide mt-6">
                <ListBody name={d.name} year={HOLIDAY_PREVIOUS_YEAR} list={previous} />
              </div>
            </details>
          </Section>
        ) : (
          <RefWide id={`list-${HOLIDAY_PREVIOUS_YEAR}`} heading={`The ${HOLIDAY_PREVIOUS_YEAR} list.`} intro={listIntro(previous)}>
            <ListBody name={d.name} year={HOLIDAY_PREVIOUS_YEAR} list={previous} />
          </RefWide>
        ))}
      {f.total > 0 && (
        <RefWide id="factories" heading={`${f.total} paid holidays a year.`} intro={`What ${f.act} gives every worker it covers, every year, whatever the government's own list says.`}>
          <HolidayMix national={f.national} festival={f.festival} compulsory={f.compulsory} />
        </RefWide>
      )}
      {f.workRule !== "none" && (
        <RefSection id="calculator" heading="Work it out." intro="For a worker who works on one of these holidays." subtle>
          <HolidayPayCalculator rule={f.workRule} presets={dayWagePresets} />
        </RefSection>
      )}
      <RefSection id="rules" heading="The rules.">
        <RuleGroups groups={d.rules} />
      </RefSection>
      <TopicEnd faqs={d.faqs} self={path} links={stateLinks(slug, d.name)} sources={d.sourceIds} />
      <Doors doors={[stateBusinessDoor(slug, d.name), wageDoors.jobsAll]} />
    </>
  );
}

/** Every jurisdiction: whether its list is out, and what its factories give. */
export function HolidayHubPage() {
  const t = holidayHubTopic;
  // Published pages only: a page still in review is not listed (2 Dec 2026).
  const rows = HOLIDAY_STATE_SLUGS.filter((key) => linkable(holidayStatePath(key), "en-IN"))
    .map((key) => ({ key, ...holidayStates[key] }))
    .sort((a, b) => (a.key === "central" ? -1 : b.key === "central" ? 1 : a.name.localeCompare(b.name)));
  // The lead year's lists shown, recounted from the state files (19 Dec 2026).
  const glance = t.glance.map((g) =>
    g.label === `${HOLIDAY_YEAR} lists here` ? { ...g, value: String(rows.filter((r) => r.lists[HOLIDAY_YEAR]).length), note: `of the ${rows.length} governments here` } : g,
  );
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
      <TopicHero path={t.path} breadcrumb={t.breadcrumb} heading={t.heading} lede={t.lede} glance={glance} checked={t.checked} updatedFrom={t.updatedFrom} />
      <Section id="states" className="pt-10 sm:pt-14 lg:pt-16">
        <div className="wage-table-scroll">
          <table className="wage-table is-index">
            <caption className="sr-only">
              Holiday lists for {HOLIDAY_YEAR} and {HOLIDAY_PREVIOUS_YEAR}, and the factory holidays law, by state
            </caption>
            <thead>
              <tr>
                <th scope="col">Government</th>
                <th scope="col">{HOLIDAY_YEAR} list</th>
                <th scope="col" className="col-split">
                  {HOLIDAY_PREVIOUS_YEAR} list
                </th>
                <th scope="col" className="col-split">
                  Factories
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const href = holidayStatePath(r.key);
                const previous = r.lists[HOLIDAY_PREVIOUS_YEAR];
                return (
                  <tr key={r.key} className="wage-row">
                    <th scope="row">
                      <Link href={href} className="wage-row-link">
                        {r.name}
                      </Link>
                    </th>
                    <td className="is-text">
                      {r.lists[HOLIDAY_YEAR] ? <strong>{r.hub.list}</strong> : r.hub.list}
                      <span className="wage-phone-note">Factories: {r.hub.factory}</span>
                    </td>
                    <td className="col-split is-text">{previous ? `${previous.holidays.filter((h) => h.kind === "public").length} holidays` : "Not online"}</td>
                    <td className="col-split is-text">{r.hub.factory}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="wage-note">The government&apos;s list closes its own offices. Factories and shops follow the state&apos;s Holidays Act and Shops Act, which fix how many paid holidays a worker gets and who picks the festival days.</p>
      </Section>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={[wageDoors.business, wageDoors.jobsAll]} />
    </>
  );
}
