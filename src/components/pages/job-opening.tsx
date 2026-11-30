import type { Metadata } from "next";
import Link from "@/components/i18n/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { QuickApply } from "@/components/jobs/quick-apply";
import { PhoneFold } from "@/components/jobs/phone-fold";
import { JsonLd } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { getJobRole } from "@/content/pages/job-roles";
import { openingCopy } from "@/content/pages/job-openings";
import { jobRolePath } from "@/components/pages/job-role";
import { jobsLocale, localePath, locales, nearestLocalePath, type Locale } from "@/lib/i18n";
import {
  clusterHubPath,
  dateText,
  detailsIn,
  hubLinkLabel,
  jobPostingSchema,
  openingFacts,
  openingHref,
  openingLocales,
  payText,
  placeOf,
  titleIn,
} from "@/lib/openings";
import { openNow, openingPath, type ClosedOpening, type Opening, type OpeningsFeed } from "@vspl/contracts/openings";
import type { IntakeCluster } from "@/lib/talent-intake/rules";

/**
 * One real opening (docs/job-postings.md): the title and place, the facts
 * as a ruled list, the jobs form set to this role (and the cluster, where it
 * has a jobs hub), the role's duties, staff's own details and who employs
 * you. JobPosting markup on the languages the opening is published in; the
 * other jobs languages render the same page, noindex, for the language
 * switch. No phone, no client name: this is a jobs page.
 */

/** The role's duties from its role page, in this language or English. */
function duties(o: Opening, locale: Locale): string[] {
  return (getJobRole(o.role, locale) ?? getJobRole(o.role, "en-IN"))?.work ?? [];
}

export function jobOpeningMetadata(o: Opening, locale: Locale): Metadata {
  const jl = jobsLocale(locale);
  const t = openingCopy[jl];
  const title = titleIn(o, jl);
  const path = openingPath(o);
  const published = openingLocales(o);
  const base = pageMetadata({
    title: { absolute: `${t.metaTitle(title, placeOf(o))} | Vayasya Seva` },
    description: t.metaDescription({ title, place: placeOf(o), pay: o.pay ? payText(o.pay, t) : null, applyBy: dateText(o.validThrough, t) }),
    alternates: { canonical: localePath(path, locale) },
    locale,
  });
  const indexed = (published as Locale[]).includes(locale);
  const languages =
    published.length > 1
      ? { ...Object.fromEntries(published.map((l) => [locales[l].hreflang, localePath(path, l)])), "x-default": localePath(path, published[0]) }
      : undefined;
  // The registry's robots (every jobs language indexed) give way to the opening's own languages.
  delete base.robots;
  return {
    ...base,
    alternates: { canonical: localePath(path, locale), ...(languages && indexed ? { languages } : {}) },
    ...(indexed ? {} : { robots: { index: false, follow: true } }),
  };
}

