import Link from "@/components/i18n/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { Doors } from "@/components/pages/minimum-wages";
import { Phrase, RefSection, RefWide, RuleGroups, TopicEnd, TopicHero } from "@/components/reference/primitives";
import { holidayHubTopic } from "@/content/holidays/hub";
import { HOLIDAY_PREVIOUS_YEAR, HOLIDAY_YEAR, holidayStates } from "@/content/holidays";
import { holidayCount, holidayFaqs, holidayLede, holidayNotes, holidayNotification, holidayRows, holidayStatus, restrictedCount, restrictedHolidays } from "@/content/holidays/list";
import type { HolidayEntry, HolidayList, HolidayStateDetail } from "@/content/holidays/types";
import { stateBusinessDoor, wageDoors } from "@/content/pages/minimum-wages";
import { ptStates } from "@/content/pt";
import { linkable } from "@/content/registry";
import { HOLIDAYS_PATH, HOLIDAY_STATE_SLUGS, PT_STATE_SLUGS, WAGE_STATE_SLUGS, holidayStatePath, ptStatePath, wageStatePath, type HolidayStateSlug, type PtStateSlug, type WageStateSlug } from "@/content/registry/identifiers";
import { statutorySources } from "@/content/statutory";
import { JsonLd, faqSchema, topicSchema } from "@/lib/structured-data";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * /holidays and /holidays/<state> (1 Dec 2026; rebuilt 22 Dec 2026, owner):
 * the list is what people come for, so it comes first, with the government's
 * notification one tap away. Then the restricted days and last year's list,
 * folded; what private factories and shops give, in two rows; questions; the
 * documents. Every count is worked out from the list (list.ts).
 */

/** "26 Jan" and "Tue", read in UTC so the server's zone cannot shift a date. */
function dayDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  const weekday = d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
  const date = d.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
  return { weekday, date };
}

const HALVES = [
  { label: "January to June", in: (h: HolidayEntry) => h.date.slice(5, 7) <= "06" },
  { label: "July to December", in: (h: HolidayEntry) => h.date.slice(5, 7) > "06" },
];

