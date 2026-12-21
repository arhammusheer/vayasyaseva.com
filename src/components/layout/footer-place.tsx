"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { JobsLink, useJobsLocale } from "@/components/i18n/jobs-link";
import { WORK_DOOR, JOBS_NAV, type NavLink } from "@/components/layout/nav-links";
import { linkable } from "@/content/registry";
import { HOLIDAYS_PATH, LOCATIONS_PATH, LWF_PATH, PT_PATH, REGION_STATE_SLUGS, RESOURCES_PATH, SE_PATH, WAGE_HUB_PATH } from "@/content/registry/identifiers";
import { currentContext, noteAudience, notePick } from "@/context/runtime";
import { reportMarketPick } from "@/context/report";
import { JOBS_AREA_LABEL, jobsAreaHref } from "@/context/surfaces";
import { contextTables } from "@/context/tables";
import { useVisitorContext } from "@/context/use-context";
import type { VisitorContext } from "@/context/core";
import { nearestLocalePath, splitLocalePath, type Locale } from "@/lib/i18n";

/**
 * The parts of the footer that follow the page and the visitor
 * (docs/footer.md). The page comes first: a location page lists its region's
 * areas, a state's reference page that state's other topics. Elsewhere the
 * visitor context decides (docs/visitor-context.md).
 *
 * The server renders the page's own version, so crawlers and a visitor with
 * no signal see the neutral footer. The footer is below the fold, so these
 * read the context after hydration instead of carrying every candidate in
 * the HTML; lists that only change order use its CSS (.ctx-b, .ctx-j,
 * .ctx-doors). A tap on a place is a pick, as in the header.
 */

export type FooterPlace = { id: string; label: string; href: string; areas: { label: string; href: string }[] };

type Side = "business" | "jobs";

/** The band lets the page act alone: one market, stated or confident. */
const sureOf = (ctx: VisitorContext | null, side: Side): string | undefined =>
  ctx && ctx.sides[side].length === 1 && (ctx.region.band === "stated" || ctx.region.band === "confident") ? ctx.sides[side][0] : undefined;

/** A tapped place: reported beside what the context had decided, then remembered. `ids`: the list in its server order. */
const pick = (id: string, side: Side, ids: readonly string[]) => () => {
  const ctx = currentContext();
  const first = [...(ctx?.sides[side] ?? []), ...(side === "jobs" ? (ctx?.region.nearby ?? []) : [])];
  const position = [...first.filter((m) => ids.includes(m)), ...ids.filter((m) => !first.includes(m))].indexOf(id) + 1;
  reportMarketPick(ctx, id, { surface: "footer", side, position, explicit: true });
  notePick("link", id);
  noteAudience(side);
};

/** Business pages: the page's region, else the decided visitor's, by its areas; otherwise every market, the visitor's first (.ctx-b). */
export function PlacesColumn({ places }: { places: FooterPlace[] }) {
  const { path } = splitLocalePath(usePathname());
  const sure = sureOf(useVisitorContext(), "business");
  const segments = path.split("/");
  // A region's own page with one area or none lists every market.
  const region = places.find((p) => segments.includes(p.id)) ?? places.find((p) => p.id === sure);
  const here = region && region.areas.length > 1 ? region : undefined;
  const label = here?.label ?? "Locations";
  const ids = places.map((p) => p.id);
  return (
    <nav aria-label={label} className="ctx-b" data-wide="">
      <p className="footer-label">{label}</p>
      {here ? (
        <>
          {here.href !== path && (
            <Link href={here.href} onClick={pick(here.id, "business", ids)}>
              All of {here.label}
            </Link>
          )}
          {here.areas
            .filter((a) => a.href !== path)
            .map((a) => (
              <Link key={a.href} href={a.href}>
                {a.label}
              </Link>
            ))}
        </>
      ) : (
        places.map((p) => (
          <Link key={p.id} href={p.href} data-m={p.id} onClick={pick(p.id, "business", ids)}>
            {p.label}
          </Link>
        ))
      )}
      <Link href={LOCATIONS_PATH} className="footer-last">
        All locations
      </Link>
    </nav>
  );
}

const STATE_TOPICS = [
  { base: WAGE_HUB_PATH, label: "Minimum wages" },
  { base: HOLIDAYS_PATH, label: "Holidays" },
  { base: PT_PATH, label: "Professional Tax" },
  { base: LWF_PATH, label: "Labour Welfare Fund" },
  { base: SE_PATH, label: "Shops and Establishments" },
];
const nameOf = (slug: string) =>
  slug === "central" ? "Central government" : slug.split("-").map((w) => (w === "and" ? w : w[0].toUpperCase() + w.slice(1))).join(" ");

/** A state's topics: the page's own state, else the one the visitor last read about or is in. */
export function StateColumn() {
  const { path } = splitLocalePath(usePathname());
  const about = useVisitorContext()?.region.about;
  const topic = STATE_TOPICS.find((t) => path.startsWith(`${t.base}/`) && linkable(path, "en-IN") && /^[a-z-]+$/.test(path.slice(t.base.length + 1)));
  const own = topic && path.slice(topic.base.length + 1);
  const slug = own && (own === "central" || Object.values(REGION_STATE_SLUGS).includes(own)) ? own : about ? REGION_STATE_SLUGS[about] : undefined;
  if (!slug) return null;
  const links = STATE_TOPICS.map((t) => ({ ...t, href: `${t.base}/${slug}` })).filter((t) => t.href !== path && linkable(t.href, "en-IN"));
  if (!links.length) return null;
  const name = nameOf(slug);
  return (
    <nav aria-label={name} data-wide="">
      <p className="footer-label">{name}</p>
      {links.map((t) => (
        <Link key={t.base} href={t.href}>
          {t.label}
          <span className="sr-only"> in {name}</span>
        </Link>
      ))}
    </nav>
  );
}