export function JobOpeningPage({ opening: o, locale, feed }: { opening: Opening; locale: Locale; feed: OpeningsFeed }) {
  const jl = jobsLocale(locale);
  const t = openingCopy[jl];
  const title = titleIn(o, jl);
  const path = openingPath(o);
  const indexed = (openingLocales(o) as Locale[]).includes(locale);
  const work = duties(o, locale);
  const details = detailsIn(o, jl);
  const hub = clusterHubPath(o.cluster);
  const hubLabel = hubLinkLabel(o.cluster, locale);
  const role = getJobRole(o.role, locale) ?? getJobRole(o.role, "en-IN");
  const others = openNow(feed).filter((x) => x.code !== o.code && x.cluster === o.cluster).slice(0, 4);
  const facts = (
    <>
      {openingFacts(o, jl).map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </>
  );
  // Phones: what people weigh before applying, in one line above the form.
  const keyPay = o.pay ? payText(o.pay, t) : null;
  const keyRest = [[o.shift && t.shift[o.shift], o.hoursPerDay && t.hours(o.hoursPerDay)].filter(Boolean).join(", "), t.openNowApplyBy(dateText(o.validThrough, t))].filter(Boolean).join(" · ");
  return (
    <>
      {indexed && <JsonLd data={jobPostingSchema(o, locale, work)} />}
      {/* data-opening-version: the version on the page, which f/jobs/publish checks before telling Google. */}
      <section className="quick-top" data-opening-version={o.updatedAt}>
        {/* Phones (owner, 1 Dec 2026: one focus, the application): title, place,
            one key line, then the form; the facts, duties and the rest wait in
            one folded row below it, and nothing else links away. Desktop: title
            and facts on the left, the form beside them. */}
        <div className="site-shell grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-x-16 lg:gap-y-0">
          <div className="lg:col-start-1 lg:row-start-1">
            <Breadcrumbs path={path} locale={locale} name={title} className="jobs-wide-only" />
            <h1 className="quick-title">{title}</h1>
            <p className="quick-lede">{t.lede({ title, place: placeOf(o), openings: o.openings })}</p>
            <div className="opening-keyline phone-only">
              {keyPay && <p className="opening-keyline-pay">{keyPay}</p>}
              <p>{keyRest}</p>
            </div>
          </div>
          {/* #apply: the header's Apply scrolls here instead of leaving the job. */}
          <div id="apply" className="quick-anchor lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="opening-apply-heading jobs-wide-only">{t.applyHeading}</h2>
            <QuickApply key={o.code} locale={locale} role={o.role} {...(hub ? { cluster: o.cluster as IntakeCluster } : {})} />
          </div>
          <dl className="opening-facts jobs-wide-only lg:col-start-1 lg:row-start-2 lg:self-start">{facts}</dl>
        </div>
      </section>
      <Section variant="subtle" className="jobs-fold-section">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.6fr]">
          <h2 className="text-4xl font-medium jobs-wide-only">{details ? t.detailsHeading : t.workHeading}</h2>
          <PhoneFold summary={t.detailsFold}>
            <div className="opening-body">
              <dl className="opening-facts phone-only">{facts}</dl>
              {details && <p className="opening-details">{details}</p>}
              {work.length > 0 && (
                <ol className="jobs-steps">
                  {work.map((item, i) => (
                    <li key={item}>
                      <span className="jobs-step-number" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="jobs-step-title">{item}</p>
                    </li>
                  ))}
                </ol>
              )}
              <p className="opening-employer">
                <span>{t.facts.employer}</span> {t.employer}
              </p>
            </div>
          </PhoneFold>
        </div>
      </Section>
      {/* Other jobs and the ways on: wider screens only, so a phone stays on the application. */}
      <Section variant="subtle" className="jobs-wide-only py-10 sm:py-12 lg:py-12">
        {others.length > 0 && <OpenNowList openings={others} locale={locale} heading={t.openNow} />}
        <nav aria-label={t.related} className="jobs-related-row">
          <p>{t.related}</p>
          <ul>
            {role && (
              <li>
                <Link href={nearestLocalePath(jobRolePath(o.role), locale)} className="text-link mt-0">
                  {t.roleLink(role.name)} <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            )}
            {hub && hubLabel && (
              <li>
                <Link href={nearestLocalePath(hub, locale)} className="text-link mt-0">
                  {hubLabel} <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            )}
            <li>
              <Link href={nearestLocalePath("/jobs", locale)} className="text-link mt-0">
                {t.allJobs} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </nav>
      </Section>
    </>
  );
}

/**
 * Openings as a ruled list: title, place, pay with its basis, apply-by date.
 * On the cluster hubs, /jobs, an opening's page (others nearby) and the
 * closed page.
 */
export function OpenNowList({ openings, locale, heading }: { openings: Opening[]; locale: Locale; heading?: string }) {
  if (!openings.length) return null;
  const jl = jobsLocale(locale);
  const t = openingCopy[jl];
  return (
    <section className="open-now" aria-label={heading ?? t.openNow}>
      <p className="open-now-label">{heading ?? t.openNow}</p>
      <ul>
        {openings.map((o) => (
          <li key={o.code}>
            <Link href={openingHref(o, locale)} className="open-now-link">
              <span className="open-now-title">
                {titleIn(o, jl)} <ArrowUpRight size={18} aria-hidden="true" />
              </span>
              <span className="open-now-meta">
                {[placeOf(o), o.pay ? payText(o.pay, t) : null, t.openNowApplyBy(dateText(o.validThrough, t))].filter(Boolean).join(" · ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The 410 page of a closed opening (the proxy rewrites its URL here): what happened, and what is open near it. */
export function JobOpeningClosedPage({ closed, locale, feed }: { closed: ClosedOpening | null; locale: Locale; feed: OpeningsFeed }) {
  const jl = jobsLocale(locale);
  const t = openingCopy[jl];
  const all = openNow(feed);
  const near = closed ? all.filter((o) => o.cluster === closed.cluster) : [];
  const list = (near.length ? near : all).slice(0, 6);
  const hub = closed && clusterHubPath(closed.cluster);
  return (
    <section className="site-shell py-24 sm:py-32">
      <p className="eyebrow text-gold-700">410</p>
      <h1 className="mt-5 text-5xl font-medium leading-[1.04] tracking-[-0.03em] sm:text-6xl">{t.closed.heading}</h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">{t.closed.body}</p>
      <div className="mt-10 max-w-3xl">
        {list.length ? <OpenNowList openings={list} locale={locale} heading={t.closed.others} /> : <p className="text-lg leading-relaxed">{t.closed.none}</p>}
      </div>
      <p className="mt-10">
        <Link href={nearestLocalePath(hub ?? "/jobs", locale)} className="text-link mt-0">
          {t.closed.hub} <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </p>
    </section>
  );
}

export function jobOpeningClosedMetadata(locale: Locale): Metadata {
  return { title: { absolute: `${openingCopy[jobsLocale(locale)].closed.title} | Vayasya Seva` }, robots: { index: false, follow: true } };
}