/** The days as two short tables, side by side on a laptop and one after the other on a phone. */
function HolidayDays({ what, year, entries }: { what: string; year: number; entries: HolidayEntry[] }) {
  return (
    <div className="hol-halves">
      {HALVES.map((half) => {
        const rows = holidayRows(entries.filter(half.in));
        if (!rows.length) return null;
        return (
          <table key={half.label} className="hol-days">
            <caption>
              {half.label} {year}
              <span className="sr-only">: {what}</span>
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Day</th>
                <th scope="col">Holiday</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const from = dayDate(r.from);
                const to = dayDate(r.to);
                const range = r.from !== r.to;
                return (
                  <tr key={`${r.from}-${r.names[0]}-${r.note ?? ""}`} className={r.sunday ? "is-sunday" : r.minor ? "is-minor" : undefined}>
                    <th scope="row" colSpan={range ? 2 : undefined}>
                      <time dateTime={r.from}>{range && from.date.slice(-3) === to.date.slice(-3) ? parseInt(from.date, 10) : from.date}</time>
                      {range && (
                        <>
                          {" to "}
                          <time dateTime={r.to}>{to.date}</time>
                        </>
                      )}
                    </th>
                    {!range && <td className="day">{from.weekday}</td>}
                    <td>
                      <Phrase text={r.names.join(", ")} />
                      {r.note && <small>{r.note}</small>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        );
      })}
    </div>
  );
}

/** One year's list: the holidays, the restricted ones folded, and the notification's remarks. */
function ListBody({ d, year, list }: { d: HolidayStateDetail; year: number; list: HolidayList }) {
  const restricted = restrictedHolidays(list);
  const extra = `${d.terms.extra === "optional" ? "Optional" : "Restricted"} holidays`;
  const notes = holidayNotes(list);
  return (
    <>
      <HolidayDays what={`holidays in ${d.name}`} year={year} entries={list.holidays.filter((h) => h.kind !== "restricted")} />
      {restricted.length > 0 && (
        <details className="wage-more">
          <summary>
            {extra} {year} ({restrictedCount(list)})
          </summary>
          <HolidayDays what={`${d.terms.extra} holidays in ${d.name}`} year={year} entries={restricted} />
        </details>
      )}
      {notes.length > 0 && (
        <ul className="hol-notes">
          {notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
    </>
  );
}

const listName = (d: HolidayStateDetail, year: number) => (d.slug === "central" ? `Central government holidays, ${year}` : `List of holidays in ${d.name}, ${year}`);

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
  const links = [{ href: HOLIDAYS_PATH, label: "Holiday list of other states" }];
  if ((WAGE_STATE_SLUGS as readonly string[]).includes(slug)) links.push({ href: wageStatePath(slug as WageStateSlug), label: `Minimum wages in ${name}` });
  if ((PT_STATE_SLUGS as readonly string[]).includes(slug)) links.push({ href: ptStatePath(slug as PtStateSlug), label: `Professional Tax in ${ptStates[slug as PtStateSlug].name}` });
  if (slug === "karnataka") links.push({ href: "/professional-tax/karnataka", label: "Professional Tax in Karnataka" });
  return links.filter((l) => linkable(l.href, "en-IN"));
}

export function HolidayStatePage({ slug }: { slug: HolidayStateSlug }) {
  const d = holidayStates[slug];
  const path = holidayStatePath(slug);
  const lead = d.lists[HOLIDAY_YEAR];
  const previous = d.lists[HOLIDAY_PREVIOUS_YEAR];
  const faqs = holidayFaqs(d, HOLIDAY_YEAR);
  const heading = `${slug === "central" ? "Central government" : d.name} holiday list ${HOLIDAY_YEAR}.`;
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
      <JsonLd data={faqSchema(faqs)} />
      <TopicHero
        path={path}
        breadcrumb={d.name}
        heading={heading}
        lede={lead ? holidayLede(d, lead, HOLIDAY_YEAR) : (d.expected?.note ?? "")}
        glance={[]}
        checked={d.checked}
        updatedFrom={d.updatedFrom}
        action={
          lead && (
            <p className="hol-get">
              <Button asChild size="lg">
                <a href={holidayNotification(d, lead).href} rel="noopener">
                  Open notification (PDF) <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </p>
          )
        }
      />
      {/* The lead year's list, with the year before folded under it; that one alone where the new list is not out. */}
      {(lead || previous) && (
        <RefWide id="list" heading={`${listName(d, lead ? HOLIDAY_YEAR : HOLIDAY_PREVIOUS_YEAR)}.`}>
          <ListBody d={d} year={lead ? HOLIDAY_YEAR : HOLIDAY_PREVIOUS_YEAR} list={(lead ?? previous)!} />
          {lead && previous && (
            <details id={`list-${HOLIDAY_PREVIOUS_YEAR}`} className="wage-more is-section">
              <summary>
                {listName(d, HOLIDAY_PREVIOUS_YEAR)} ({holidayCount(previous)})
              </summary>
              <div className="mt-6">
                <ListBody d={d} year={HOLIDAY_PREVIOUS_YEAR} list={previous} />
              </div>
            </details>
          )}
        </RefWide>
      )}
      <RefSection
        id="factories"
        heading={slug === "central" ? "Other offices and private companies." : `Paid holidays for factories, shops and private companies in ${d.name}.`}
        intro={slug === "central" ? undefined : "The government list is for government offices. Private employers follow the state's law."}
        subtle
      >
        <dl className="hol-applies">
          {d.applies.map((a) => (
            <div key={a.who}>
              <dt>{a.who}</dt>
              <dd>
                <strong>{a.days}</strong>
                {a.text}
              </dd>
            </div>
          ))}
        </dl>
        <details className="wage-more">
          <summary>Rules in detail</summary>
          <div className="mt-4">
            <RuleGroups groups={d.rules} />
          </div>
        </details>
      </RefSection>
      <TopicEnd faqs={faqs} self={path} links={stateLinks(slug, d.name)} sources={d.sourceIds} />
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
      <Section id="states" className="pt-10 sm:pt-14 lg:pt-16">
        <div className="wage-table-scroll">
          <table className="wage-table is-index">
            <caption className="sr-only">
              Holiday lists for {HOLIDAY_YEAR} and {HOLIDAY_PREVIOUS_YEAR}, and the factory holidays law, by state
            </caption>
            <thead>
              <tr>
                <th scope="col">State</th>
                <th scope="col">{HOLIDAY_YEAR} list</th>
                <th scope="col" className="col-split">
                  {HOLIDAY_PREVIOUS_YEAR} list
                </th>
                <th scope="col" className="col-split">
                  Factories and shops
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
                      {r.lists[HOLIDAY_YEAR] ? <strong>{holidayStatus(r, HOLIDAY_YEAR)}</strong> : holidayStatus(r, HOLIDAY_YEAR)}
                      <span className="wage-phone-note">Factories and shops: {r.hub.factory}</span>
                    </td>
                    <td className="col-split is-text">{previous ? `${holidayCount(previous)} holidays` : "Not available"}</td>
                    <td className="col-split is-text">{r.hub.factory}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="wage-note">These lists are for government offices. Private factories, shops and offices follow the state&apos;s Holidays Act or Shops Act: the last column gives the paid holidays per year.</p>
      </Section>
      <TopicEnd faqs={t.faqs} self={t.path} links={t.links} sources={t.sources} />
      <Doors doors={[wageDoors.business, wageDoors.jobsAll]} />
    </>
  );
}
