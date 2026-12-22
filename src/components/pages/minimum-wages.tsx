import { Fragment } from "react";
import { RateAlertSignup } from "@/components/reference/rate-alert-signup";
import { WorkerCostFigure, WorkerCostLine } from "@/components/reference/worker-cost-figure";
import Link from "@/components/i18n/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { JsonLd, faqSchema, wageHubSchema, wageStateSchema, webPageSchema } from "@/lib/structured-data";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { NearbyStates } from "@/components/reference/nearby-states";
import { linkable } from "@/content/registry";
import { stateName, stateTopicLinks } from "@/content/registry/state-topics";
import { WAGE_HUB_PATH, WAGE_VDA_PATH, wageStatePath, type WageStateSlug } from "@/content/registry/identifiers";
import {
  SKILLS,
  atLevel,
  checkedByLine,
  currentIndex,
  employmentFigure,
  formatDate,
  formatMonth,
  formatRupees,
  formatRupeesAsPrinted,
  formatShortDate,
  formatSize,
  headlineRate,
  inPhrase,
  isCentralSphere,
  lastCheck,
  listingCheckOn,
  ratesYear,
  sourceById,
  titleDate,
  todayIso,
  unpublishedRevisions,
  vdaPoints,
  wageStates,
  wageStatus,
  zoneTerm,
  type Skill,
  type EmploymentGroup,
  type WageState,
  type WageTable,
} from "@/content/wages";
import { EDITORIAL_HREF } from "@/content/editorial";
import { getWageStateCopy, listDates, stateDoors, stateJobsLink, wageDoors, wageHubCopy, wageUi as x, type WageDoor, type WageStateCopy } from "@/content/pages/minimum-wages";
import { SKILLS_HI, WAGE_HUB_HI, formatDateHi, wageHubHi } from "@/content/pages/minimum-wages.hi";
import { localePath, type Locale } from "@/lib/i18n";
import { duesNote, duesSources, employerDues } from "@/content/statutory";
import { referenceHref, topicParts } from "@/content/reference-links";
import { complianceHelpFor } from "@/content/compliance";
import { EmploymentFinder } from "@/components/pages/employment-finder";
import { checkedWageStates } from "@/lib/wage-listing-checks";
import type { Citation } from "@/lib/wage-citation";
import { citationMeta, rateRowId, wageDownloads, wageHubCitation, wageHubDownloads, wageStateCitation } from "@/lib/wage-citation";
import { publishedWageStates } from "@/lib/wage-feeds";
import { CitationLinks, CiteLine } from "@/components/reference/citation";

/**
 * The minimum wage pages: lean English answer pages (the hub and one page
 * per state) and, in review, the worker-first Hindi hub. The figures come
 * from the datasets in src/content/wages; the method behind them is on
 * /minimum-wages/how-we-check. Everything a long-tail search may need (the
 * basic + VDA split and the documents) stays in the server-rendered HTML,
 * behind <details>. Each state page also carries the employer dues for that
 * state (EPF, ESIC, PT, LWF, the licence) from src/content/statutory.ts, and
 * one line on compliance help.
 */

/**
 * Published state pages, in hub order. A state in review is not listed or
 * linked. Pass the states from checkedWageStates() so the monitor's
 * listing checks date the pages; the bare datasets know only the hand check.
 */
export const listedStates = (states: readonly WageState[] = wageStates) => publishedWageStates(states);

/** The month of the last check ("October 2026") while the figures are current: the dated answer under the H1. */
const checkMonth = (state: WageState, today: string) => (wageStatus(state, today).stale ? null : formatMonth(lastCheck(state, today)));

/**
 * The answer to a dated search ("haryana minimum wages october 2026") when
 * the rates took effect before the month of the check: no newer notification
 * was listed, so they still apply. Not when a revision is overdue: the line
 * under the H1 already says which ones were not notified.
 */
function stillApplies(state: WageState, today: string) {
  const month = checkMonth(state, today);
  const latest = state.tables.map((t) => t.effectiveFrom).sort().at(-1)!;
  if (!month || unpublishedRevisions(state, today).length || formatMonth(latest) === month) return null;
  return x.stillApplies(month);
}
/** The year in the hub's and the VDA tracker's titles: the latest year any listed state was confirmed. It stays when a state goes stale (titleDate). */
export const hubYear = (states = listedStates(), today = todayIso()) => states.map((s) => ratesYear(s, today)).sort().at(-1) ?? null;

/** A shorter hero than a business page's, so the first rates show on the first screen. */
export const HERO_TIGHT = "pb-8 pt-6 sm:pb-10 sm:pt-14 lg:pb-12 lg:pt-14";
/** Rates-first pages: the hero is only the crumbs, the H1 and the answer. */
const HERO_COMPACT = "pb-0 pt-5 sm:pb-0 sm:pt-10 lg:pb-0 lg:pt-10";

function stateOrThrow(slug: WageStateSlug, states: readonly WageState[]) {
  const state = states.find((s) => s.state === slug);
  const copy = getWageStateCopy(slug);
  if (!state || !copy) throw new Error(`No wage data or copy for ${slug}`);
  return { state, t: copy };
}

// ── Metadata ────────────────────────────────────────────────────────────────

export async function wageStateMetadata(slug: WageStateSlug) {
  const { state, t } = stateOrThrow(slug, await checkedWageStates());
  const { year, month } = titleDate(state, todayIso());
  const downloads = wageDownloads(state);
  return pageMetadata({
    title: t.title(year, month),
    description: t.description,
    alternates: { canonical: localePath(wageStatePath(slug), "en-IN"), types: { "application/json": downloads.json, "text/csv": downloads.csv } },
    locale: "en-IN",
    other: citationMeta(wageStateCitation(state)),
  });
}

export async function wageHubMetadata(locale: Locale = "en-IN") {
  const today = todayIso();
  const states = listedStates(await checkedWageStates());
  const year = hubYear(states, today);
  const hindi = locale === "hi-IN";
  const data = wageHubDownloads();
  return pageMetadata({
    title: hindi ? wageHubHi.title(year) : wageHubCopy.title(year),
    description: hindi ? wageHubHi.description(states.filter((s) => WAGE_HUB_HI[s.state])) : wageHubCopy.description(states),
    alternates: hindi
      ? { canonical: localePath(WAGE_HUB_PATH, "hi-IN") }
      : // The data across states, and the feed of revisions (src/lib/wage-feeds.ts).
        { canonical: localePath(WAGE_HUB_PATH, "en-IN"), types: { "application/json": data.json, "text/csv": data.csv, "application/atom+xml": data.atom } },
    locale: hindi ? "hi-IN" : "en-IN",
  });
}

