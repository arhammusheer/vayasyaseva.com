import Link from "@/components/i18n/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { Doors, Faqs, HERO_TIGHT } from "@/components/pages/minimum-wages";
import { COMPLIANCE_HELP } from "@/content/compliance";
import { lwfCopy as l, lwfNoFundList, lwfStamp, stateFunds, type StateFund } from "@/content/pages/labour-welfare-fund";
import { wageDoors, wageUi } from "@/content/pages/minimum-wages";
import { linkable } from "@/content/registry";
import { LWF_PATH, LWF_STATE_SLUGS, WAGE_HUB_PATH, WAGE_STATE_SLUGS, lwfStatePath, wageStatePath, type LwfStateSlug, type WageStateSlug } from "@/content/registry/identifiers";
import { formatDate } from "@/content/wages";
import { JsonLd, faqSchema, webPageSchema } from "@/lib/structured-data";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { Phrase, wordy } from "@/components/reference/primitives";

/**
 * /labour-welfare-fund: the Labour Welfare Fund of every state the wage
 * pages cover, from the employer dues in src/content/statutory.ts. One
 * table to compare, then a short section for each state without a page of
 * its own, with the cited documents. A state with its own page has no
 * section here (22 Dec 2026): the hub's sections were taking "labour
 * welfare fund <state>" searches from the state pages.
 */

export function lwfMetadata() {
  return pageMetadata({
    title: l.title,
    description: l.description(stateFunds().map((f) => f.name)),
    alternates: { canonical: localePath(LWF_PATH, "en-IN") },
    locale: "en-IN",
  });
}

/** "₹50 a year", or the U.P. Act's "Nothing" spelled out as no regular contribution. */
const share = (f: StateFund, value: string) => (f.noContribution && value === "Nothing" ? "No contribution" : value);

/** The state's own page, where it has one and it is published. */
function statePage(slug: string) {
  if (!(LWF_STATE_SLUGS as readonly string[]).includes(slug)) return undefined;
  const path = lwfStatePath(slug as LwfStateSlug);
  return linkable(path, "en-IN") ? path : undefined;
}

/**
 * One state under its own heading (for "labour welfare fund <state>"
 * searches). The table above already gives who it covers, both shares and
 * when it is due, so the section adds only what the table can't: the
 * state's extra notes, its cited documents and its two links on one row.
 */
function StateSection({ fund }: { fund: StateFund }) {
  const { row, due } = fund;
  const wagePage = (WAGE_STATE_SLUGS as readonly string[]).includes(fund.slug) ? wageStatePath(fund.slug as WageStateSlug) : undefined;
  const full = statePage(fund.slug);
  // "When" is in the table's due column where the state has a due date.
  const extras = row.explain?.filter(([label]) => !(due && label === "When")) ?? [];
  return (
    <section id={fund.slug} className="wage-split lwf-state">
      <h2 className="wage-h2">{l.state.heading(fund.name)}</h2>
      <div className="wage-prose">
        {extras.length > 0 && (
          <dl className="lwf-facts">
            {extras.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="wage-source">
          {l.state.sources}:{" "}
          {fund.sources.map((s, i) => (
            <span key={s.id}>
              {i > 0 && "; "}
              <a href={s.url} className="wage-inline-link" rel="noopener">
                {s.title}
              </a>{" "}
              ({s.number}, {formatDate(s.date)})
            </span>
          ))}
          .
        </p>
        <p className="link-row">
          {full && (
            <Link href={full} className="text-link">
              {l.state.full(fund.name)} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
          {wagePage && linkable(wagePage, "en-IN") && (
            <Link href={wagePage} className="text-link">
              {l.state.wages(fund.name)} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </p>
      </div>
    </section>
  );
}

export function LabourWelfareFundPage() {
  const funds = stateFunds();
  const names = funds.map((f) => f.name);
  const faqs = l.faqs(funds);
  const pageless = funds.filter((f) => !statePage(f.slug));
  return (
    <>
      <JsonLd data={webPageSchema({ name: l.title, description: l.description(names), url: localePath(LWF_PATH, "en-IN") })} />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        crumbs={<Breadcrumbs path={LWF_PATH} locale="en-IN" name={l.breadcrumb} />}
        title={l.heading}
        lede={l.lede(names, funds.filter((f) => f.noContribution).map((f) => f.name))}
        className={HERO_TIGHT}
      />
      <Section id="states" className="pt-6 sm:pt-10 lg:pt-12">
        <div className="wage-table-scroll">
          <table className="wage-table is-index lwf-table">
            <caption className="sr-only">{l.table.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{l.table.state}</th>
                <th scope="col">{l.table.worker}</th>
                <th scope="col">{l.table.employer}</th>
                <th scope="col" className="col-split">{l.table.covers}</th>
                <th scope="col" className="col-split">{l.table.due}</th>
              </tr>
            </thead>
            <tbody>
              {funds.map((f) => (
                <tr key={f.slug} className="wage-row">
                  <th scope="row">
                    {statePage(f.slug) ? (
                      <Link href={statePage(f.slug)!} className="wage-row-link">
                        <span className="sr-only">Labour Welfare Fund in </span>
                        {f.name} <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    ) : (
                      <a href={`#${f.slug}`} className="wage-row-link">
                        {f.name} <ArrowRight size={18} aria-hidden="true" />
                      </a>
                    )}
                    {/* Phones drop the last two columns: who it covers and when, under the name. */}
                    <span className="wage-phone-note">
                      {f.row.applies}
                      {f.due ? `. Due: ${f.due.detail ? `${f.due.when}, ${f.due.detail}` : f.due.when}` : ""}
                    </span>
                  </th>
                  <td className={wordy(share(f, f.row.worker)) ? "is-text" : undefined}>
                    <strong>
                      <Phrase text={share(f, f.row.worker)} />
                    </strong>
                  </td>
                  <td className={wordy(f.row.employer) ? "is-text" : undefined}>
                    <Phrase text={f.row.employer} />
                  </td>
                  <td className="col-split is-text">{f.row.applies}</td>
                  <td className="col-split is-text">{f.due ? (f.due.detail ? `${f.due.when}, ${f.due.detail}` : f.due.when) : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="wage-note">
          No Labour Welfare Fund contribution in {lwfNoFundList()}. {lwfStamp()} from each state&apos;s Act and its Labour Welfare Board&apos;s notices.{" "}
          <Link href={COMPLIANCE_HELP.href} className="wage-inline-link">
            {l.links.compliance} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </Section>
      {pageless.length > 0 && (
        <Section id="by-state" className="border-t border-border pt-12 sm:pt-14 lg:pt-16">
          <div className="lwf-states">
            {pageless.map((f) => (
              <StateSection key={f.slug} fund={f} />
            ))}
          </div>
        </Section>
      )}
      <Faqs faqs={faqs} self={LWF_PATH}>
        <p className="method-back">
          <Link href={WAGE_HUB_PATH} className="text-link">
            {l.links.wages} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/minimum-wages/how-we-check" className="text-link">
            {wageUi.howWeCheck} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </p>
      </Faqs>
      <Doors doors={[wageDoors.business, wageDoors.jobsAll]} />
    </>
  );
}