/** Business pages to the reference section: the visitor's state's wages (else its holidays) beside the index. */
export function ResourcesDoor() {
  const about = useVisitorContext()?.region.about;
  const slug = about && REGION_STATE_SLUGS[about];
  const topic = slug ? STATE_TOPICS.slice(0, 2).find((t) => linkable(`${t.base}/${slug}`, "en-IN")) : undefined;
  return (
    <p>
      {!topic && <span>Minimum wages, holidays, PF and ESIC? </span>}
      {topic && (
        <Link href={`${topic.base}/${slug}`}>
          {topic.label} in {nameOf(slug!)} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      <Link href={RESOURCES_PATH}>
        {topic ? "All resources" : "Resources"} <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </p>
  );
}

/** Reference pages to the manday rate, which opens at the visitor's state: named here where we supply in it. */
export function RateDoor() {
  const rate = useVisitorContext()?.region.rate;
  const supplied = rate && Object.values(contextTables().rates.market).some((states) => states.includes(rate));
  return (
    <p>
      <span>Need workers {supplied ? `in ${nameOf(REGION_STATE_SLUGS[rate])}` : "on contract"}? </span>
      <Link href="/services#manday-rate" onClick={() => noteAudience("business")}>
        See the manday rate <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </p>
  );
}

/** "Looking for work? Jobs in Haridwar": the visitor's place(s), else /jobs with every market. */
export function JobsDoor({ locale }: { locale: Locale }) {
  const ids = useVisitorContext()?.sides.jobs ?? [];
  const jobsLocale = useJobsLocale(locale);
  const arrow = <ArrowRight size={16} aria-hidden="true" />;
  return (
    <p lang={locale} data-aud="jobs">
      <span>{WORK_DOOR[locale].lead} </span>
      {ids.length ? (
        ids.map((id) => (
          <NextLink key={id} href={jobsAreaHref(id, jobsLocale)} onClick={pick(id, "jobs", ids)}>
            {JOBS_AREA_LABEL[locale][id] ?? WORK_DOOR[locale].label} {arrow}
          </NextLink>
        ))
      ) : (
        <JobsLink path="/jobs" locale={locale} onClick={() => noteAudience("jobs")}>
          {WORK_DOOR[locale].label} {arrow}
        </JobsLink>
      )}
    </p>
  );
}

/**
 * The jobs footer's first column: the visitor's place and work on top (never
 * the page being read), then the open jobs, Apply (the decided market's
 * form, as the header's) and the applicant notice.
 */
export function JobsColumn({ locale, roles, details }: { locale: Locale; roles: { role: string; label: string }[]; details?: NavLink }) {
  const pathname = usePathname();
  const ctx = useVisitorContext();
  const t = JOBS_NAV[locale];
  const sure = sureOf(ctx, "jobs");
  const theirs = ctx?.sides.jobs ?? [];
  const places = theirs.map((id) => ({ id, href: jobsAreaHref(id, locale) })).filter((p) => p.href !== pathname);
  const work = (ctx?.work.roles ?? []).flatMap((r) => roles.filter((x) => x.role === r)).map((r) => ({ ...r, href: nearestLocalePath(`/jobs/${r.role}`, locale) })).filter((r) => r.href !== pathname);
  return (
    <nav aria-label={t.menu}>
      <p className="footer-label">{t.menu}</p>
      {places.map((p) => (
        <NextLink key={p.id} href={p.href} onClick={pick(p.id, "jobs", theirs)}>
          {JOBS_AREA_LABEL[locale][p.id] ?? p.id}
        </NextLink>
      ))}
      {work.map((r) => (
        <NextLink key={r.role} href={r.href}>
          {r.label}
        </NextLink>
      ))}
      <NextLink href={nearestLocalePath("/jobs", locale)}>{t.openNow}</NextLink>
      <NextLink href={sure ? `${jobsAreaHref(sure, locale)}#apply` : nearestLocalePath("/jobs/apply", locale)} onClick={() => noteAudience("jobs")}>
        {t.apply}
      </NextLink>
      {details && <NextLink href={details.href}>{details.label}</NextLink>}
    </nav>
  );
}

/** Every market's jobs hub, the visitor's first, then nearby (.ctx-j). */
export function JobPlaces({ places }: { places: { id: string; label: string; href: string }[] }) {
  const ids = places.map((p) => p.id);
  return (
    <div className="ctx-j">
      {places.map((p) => (
        <NextLink key={p.id} data-m={p.id} href={p.href} onClick={pick(p.id, "jobs", ids)}>
          {p.label}
        </NextLink>
      ))}
    </div>
  );
}

/** Jobs pages to the business side. The business pages are English: flagged. */
export function BusinessDoor({ locale }: { locale: Locale }) {
  const t = JOBS_NAV[locale];
  return (
    <p>
      <Link href="/" onClick={() => noteAudience("business")}>
        {t.business}
        {t.english} <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </p>
  );
}