// ── Shared pieces ───────────────────────────────────────────────────────────

/**
 * Directly under each H1: when the figures were checked, the revision
 * status (stale, or a revision due and not yet notified) when there is one,
 * and the method page. One line, so the rates start right below the hero.
 */
function CheckedLine({ state, today }: { state: WageState; today: string }) {
  const status = wageStatus(state, today);
  const due = unpublishedRevisions(state, today);
  const listingRead = listingCheckOn(state, today);
  return (
    <p className={status.stale ? "wage-checked is-stale" : "wage-checked"} role={status.stale ? "status" : undefined}>
      {x.checked(checkedByLine(state), formatDate(state.checked.on))}.{" "}
      {listingRead && <>{isCentralSphere(state) ? x.listingReadCentral(formatDate(listingRead)) : x.listingRead(formatDate(listingRead))} </>}
      {status.stale ? (
        <>
          <strong>{x.notice.staleStrong}</strong> {x.notice.staleText}{" "}
          <a href={state.sources[0].listing} className="wage-inline-link">
            {isCentralSphere(state) ? x.notice.staleLinkCentral : x.notice.staleLink}
          </a>
          .{" "}
        </>
      ) : (
        due.length > 0 && <>{due.length > 1 ? x.notice.many(listDates(due)) : x.notice.one(formatDate(due[0]))} </>
      )}
      <Link href={EDITORIAL_HREF}>
        {x.howWeCheck}<ArrowRight size={16} aria-hidden="true" />
      </Link>
    </p>
  );
}

/** "In force from 1 April 2026. Notification No. 289." The document itself is linked once, at the foot. */
function sourceLine(state: WageState, table: WageTable) {
  const s = sourceById(state, table.sources[0]);
  // Delhi's numbers carry their own "F.No." prefix, the Labour Bureau's "File No.".
  const number = /^(?:F\.?|File)\s?No\./i.test(s.number) ? s.number : `No. ${s.number}`;
  // The sentence adds its own full stop ("2/25/26-2 Lab." would end "Lab..").
  const line = x.table.source(formatDate(table.effectiveFrom), x.sourceKind(s.kind), number.replace(/\.$/, ""));
  // Day rates (the central sphere): how the month was worked out, beside the order.
  return table.monthlyRule ? `${line} ${table.monthlyRule}` : line;
}

/**
 * One table of rates. Zoned tables (UP's categories, Karnataka's zones) are
 * a matrix: a row per skill, a column per zone, so the zones compare side by
 * side instead of stacking three tables down the page; the zones' areas are
 * listed under it. A single-zone table shows the basic + VDA split as quiet
 * columns on a wide screen (behind "Show breakdown" on a phone).
 */
function RateTable({ state, table, note, quiet = false }: { state: WageState; table: WageTable; note?: string; /** The chooser above already names the table. */ quiet?: boolean }) {
  const split = table.rates.some((r) => r.vda > 0);
  const zoned = table.zones.length > 1;
  const skills = [...new Set(table.rates.map((r) => r.skill))];
  const rateOf = (zone: string, skill: Skill) => table.rates.find((r) => r.zone === zone && r.skill === skill)!;
  const derived = table.daily === "derived";
  // Day rates as fixed (the central sphere): the day first, then the month worked out from it.
  const byDay = table.basis === "day";
  const caption = <caption className="sr-only">{x.table.caption(table.title, inPhrase(state), formatDate(table.effectiveFrom))}</caption>;
  const day = (v: number | null) => (v === null ? <span className="wage-none">{x.table.notSet}</span> : formatRupees(v));
  // A notification with no daily rate at all (Andhra Pradesh) gets no
  // "Per day" column: a column of "Not set" is noise.
  const hasDay = table.rates.some((r) => r.daily !== null);
  return (
    <div className="wage-table-block" id={table.id}>
      <h3 className={quiet ? "sr-only" : undefined}>{table.title}</h3>
      {note && <p className="wage-note">{note}</p>}
      <div className="wage-table-scroll">
        {zoned ? (
          <table className="wage-table is-matrix">
            {caption}
            <thead>
              <tr>
                <th scope="col">
                  {x.table.skill}
                  <span className="wage-th-unit">{byDay ? x.table.unitsByDay : !hasDay ? x.table.unitsMonth : derived ? x.table.unitsDerived : x.table.units}</span>
                </th>
                {table.zones.map((z) => (
                  <th scope="col" key={z.id}>
                    {z.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill} id={rateRowId(table, skill)} className={skill === "unskilled" ? "is-headline" : undefined}>
                  <th scope="row">{SKILLS[skill]}</th>
                  {table.zones.map((z) => {
                    const r = rateOf(z.id, skill);
                    return byDay ? (
                      <td key={z.id}>
                        <strong>{day(r.daily)}</strong>
                        <span className="wage-day">{formatRupees(r.monthly)}</span>
                      </td>
                    ) : (
                      <td key={z.id}>
                        <strong>{formatRupees(r.monthly)}</strong>
                        {hasDay && <span className="wage-day">{day(r.daily)}</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className={split ? "wage-table is-flat" : "wage-table is-flat is-narrow"}>
            {caption}
            <thead>
              <tr>
                <th scope="col">{x.table.skill}</th>
                {byDay ? (
                  <>
                    <th scope="col">{x.table.day}</th>
                    <th scope="col">{x.table.monthByDay}</th>
                  </>
                ) : (
                  <>
                    <th scope="col">{x.table.month}</th>
                    {hasDay && <th scope="col">{derived ? x.table.dayDerived : x.table.day}</th>}
                  </>
                )}
                {split && (
                  <>
                    <th scope="col" className="col-split is-quiet">{table.basicLabel}</th>
                    <th scope="col" className="col-split is-quiet">{table.vdaLabel}</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => {
                const r = rateOf(table.zones[0].id, skill);
                return (
                  <tr key={skill} id={rateRowId(table, skill)} className={skill === "unskilled" ? "is-headline" : undefined}>
                    <th scope="row">{SKILLS[skill]}</th>
                    {/* Day rates as fixed (Gujarat's whole-state notifications): the day first, then the month worked out from it. */}
                    {byDay ? (
                      <>
                        <td>
                          <strong>{day(r.daily)}</strong>
                        </td>
                        <td>{formatRupees(r.monthly)}</td>
                      </>
                    ) : (
                      <>
                        <td>
                          <strong>{formatRupees(r.monthly)}</strong>
                        </td>
                        {hasDay && <td>{day(r.daily)}</td>}
                      </>
                    )}
                    {split && (
                      <>
                        <td className="col-split is-quiet">{formatRupees(r.basic)}</td>
                        <td className="col-split is-quiet">{formatRupees(r.vda)}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      {zoned && (
        <dl className="wage-zones">
          {table.zones.map((z) => (
            <div key={z.id}>
              <dt>{z.name}</dt>
              <dd>{z.areas}</dd>
            </div>
          ))}
        </dl>
      )}
      {split && (
        <details className={zoned ? "wage-more" : "wage-more is-phone-only"}>
          <summary>{x.table.breakdown}</summary>
          <table className="wage-table is-compact">
            <caption className="sr-only">{`${table.title}: ${table.basicLabel} and ${table.vdaLabel}, per ${byDay ? "day" : "month"}, in rupees`}</caption>
            <thead>
              <tr>
                <th scope="col">{x.table.skill}</th>
                <th scope="col">{table.basicLabel}</th>
                <th scope="col">{table.vdaLabel}</th>
              </tr>
            </thead>
            {table.zones.map((zone) => (
              <tbody key={zone.id}>
                {zoned && (
                  <tr className="zone-row">
                    <th scope="rowgroup" colSpan={3}>
                      {zone.name}
                    </th>
                  </tr>
                )}
                {skills.map((skill) => {
                  const r = rateOf(zone.id, skill);
                  return (
                    <tr key={skill}>
                      <th scope="row">{SKILLS[skill]}</th>
                      <td>{formatRupees(r.basic)}</td>
                      <td>{formatRupees(r.vda)}</td>
                    </tr>
                  );
                })}
              </tbody>
            ))}
          </table>
        </details>
      )}
      <p className="wage-source">{sourceLine(state, table)}</p>
    </div>
  );
}

/**
 * "Sources (n)", in two groups: the wage notifications and the employer dues
 * sources. Title, number and date each. It closes the questions rather than
 * standing as a section of its own (one collapsed line did not earn a band).
 */
function Documents({ state, slug, citation }: { state: WageState; slug: WageStateSlug; citation: Citation }) {
  const groups = [
    {
      label: x.sections.wageDocs,
      items: state.sources.map((s) => ({ id: s.id, title: s.title, url: s.url, copy: s.copy, via: s.via, number: s.number, date: s.date, language: s.language })),
    },
    { label: x.sections.duesDocs, items: duesSources(slug).map((s) => ({ ...s, copy: undefined, via: undefined, language: "en" as const })) },
  ].filter((g) => g.items.length);
  return (
    <div id="documents" className="wage-documents">
      <details className="wage-more is-section">
        <summary>
          {x.sections.documents} ({groups.reduce((n, g) => n + g.items.length, 0)})
        </summary>
        {groups.map((g) => (
          <div key={g.label} className="wage-doc-group">
            <h3>{g.label}</h3>
            <ol className="wage-sources">
              {g.items.map((d) => (
                <li key={d.id}>
                  {/* Our copy first: government portals move and drop files. */}
                  <a href={d.copy ?? d.url} hrefLang={langTag(d.language)} lang={inOwnScript(d.title) ? langTag(d.language) : undefined}>
                    {d.title}
                  </a>
                  <span>
                    <span className="font-data">
                      <OrderNumber value={d.number} />
                    </span>
                    , {formatDate(d.date)}
                    {d.language !== "en" ? `. ${x.inLanguage[d.language]}` : ""}.
                    {d.copy && (
                      <>
                        {" "}
                        <a href={d.url}>{x.original(hostOf(d.url))}</a>.
                      </>
                    )}
                    {d.via && ` ${d.via}`}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </details>
      <CiteLine citation={citation} />
    </div>
  );
}

/** Lists that take in every shop, commercial establishment and factory: Delhi and Haryana by their catch-all entries, Punjab by "all employments". */
const COVERS_EVERY_BUSINESS = new Set<WageStateSlug>(["delhi", "haryana", "punjab"]);

/**
 * Every scheduled employment, one closed row per notification: the work it
 * covers and the lowest rate it sets, opening to its full table. The main
 * tables above answer most readers; this answers "what about my work?".
 * Notifications the state cites but has not published say so instead of
 * guessing a figure.
 */
function EmploymentSchedule({ state, intro: own, first }: { state: WageState; intro?: string; /** The groups on show before "Show all" (six), by id; then the rest with rates of their own, then the ones without. */ first?: readonly string[] }) {
  const schedule = state.employments;
  if (!schedule) return null;
  const s = x.schedule;
  const vda = schedule.vda ? formatRupees(schedule.vda.amount) : null;
  const cpi = schedule.cpi;
  // A group's figures are its basic wage plus the schedule's VDA, unless it states its own unit (a piece or daily rate in full);
  // an index-linked group (Andhra Pradesh) adds its own VDA, worked out from the index points.
  const addsVda = (g: EmploymentGroup) => Boolean(schedule.vda && !g.unit);
  type Row = NonNullable<EmploymentGroup["rows"]>[number];
  const amount = (g: EmploymentGroup, r: Row, j: number) => employmentFigure(schedule, g, r, j);
  const figure = (g: EmploymentGroup, r: Row, j: number) => (addsVda(g) || g.linkedTo ? formatRupees(amount(g, r, j)) : formatRupeesAsPrinted(amount(g, r, j)));
  const count = schedule.groups.reduce((n, g) => n + g.employments.length, 0);
  /** "Basic wage plus VDA: 1,433 points (1,958 − 525) at ₹6.40 a point." */
  const pointsLine = (g: EmploymentGroup) => {
    const points = vdaPoints(schedule, g);
    const current = currentIndex(schedule, g);
    const rate = g.linkedTo!.perPoint;
    return s.plusPoints(points.toLocaleString("en-IN"), current.toLocaleString("en-IN"), g.linkedTo!.base.toLocaleString("en-IN"), rate ? formatRupeesAsPrinted(rate) : null);
  };
  // Andhra Pradesh splits one notification (beedi making) over several groups: count notifications, not groups.
  const notifications = new Set(schedule.groups.map((g) => `${g.number}|${g.date}`)).size;
  // Karnataka's copy writes its own: one notification with a VDA for most rows, earlier notifications with their own for the rest.
  const intro = own ?? (cpi ? s.introIndex(state.name, notifications, formatDate(cpi.effectiveFrom)) : schedule.vda && vda ? s.intro(state.name, count, vda, formatDate(schedule.vda.effectiveFrom)) : s.introOneRate(state.name));
  const place = (g: EmploymentGroup) => (first!.includes(g.id) ? first!.indexOf(g.id) : g.rows?.length ? 10 : g.table || g.allowance ? 11 : 12);
  const groups = first ? [...schedule.groups].sort((a, b) => place(a) - place(b)) : schedule.groups;
  return (
    <Section id="employments" className="pt-0 pb-12 sm:pb-14 lg:pb-16">
      <div className="wage-split">
        <h2 className="wage-h2">{s.heading}</h2>
        <div>
          <p className="wage-emp-intro">{intro}</p>
          <EmploymentFinder label={s.find} hint={s.findHint(schedule.groups.flatMap((g) => g.employments))} noMatch={COVERS_EVERY_BUSINESS.has(state.state) ? s.noMatchAllCovered(state.name) : s.noMatch} found={s.found} jobsOnly={s.jobsOnly} {...(first ? { first: 6 as const, showAll: s.showAll(count) } : {})}>
            <ul className="wage-emp-list">
              {groups.map((g) => {
                const table = g.table ? state.tables.find((t) => t.id === g.table) : undefined;
                const source = g.source ? sourceById(state, g.source) : undefined;
                const date = formatDate(g.date);
                // The summary's "from" figure: the lowest in the group's own unit; rows paid by another unit (a day among monthly rates) only when every row is.
                const own = g.rows?.some((r) => !r.unit) ? g.rows.filter((r) => !r.unit) : (g.rows ?? []);
                const figures = own.flatMap((r) => r.values.map((_, j) => ({ r, j, v: amount(g, r, j) })));
                const low = figures.length ? figures.reduce((a, b) => (b.v < a.v ? b : a)) : null;
                const lowest = low ? low.v : null;
                const lowUnit = low?.r.unit ?? g.unit;
                const summary =
                  low && lowest !== null
                    ? figures.length === 1
                      ? s.only(figure(g, low.r, low.j), lowUnit)
                      : s.from(figure(g, low.r, low.j), lowUnit)
                    : g.allowance
                      ? s.allowance(g.allowance.label, formatRupees(g.allowance.amount))
                      : table
                        ? s.inTable
                        : s.notOnline;
                const columns = g.columns ?? [{ name: g.unit ?? s.perMonth }];
                const names = g.employments.join(", ");
                // Rates-first pages name three and count the rest; the row opens to all of them.
                const short = first && !g.title && g.employments.length > 4 ? s.andMore(g.employments.slice(0, 3).join(", "), g.employments.length - 3) : undefined;
                return (
                  <li key={g.id} data-names={g.employments.join("\n")} data-jobs={g.rows?.map((r) => r.label).join(" ")}>
                    <details className="wage-emp">
                      <summary>
                        <span className="wage-emp-name">{g.title ?? short ?? names}</span>
                        {g.quashed ? (
                          <span className="wage-emp-rate is-warning">{s.quashedSummary}</span>
                        ) : (
                          <span className={lowest === null && !g.allowance ? "wage-emp-rate is-quiet" : "wage-emp-rate"}>{summary}</span>
                        )}
                      </summary>
                      <div className="wage-emp-body">
                        {(g.title || short) && <p className="wage-emp-names">{names}.</p>}
                        {g.quashed && (
                          <p className="wage-note is-warning" role="note">
                            <strong>{s.quashedLead}</strong> {s.quashed(formatDate(g.quashed.on), g.quashed.court, g.quashed.upheld)} {g.quashed.meanwhile} {s.quashedRates}
                            {g.quashed.link && (
                              <>
                                {" "}
                                <a href={g.quashed.link} className="wage-inline-link">
                                  {s.judgment}
                                </a>
                                .
                              </>
                            )}
                          </p>
                        )}
                        {g.restored && (
                          <p className="wage-note is-restored" role="note">
                            <strong>{s.restoredLead}</strong> {s.restored(formatDate(g.restored.on), g.restored.court, g.restored.replaced, `${g.number} of ${date}`)}
                            {g.restored.link && (
                              <>
                                {" "}
                                <a href={g.restored.link} className="wage-inline-link">
                                  {s.judgment}
                                </a>
                                .
                              </>
                            )}
                          </p>
                        )}
                        {g.rows && (
                          <div className="wage-table-scroll">
                            <table className="wage-table is-compact">
                              <caption className="sr-only">
                                {g.linkedTo && cpi
                                  ? s.captionIndex(g.title ?? names, inPhrase(state), formatDate(cpi.effectiveFrom))
                                  : addsVda(g) && vda
                                    ? s.caption(g.title ?? names, inPhrase(state), vda)
                                    : s.captionStated(g.title ?? names, inPhrase(state), g.unit ?? s.perMonth)}
                              </caption>
                              <thead>
                                <tr>
                                  <th scope="col">{g.unit ? s.work : x.table.skill}</th>
                                  {columns.map((c) => (
                                    <th scope="col" key={c.name}>
                                      {c.name}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {g.rows.map((r, i) => {
                                  const heading = r.group && r.group !== g.rows?.[i - 1]?.group ? r.group : null;
                                  return (
                                    <Fragment key={i}>
                                      {heading && (
                                        <tr className="zone-row">
                                          <th scope="rowgroup" colSpan={columns.length + 1}>
                                            {heading}
                                          </th>
                                        </tr>
                                      )}
                                      <tr>
                                        <th scope="row">
                                          {r.label}
                                          {r.unit && <span className="wage-emp-unit">{r.unit.toLowerCase()}</span>}
                                        </th>
                                        {r.values.map((_, j) => (
                                          <td key={j}>{figure(g, r, j)}</td>
                                        ))}
                                      </tr>
                                    </Fragment>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        )}
                        {g.columns?.some((c) => c.areas) && (
                          <dl className="wage-zones">
                            {g.columns.map((c) => (
                              <div key={c.name}>
                                <dt>{c.name}</dt>
                                <dd>{c.areas}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {table && (
                          <p className="wage-note">
                            {s.seeTable}{" "}
                            <a href={`#${table.id}`} className="wage-inline-link">
                              {table.title}
                            </a>
                            .
                          </p>
                        )}
                        {g.unpublished && !g.allowance && !g.note && vda && <p className="wage-note">{s.unpublished(g.number, date, vda)}</p>}
                        {g.note && <p className="wage-note">{g.note}</p>}
                        {g.rows && (
                          <p className="wage-source">
                            {addsVda(g) && vda ? `${s.plusVda(vda)} ` : ""}
                            {g.linkedTo && cpi ? `${pointsLine(g)} ` : ""}
                            {s.notification(g.number, date, source?.number === g.number ? source.kind : undefined)}.{" "}
                            {source && (
                              <a href={source.copy ?? source.url} hrefLang={langTag(source.language)}>
                                {x.file(fileKind(source.url), source.language, source.copyKb ? formatSize(source.copyKb) : source.sizeKb ? formatSize(source.sizeKb) : null)}
                              </a>
                            )}
                          </p>
                        )}
                      </div>
                    </details>
                  </li>
                );
              })}
            </ul>
          </EmploymentFinder>
        </div>
      </div>
    </Section>
  );
}

const hostOf = (url: string) => new URL(url).host.replace(/^www\./, "");
/**
 * The language of a source document, for its link's hrefLang. Not lang: the
 * link text is our English title, so lang="hi-IN" made screen readers read
 * English in a Hindi voice.
 */
const langTag = (language: "en" | "hi" | "kn" | "te" | "gu") => ({ en: "en-IN", hi: "hi-IN", kn: "kn-IN", te: "te-IN", gu: "gu-IN" })[language];
/** A title quoted in the document's own script (some UP orders keep their Hindi title): it gets the document's lang too. */
const inOwnScript = (title: string) => /[\u0900-\u0DFF]/.test(title);
/** "PDF" or "Excel": Andhra Pradesh's department publishes its wage tables as spreadsheets. */
const fileKind = (url: string) => (/\.xlsx?(?:$|[?#])/i.test(url) ? "xls" : "pdf");

/**
 * An order number that breaks only after a slash, never at a hyphen, so it is
 * copied whole. Some "numbers" are a citation in words ("Punjab Act 17 of
 * 1965, Labour Department copy with..."): a part with spaces wraps normally,
 * or it ran off a phone screen.
 */
function OrderNumber({ value }: { value: string }) {
  const parts = value.split("/");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i} className={/\s/.test(part) || part.length > 20 ? undefined : "whitespace-nowrap"}>
          {/* A long run with no slash (Gujarat's "KHR-2023-27-LVD-…", 41 characters) may break after a hyphen. */}
          {part.length > 20 && !/\s/.test(part) ? part.split(/(?<=-)/).map((bit, j) => <Fragment key={j}>{j > 0 && <wbr />}{bit}</Fragment>) : part}
          {i < parts.length - 1 && "/"}
          {i < parts.length - 1 && <wbr />}
        </span>
      ))}
    </>
  );
}

/** The dark band with two doors: the one ending of every wage page. */
/** The state's other topics, then the wages of nearby states. */
function StateLinks({ slug }: { slug: WageStateSlug }) {
  const path = wageStatePath(slug);
  const links = stateTopicLinks(slug, path);
  return (
    <>
      {links.length > 0 && (
        <p className="method-back">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-link">
              {slug === "central" ? "Central government holidays" : `${l.label} in ${stateName(slug)}`} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </p>
      )}
      <NearbyStates path={path} />
    </>
  );
}

export function Doors({ doors }: { doors: WageDoor[] }) {
  return (
    <section className="wage-doors" data-header-theme="dark">
      <div className="site-shell wage-doors-inner">
        {doors.map((d) => (
          <div key={d.eyebrow + d.heading}>
            <p className="eyebrow">{d.eyebrow}</p>
            <h2>{d.heading}</h2>
            <p>{d.text}</p>
            {d.external ? (
              <a href={d.link.href} className="light-link">
                {d.link.label} <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            ) : (
              <Link href={d.link.href} className="light-link">
                {d.link.label} <ArrowRight size={19} aria-hidden="true" />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * "Looking for work? Jobs in Haridwar →": one quiet line under the H1 of a
 * wage page, for the workers among its readers. A link, not a banner; the
 * doors at the foot say more. Same style as the line above it.
 */
function JobsLine({ link }: { link: { href: string; label: string } }) {
  return (
    <p className="wage-checked">
      {x.lookingForWork}{" "}
      <Link href={link.href}>
        {link.label}<ArrowRight size={16} aria-hidden="true" />
      </Link>
    </p>
  );
}

/**
 * Questions, with the first mention of EPF, ESIC, Professional Tax or the
 * Labour Welfare Fund in the answers linked to its page (never the page's
 * own topic: `self` is the page's path).
 */
export function Faqs({ faqs, self, children }: { faqs: { question: string; answer: string }[]; self?: string; children?: React.ReactNode }) {
  const used = new Set<string>(self ? [self] : []);
  const answer = (text: string) =>
    topicParts(text).map((part, i) => {
      if (!part.href || used.has(part.href.split("#")[0])) return part.text;
      used.add(part.href.split("#")[0]);
      return (
        <Link key={i} href={part.href} className="wage-inline-link">
          {part.text}
        </Link>
      );
    });
  return (
    <Section id="questions" variant="subtle">
      <div className="wage-split">
        <h2 className="wage-h2">{x.sections.questions}</h2>
        <div className="faq-prose">
          {faqs.map((f) => (
            <div key={f.question}>
              <h3>{f.question}</h3>
              <p>{answer(f.answer)}</p>
            </div>
          ))}
          {children}
        </div>
      </div>
    </Section>
  );
}

/** "Professional Tax is not levied in Delhi.", with Professional Tax linking to its page. */
function NotLevied({ text }: { text?: string }) {
  const href = referenceHref("pt");
  if (!text || !href || !text.startsWith("Professional Tax")) return <>{text}</>;
  return (
    <>
      <Link href={href} className="wage-inline-link">
        Professional Tax
      </Link>
      {text.slice("Professional Tax".length)}
    </>
  );
}

/**
 * Where the notification stands in court (Karnataka), with the rates it
 * replaced closed underneath: an employer weighing arrears needs both.
 * The earlier rates are the headline table's history, in that schedule's
 * own zones.
 */
function Standing({ state, standing }: { state: WageState; standing: NonNullable<WageStateCopy["standing"]> }) {
  const table = state.tables.find((t) => t.headline) ?? state.tables[0];
  const earlier = state.history.filter((h) => h.table === table.id).sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom));
  return (
    <Section id="court" className="pt-12 sm:pt-14 lg:pt-16">
      <div className="wage-split">
        <h2 className="wage-h2">{standing.heading}</h2>
        <div className="wage-prose">
          {standing.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      {earlier.map((h) => {
        const zones = h.zones ?? table.zones;
        const skills = [...new Set(h.rates.map((r) => r.skill))];
        const rateOf = (zone: string, skill: Skill) => h.rates.find((r) => r.zone === zone && r.skill === skill);
        const s = sourceById(state, h.source);
        return (
          <details key={h.effectiveFrom} className="wage-more is-section">
            <summary>{standing.earlier}</summary>
            <div className="wage-table-scroll">
              <table className="wage-table is-matrix">
                <caption className="sr-only">{`${standing.earlier}, ${formatDate(h.effectiveFrom)} to ${formatDate(h.effectiveTo)}`}</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      {x.table.skill}
                      <span className="wage-th-unit">{x.table.units}</span>
                    </th>
                    {zones.map((z) => (
                      <th scope="col" key={z.id}>
                        {z.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {skills.map((skill) => (
                    <tr key={skill} className={skill === "unskilled" ? "is-headline" : undefined}>
                      <th scope="row">{SKILLS[skill]}</th>
                      {zones.map((z) => {
                        const r = rateOf(z.id, skill);
                        return (
                          <td key={z.id}>
                            {r ? <strong>{formatRupees(r.monthly)}</strong> : <span className="wage-none">{x.table.notSet}</span>}
                            {r?.daily !== undefined && <span className="wage-day">{formatRupees(r.daily)}</span>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {h.note && <p className="wage-note">{h.note}</p>}
            <p className="wage-source">
              {formatDate(h.effectiveFrom)} to {formatDate(h.effectiveTo)}. {x.sourceKind(s.kind)} No. {s.number}, {formatDate(s.date)}.
            </p>
          </details>
        );
      })}
    </Section>
  );
}

/** A due's working details: when, on whom, under which rule; behind one line where a label is given. */
function Explain({ items, label }: { items: readonly (readonly [string, string])[]; label?: string }) {
  const list = (
    <dl>
      {items.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
  if (!label) return list;
  return (
    <details className="wage-more">
      <summary>{label}</summary>
      {list}
    </details>
  );
}

/**
 * What an employer owes in the state beyond the wage: the due dates as one
 * strip, then who pays what for the contributions, one note and one line on
 * compliance help.
 */
function Dues({ slug, name, fold = false }: { slug: WageStateSlug; name: string; /** A row's working details wait behind one line. */ fold?: boolean }) {
  const dues = employerDues[slug];
  if (!dues) return null;
  return (
    <Section id="employer-dues" className="pt-12 sm:pt-14 lg:pt-16">
      <h2 className="wage-h2">{x.dues.heading(name)}</h2>
      <ol className="dues-strip">
        {dues.deadlines.map((d) => (
          <li key={d.what}>
            <strong>{d.when}</strong>
            <small>{d.detail}</small>
            <span>{d.what}</span>
          </li>
        ))}
      </ol>
      <div className="wage-table-scroll">
        <table className="wage-table dues-table">
          <caption className="sr-only">{x.dues.caption(name)}</caption>
          <thead>
            <tr>
              <th scope="col">{x.dues.what}</th>
              <th scope="col">{x.dues.worker}</th>
              <th scope="col">{x.dues.employer}</th>
            </tr>
          </thead>
          <tbody>
            {dues.rows.map((r) => (
              <Fragment key={r.name}>
                <tr className={r.explain ? "has-explain" : undefined}>
                  <th scope="row">
                    {/* Each topic links to its page, the one home for it (18 Oct 2026). */}
                    {r.topic && referenceHref(r.topic, slug) ? (
                      <Link href={referenceHref(r.topic, slug)!} className="dues-name-link">
                        {r.name}
                      </Link>
                    ) : (
                      r.name
                    )}
                    <small>{r.applies}</small>
                  </th>
                  <td data-label={x.dues.worker}>{r.worker}</td>
                  <td data-label={x.dues.employer}>{r.employer}</td>
                </tr>
                {r.explain && (
                  <tr className="dues-explain">
                    <td colSpan={3}>
                      <Explain items={r.explain} label={fold ? x.dues.more(r.name) : undefined} />
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="wage-note">
        <NotLevied text={dues.notLevied} /> {duesNote}
      </p>
      <p className="wage-note">
        {x.dues.help}{" "}
        <Link href={complianceHelpFor(slug).href} className="wage-inline-link">
          {complianceHelpFor(slug).label}<ArrowRight size={16} aria-hidden="true" />
        </Link>
      </p>
    </Section>
  );
}

/**
 * "Where do you work?" for a state with more than one table: radio buttons
 * that show one table at a time (CSS :has, globals.css "Wage table
 * chooser"). Both tables stay in the HTML; without :has both show.
 */
function TableChooser({ state, which, rule = true }: { state: WageState; which: NonNullable<WageStateCopy["whichTable"]>; rule?: boolean }) {
  return (
    <fieldset className="wage-pick">
      <legend>{which.legend ?? x.table.which}</legend>
      <div>
        {state.tables.map((table, i) => (
          <label key={table.id}>
            <input type="radio" name={`${state.state}-table`} value={table.id} defaultChecked={i === 0} />
            <span>{which.labels[table.id] ?? table.title}</span>
          </label>
        ))}
      </div>
      {rule && <p>{which.rule}</p>}
    </fieldset>
  );
}


/**
 * Prose sections between the rates and the employer dues, where a page needs
 * more than its two questions (the central sphere: who it covers, what the
 * Code on Wages changed, paying wages). Links show once their page is live.
 */
function CopySections({ sections }: { sections: NonNullable<WageStateCopy["sections"]> }) {
  return (
    <>
      {sections.map((section) => {
        const links = (section.links ?? []).filter((l) => linkable(l.href, "en-IN"));
        return (
          <Section key={section.id} id={section.id} className="pt-12 sm:pt-14 lg:pt-16">
            <div className="wage-split">
              <h2 className="wage-h2">{section.heading}</h2>
              <div className="wage-prose">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {links.length > 0 && (
                  <p>
                    {links.map((l, i) => (
                      <Fragment key={l.href}>
                        {i > 0 && " "}
                        <Link href={l.href} className="wage-inline-link">
                          {l.label}<ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </Fragment>
                    ))}
                  </p>
                )}
              </div>
            </div>
          </Section>
        );
      })}
    </>
  );
}

// ── State page ──────────────────────────────────────────────────────────────

/**
 * The rates-first layout (owner, 22 Dec 2026), on trial on one state: the
 * table shares a phone's first screen, the cost of a worker and the alert
 * stand beside it, and the long lists open on demand.
 * The ids are the six employments on show before "Show all": the ones most
 * businesses fall under.
 */
const RATES_FIRST: Partial<Record<WageStateSlug, readonly string[]>> = {
  uttarakhand: ["shops", "hotels", "construction", "stone-bakery-cold-storage", "schools", "transport"],
};

export async function WageStatePage({ slug }: { slug: WageStateSlug }) {
  const { state, t } = stateOrThrow(slug, await checkedWageStates());
  const today = todayIso();
  const { year, month } = titleDate(state, today);
  const still = stillApplies(state, today);
  const doors = stateDoors(slug, state.name, t.labourDepartment);
  const jobs = stateJobsLink(slug);
  const citation = wageStateCitation(state);
  const firstEmployments = RATES_FIRST[slug];
  const lean = Boolean(firstEmployments);
  return (
    <>
      <CitationLinks url={citation.url} />
      <JsonLd data={wageStateSchema(state, { name: t.title(year, month), description: t.description, url: localePath(wageStatePath(slug), "en-IN") }, citation, wageDownloads(state))} />
      <JsonLd data={faqSchema(t.faqs)} />
      <PageHero
        crumbs={<Breadcrumbs path={wageStatePath(slug)} locale="en-IN" name={state.name} />}
        title={x.stateHeading(t.headingPlace ?? state.name, month ?? year)}
        lede={still && !lean ? `${t.answer} ${still}` : t.answer}
        footnote={
          lean ? undefined : (
            <>
              <CheckedLine state={state} today={today} />
              {jobs && <JobsLine link={jobs} />}
            </>
          )
        }
        compact={lean}
        className={lean ? HERO_COMPACT : HERO_TIGHT}
      />
      {/* The rates straight under the answer; the hero already says whose they are. */}
      <Section id="rates" className={lean ? "wage-lean pb-14 sm:pb-16 lg:pb-20" : "pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16"}>
        <h2 className="sr-only">{x.sections.rates(inPhrase(state))}</h2>
        <div className={lean ? "wage-lean-grid" : undefined}>
          <div className="wage-picker">
            {t.whichTable && <TableChooser state={state} which={t.whichTable} rule={!lean} />}
            <div className="wage-tables">
              {state.tables.map((table) => (
                <RateTable key={table.id} state={state} table={table} note={t.tableNotes?.[table.id]} quiet={lean && Boolean(t.whichTable)} />
              ))}
            </div>
            {lean && (
              <div className="wage-lean-foot">
                {(t.whichTable || still) && <p className="wage-checked">{[t.whichTable?.rule, still].filter(Boolean).join(" ")}</p>}
                <CheckedLine state={state} today={today} />
                {jobs && <JobsLine link={jobs} />}
              </div>
            )}
          </div>
          {lean && (
            <aside className="wage-lean-aside">
              <WorkerCostLine slug={slug} />
              <RateAlertSignup state={slug} name={state.name} phrase={state.phrase} />
            </aside>
          )}
        </div>
        {t.note && (
          <p className="wage-note">
            {t.note.text}{" "}
            <Link href={t.note.link.href} className="wage-inline-link">
              {t.note.link.label}<ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        )}
        {t.also && linkable(t.also.link.href, "en-IN") && (
          <p className="wage-note">
            {t.also.text}{" "}
            <Link href={t.also.link.href} className="wage-inline-link">
              {t.also.link.label}<ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        )}
        {/* The one thing the page asks of its readers: an email when these rates change. */}
        {!lean && <RateAlertSignup state={slug} name={state.name} phrase={state.phrase} />}
      </Section>
      {/* The step from the rates to a crew: what one worker costs on them (10 Dec 2026). */}
      {!lean && <WorkerCostFigure slug={slug} place={`in ${inPhrase(state)}`} />}
      <EmploymentSchedule state={state} intro={t.scheduleIntro} first={firstEmployments} />
      {t.standing && <Standing state={state} standing={t.standing} />}
      {t.sections && <CopySections sections={t.sections} />}
      <Dues slug={slug} name={inPhrase(state)} fold={lean} />
      <Faqs faqs={t.faqs}>
        <StateLinks slug={slug} />
        <Documents state={state} slug={slug} citation={citation} />
      </Faqs>
      <Doors doors={doors} />
    </>
  );
}

// ── Hub ─────────────────────────────────────────────────────────────────────

/** "₹12,356" or "₹12,356–₹13,690" for one skill across the headline table's zones; a phone breaks it after the dash. */
function skillRange(table: WageTable, skill: Skill) {
  // By level: the central sphere's "Skilled/Clerical" is its skilled column (SKILL_LEVEL).
  const monthly = table.rates.filter((r) => atLevel(r.skill, skill)).map((r) => r.monthly);
  if (!monthly.length) return "–";
  const [low, high] = [Math.min(...monthly), Math.max(...monthly)];
  if (low === high) return formatRupees(low);
  return (
    <>
      {formatRupees(low)}–<wbr />
      {formatRupees(high)}
    </>
  );
}

export async function WageHubPage({ locale = "en-IN" }: { locale?: Locale }) {
  const all = await checkedWageStates();
  if (locale === "hi-IN") return <WageHubPageHi all={all} />;
  const today = todayIso();
  const states = listedStates(all);
  const year = hubYear(states, today);
  const headlines = states.map((s) => ({ state: s, ...headlineRate(s) }));
  // The range is across the states: the central sphere's rates are for its own establishments, not a state's floor.
  const inStates = headlines.filter((h) => !isCentralSphere(h.state));
  const lowest = [...inStates].sort((a, b) => a.low.monthly - b.low.monthly)[0];
  const highest = [...inStates].sort((a, b) => b.high.monthly - a.high.monthly)[0];
  const lede = wageHubCopy.lede(`${formatRupees(lowest.low.monthly)} a month in ${lowest.state.name}`, `${formatRupees(highest.high.monthly)} in ${highest.state.name}`, states.some(isCentralSphere));
  const lastChecked = states.map((s) => s.checked.on).sort()[0];
  const data = wageHubDownloads();
  return (
    <>
      <JsonLd
        data={wageHubSchema({
          name: wageHubCopy.title(year),
          description: wageHubCopy.description(states),
          url: localePath(WAGE_HUB_PATH, "en-IN"),
          dateModified: lastChecked,
          reviewed: states.every((s) => s.checked.by),
          states: states.map((s) => ({ name: `Minimum wages in ${inPhrase(s)}`, url: wageStatePath(s.state), place: inPhrase(s) })),
          citation: wageHubCitation(states),
          downloads: data,
        })}
      />
      <PageHero crumbs={<Breadcrumbs path={WAGE_HUB_PATH} locale="en-IN" name={x.minimumWages} />} title={wageHubCopy.heading(year)} lede={lede} footnote={<JobsLine link={{ href: "/jobs", label: x.seeJobs }} />} className={HERO_TIGHT} />
      {/* The table right under the answer: no second heading, no gap to scroll past. */}
      <Section id="states" className="pt-6 sm:pt-10 lg:pt-12">
        <div className="wage-table-scroll">
          <table className="wage-table is-index">
            <caption className="sr-only">Monthly minimum wages by state and skill level, in rupees</caption>
            <thead>
              <tr>
                <th scope="col">{x.hub.state}</th>
                <th scope="col">
                  {x.hub.unskilled} <span className="wage-th-unit">{x.hub.perMonth}</span>
                </th>
                {/* Phones show unskilled and skilled: four figure columns overran 350px by 48px. */}
                <th scope="col" className="col-split">{x.hub.semiSkilled}</th>
                <th scope="col">{x.hub.skilled}</th>
                <th scope="col" className="col-split">{x.hub.inForce}</th>
              </tr>
            </thead>
            <tbody>
              {headlines.map(({ state, table }) => {
                const stale = wageStatus(state, today).stale;
                const change = wageHubCopy.lastChange[state.state]?.(state);
                // Only what changes the reading of the row: UP's categories, or a stale rate.
                // Zones by their own name: the central sphere's areas, Gujarat's zones, else district categories.
                const zones = table.zones.length > 1 && (({ area: x.hub.byArea, zone: x.hub.byZone }) as Record<string, string>)[zoneTerm(state)];
                const note = [table.zones.length > 1 && (zones || x.hub.byCategory), stale && x.hub.mayBeRevised].filter(Boolean).join(" · ");
                return (
                  <tr key={state.state} className="wage-row">
                    <th scope="row">
                      <Link href={wageStatePath(state.state)} className="wage-row-link">
                        {state.name} <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                      {note && <span className="wage-row-note">{note}</span>}
                    </th>
                    <td>
                      <strong>{skillRange(table, "unskilled")}</strong>
                    </td>
                    <td className="col-split">{skillRange(table, "semi-skilled")}</td>
                    <td>{skillRange(table, "skilled")}</td>
                    <td className="col-split">
                      {formatShortDate(table.effectiveFrom)}
                      {change && <span className="wage-change">{change}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="wage-note">
          {states.some(isCentralSphere) ? x.hub.checkedWithCentre : x.hub.checked}{" "}
          {linkable(WAGE_VDA_PATH, "en-IN") && (
            <>
              <Link href={WAGE_VDA_PATH} className="wage-inline-link">
                {x.hub.vda}<ArrowRight size={16} aria-hidden="true" />
              </Link>{" "}
            </>
          )}
          <Link href={EDITORIAL_HREF} className="wage-inline-link">
            {x.howWeCheck}<ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
        {/* The data behind the table, for software and assistants: one quiet line, no banner. */}
        <p className="wage-note">
          {x.hub.data.lead}{" "}
          <a href={data.json} className="wage-inline-link">
            JSON
          </a>{" "}
          {x.hub.data.or}{" "}
          <a href={data.csv} className="wage-inline-link">
            CSV
          </a>
          {x.hub.data.and}{" "}
          <a href={data.atom} className="wage-inline-link">
            {x.hub.data.feed}
          </a>
          .
        </p>
      </Section>
      <Doors doors={[wageDoors.jobsAll, wageDoors.business]} />
    </>
  );
}

// ── Hindi hub (in review) ───────────────────────────────────────────────────

function WageHubPageHi({ all }: { all: readonly WageState[] }) {
  const today = todayIso();
  const states = listedStates(all).filter((s) => WAGE_HUB_HI[s.state]);
  const year = hubYear(listedStates(all), today);
  const h = wageHubHi;
  const lastChecked = states.map((s) => s.checked.on).sort()[0];
  const overdue = states.some((s) => !wageStatus(s, today).stale && unpublishedRevisions(s, today).length);
  return (
    <>
      <JsonLd data={webPageSchema({ name: h.title(year), description: h.description(states), url: localePath(WAGE_HUB_PATH, "hi-IN"), inLanguage: "hi-IN" })} />
      <PageHero
        crumbs={<Breadcrumbs path={WAGE_HUB_PATH} locale="hi-IN" name="न्यूनतम मज़दूरी" />}
        title={h.heading(year)}
        lede={h.lede}
        footnote={
          <p className="wage-checked">
            {h.jobsLine.before}{" "}
            <Link href={h.jobsLine.href}>
              {h.jobsLine.label}<ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        }
        className={HERO_TIGHT}
      />
      {overdue && (
        <div className="wage-notice">
          <div className="site-shell">
            <p>{h.overdue}</p>
          </div>
        </div>
      )}
      <Section id="states">
        <div className="wage-tables is-hindi">
          {states.map((state) => {
            const hi = WAGE_HUB_HI[state.state]!;
            const table = state.tables.find((t) => t.id === hi.table)!;
            const single = hi.zones.length === 1;
            const stale = wageStatus(state, today).stale;
            const rateOf = (zone: string, skill: Skill) => table.rates.find((r) => r.zone === zone && r.skill === skill)!;
            return (
              <div key={state.state} className="wage-table-block" id={state.state}>
                <h2>{hi.name}</h2>
                <p className="wage-applies">
                  {h.inForce(formatDateHi(table.effectiveFrom))} {stale && h.stale}
                </p>
                <div className="wage-table-scroll">
                  <table className="wage-table">
                    <caption className="sr-only">{`${hi.name}: न्यूनतम मज़दूरी, रुपये में`}</caption>
                    <thead>
                      <tr>
                        <th scope="col">{h.table.skill}</th>
                        {single ? (
                          <>
                            <th scope="col">{h.table.month}</th>
                            <th scope="col">{h.table.day}</th>
                          </>
                        ) : (
                          hi.zones.map((z) => (
                            <th key={z.id} scope="col">
                              {z.name}
                            </th>
                          ))
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {hi.skills.map((skill) => (
                        <tr key={skill}>
                          <th scope="row">{SKILLS_HI[skill]}</th>
                          {single ? (
                            <>
                              <td>
                                <strong>{formatRupees(rateOf(hi.zones[0].id, skill).monthly)}</strong>
                              </td>
                              <td>{rateOf(hi.zones[0].id, skill).daily === null ? h.table.notSet : formatRupees(rateOf(hi.zones[0].id, skill).daily!)}</td>
                            </>
                          ) : (
                            hi.zones.map((z) => (
                              <td key={z.id}>
                                <strong>{formatRupees(rateOf(z.id, skill).monthly)}</strong>
                              </td>
                            ))
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="wage-note">{hi.key(state)}</p>
              </div>
            );
          })}
        </div>
      </Section>
      <Section id="paid-less" variant="subtle">
        <div className="wage-split">
          <h2 className="wage-h2">{h.paidLess.heading}</h2>
          <div className="wage-prose">
            <ul className="jobs-work guide-rows">
              {h.paidLess.rows.map((row) => (
                <li key={row.title}>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </li>
              ))}
            </ul>
            <ul className="wage-state-links is-plain">
              {states.map((s) => {
                const dept = WAGE_HUB_HI[s.state]!.department;
                return (
                  <li key={s.state}>
                    <a href={dept.href}>
                      {dept.label} <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>
      <Section className="wage-hi-foot">
        <p className="wage-note">
          {h.checked(formatDateHi(lastChecked))}{" "}
          <Link href={EDITORIAL_HREF} className="wage-inline-link">
            {h.howWeCheck}<ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </Section>
    </>
  );
}
