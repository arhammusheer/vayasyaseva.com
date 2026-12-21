import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import Link from "@/components/i18n/link";
import { JobsLink } from "@/components/i18n/jobs-link";
import { PlacesColumn, StateColumn, type FooterPlace } from "@/components/layout/footer-place";
import type { HeaderDoor } from "@/components/layout/header";
import { JOBS_NAV, JOB_HUB_LINKS, SETU_LOGIN, WORK_DOOR, referenceMenuGroups, type NavLink } from "@/components/layout/nav-links";
import { PhoneFold } from "@/components/jobs/phone-fold";
import { locationPages } from "@/content/locations";
import { linkable } from "@/content/registry";
import { RESOURCES_PATH, WAGE_METHOD_PATH, WAGE_VDA_PATH, estatePath, jobsHubPath, locationPath, type ClusterId } from "@/content/registry/identifiers";
import { siteConfig } from "@/content/site";
import { FALLBACK_LOCALE, localePath, nearestLocalePath, type Locale } from "@/lib/i18n";
import { jobMarkets } from "@/context/surfaces";
import { MARKET_IDS } from "@/markets/index";
import { marketName } from "@/markets/labels";

/**
 * The site footer (docs/footer.md): one template, three plans. Each part
 * has one job, and each section fills it for its own reader:
 *
 *   brand    who we are, in one line for this reader, and how to reach us
 *   columns  what this reader looks for next; one column follows the page
 *   doors    the way to the other two sections, one line each
 *   legal    the company's registered details, privacy and terms
 *
 * A link earns its place by a reader's need or a page that has few other
 * links to it. No topic lists of another section: its door is enough.
 */
type Column = { label: string; links: NavLink[]; wide?: boolean };
type Plan = { line?: string; columns: ReactNode; doors: ReactNode; legal: ReactNode };

function Columns({ columns }: { columns: Column[] }) {
  return columns.map((c) => (
    <nav key={c.label} aria-label={c.label} data-wide={c.wide ? "" : undefined}>
      <p className="footer-label">{c.label}</p>
      {c.links.map((l) =>
        l.href.startsWith("http") ? (
          <a key={l.href} href={l.href}>
            {l.label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ),
      )}
    </nav>
  ));
}

function Door({ lead, children, lang }: { lead?: string; children: ReactNode; lang?: string }) {
  return (
    <p lang={lang}>
      {lead && <span>{lead} </span>}
      {children}
    </p>
  );
}

/** "Looking for work? Jobs": /jobs, every market, in the reader's language. */
function JobsDoor({ locale }: { locale: Locale }) {
  return (
    <Door lead={WORK_DOOR[locale].lead} lang={locale}>
      <JobsLink path="/jobs" locale={locale}>
        {WORK_DOOR[locale].label} <ArrowRight size={16} aria-hidden="true" />
      </JobsLink>
    </Door>
  );
}

/** Every market's buyer page and its industrial areas, in MARKET_IDS order: none is singled out. */
function places(): FooterPlace[] {
  const live = [...locationPages.values()].filter((p) => linkable(p.estate ? estatePath(p.cluster, p.estate) : locationPath(p.cluster), "en-IN"));
  return MARKET_IDS.flatMap((id) => {
    const hub = live.find((p) => p.cluster === id && !p.estate);
    if (!hub) return [];
    const areas = live.filter((p) => p.cluster === id && p.estate).map((p) => ({ label: p.name, href: estatePath(p.cluster, p.estate!) }));
    return [{ id, label: hub.name, href: locationPath(hub.cluster), areas }];
  });
}

/** Plants and offices that need workers: what we supply, where, and who we are. */
function businessPlan(locale: Locale): Plan {
  return {
    line: "Labour contractor and manpower supply company for factories, warehouses and facilities.",
    columns: (
      <>
        <Columns
          columns={[
            {
              label: "Services",
              links: [
                { href: "/services", label: "Contract labour" },
                { href: "/services/factory-labour", label: "Factory labour" },
                { href: "/services/loading-unloading-labour", label: "Loading and unloading" },
                { href: "/services/housekeeping", label: "Housekeeping and grounds" },
                { href: "/faq", label: "Questions" },
              ],
            },
            {
              label: "Company",
              links: [
                { href: "/about", label: "About" },
                { href: "/compliance", label: "Compliance" },
                { href: "/contact", label: "Contact" },
                { href: "/vayasya-setu", label: "Vayasya Setu" },
                { href: SETU_LOGIN, label: "Setu login" },
              ],
            },
          ]}
        />
        <PlacesColumn places={places()} />
      </>
    ),
    doors: (
      <>
        <Door lead="Minimum wages, holidays, PF and ESIC?">
          <Link href={RESOURCES_PATH}>
            Resources <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Door>
        <JobsDoor locale={locale} />
      </>
    ),
    legal: (
      <>
        {/* For buyers checking the company, press and vendors. */}
        <a href={siteConfig.sameAs[0]}>LinkedIn</a>
        {/* A file, not a page: a plain link so the locale prefix is not added. */}
        <a href="/vayasya-seva-company-profile.pdf">Company profile (PDF)</a>
        <Link href="/brand">Brand</Link>
        {/* For enquiries sent through an AI assistant or an app: the open route
            and its spec (llms.txt). A visible link, not an off-screen note (19 Oct 2026). */}
        <a href="/llms.txt" data-agent-guidance="footer">
          For AI assistants
        </a>
      </>
    ),
  };
}

/** HR and payroll staff looking up a rate or a rule: this state's other pages, every topic, and how we check. */
function referencePlan(): Plan {
  const [state, same, tools] = referenceMenuGroups();
  return {
    line: "Labour law rates and rules for employers, taken from the government’s own notifications.",
    columns: (
      <>
        <StateColumn />
        <Columns
          columns={[
            state,
            same,
            {
              label: tools.label,
              wide: true,
              links: [
                ...tools.links,
                ...[
                  { href: WAGE_VDA_PATH, label: "VDA changes" },
                  { href: WAGE_METHOD_PATH, label: "How we check" },
                  { href: RESOURCES_PATH, label: "All resources" },
                ].filter((l) => linkable(l.href, "en-IN")),
              ],
            },
          ]}
        />
      </>
    ),
    doors: (
      <>
        <Door lead="Need workers on contract?">
          {/* Opens at the state just read (src/context, ctx.region.rate). */}
          <Link href="/services#manday-rate">
            See the manday rate <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Door>
        <JobsDoor locale={FALLBACK_LOCALE} />
      </>
    ),
    legal: <Link href="/about">About us</Link>,
  };
}

/**
 * Job seekers, in the page's language: the open jobs, jobs by qualification,
 * and every place, the visitor's first (.ctx-j; one row that opens on a
 * phone). No phone number: the form is the way in.
 */
function jobsPlan(locale: Locale): Plan {
  const t = JOBS_NAV[locale];
  return {
    columns: (
      <>
        <Columns
          columns={[
            {
              label: t.menu,
              links: [
                { href: nearestLocalePath("/jobs", locale), label: t.openNow },
                { href: nearestLocalePath("/jobs/apply", locale), label: t.apply },
                ...(linkable("/jobs/privacy", locale) ? [{ href: localePath("/jobs/privacy", locale), label: t.details }] : []),
              ],
            },
            { label: t.forWhom, links: JOB_HUB_LINKS[locale].map((h) => ({ href: nearestLocalePath(`/jobs/${h.slug}`, locale), label: h.label })) },
          ]}
        />
        <nav aria-label={t.places} className="footer-job-places">
          <p className="footer-label">{t.places}</p>
          <PhoneFold summary={t.places}>
            <div className="ctx-j">
              {jobMarkets().map((id) => (
                <Link key={id} data-m={id} href={nearestLocalePath(jobsHubPath(id as Exclude<ClusterId, "other">), locale)}>
                  {marketName(id, locale) ?? id}
                </Link>
              ))}
            </div>
          </PhoneFold>
        </nav>
      </>
    ),
    doors: (
      <Door>
        {/* The business pages are English: flagged, as Privacy and Terms are. */}
        <Link href="/">
          {t.business}
          {t.english} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Door>
    ),
    legal: null,
  };
}

/**
 * `phone`: the business line, passed only by the layouts that may show it
 * (never the jobs or legal ones), as in the header.
 */
export function Footer({
  door = "business",
  locale = FALLBACK_LOCALE,
  phone,
}: {
  door?: HeaderDoor;
  /** The page's language: the jobs footer, and the business footer's jobs line. */
  locale?: Locale;
  phone?: { display: string; href: string };
}) {
  const isJobs = door === "jobs";
  const t = JOBS_NAV[locale];
  const plan = isJobs ? jobsPlan(locale) : door === "reference" ? referencePlan() : businessPlan(locale);
  const script = isJobs ? siteConfig.nameInScript[locale as keyof typeof siteConfig.nameInScript] : undefined;
  return (
    <footer className="site-footer" lang={isJobs ? locale : "en-IN"} data-door={door}>
      <div className="site-shell">
        <div className="footer-main">
          <div className="footer-about">
            <Link href={isJobs ? nearestLocalePath("/jobs", locale) : "/"} className="footer-brand" aria-label={isJobs ? t.logo : "Vayasya Seva home"}>
              <Image src="/brand/logos/master-logo-light.svg" alt="" width={72} height={72} />
              <span>Vayasya Seva</span>
            </Link>
            {script && <p className="footer-script">{script}</p>}
            {plan.line && <p className="footer-line">{plan.line}</p>}
            <address>
              {phone && (
                <a href={phone.href} className="footer-phone">
                  <Phone size={18} aria-hidden="true" /> {phone.display}
                </a>
              )}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </address>
          </div>
          <div className="footer-columns">{plan.columns}</div>
          <div className="footer-doors">{plan.doors}</div>
        </div>
        <div className="footer-bottom">
          <div lang="en-IN">
            <span>
              © {new Date().getFullYear()} {siteConfig.legalName}
            </span>
            <span>
              CIN <span className="font-data">{siteConfig.cin}</span>
            </span>
            <span>
              GSTIN <span className="font-data">{siteConfig.gstin}</span>
            </span>
          </div>
          <div>
            {plan.legal}
            <Link href="/privacy">{isJobs ? `${t.privacy}${t.english}` : "Privacy"}</Link>
            <Link href="/terms">{isJobs ? `${t.terms}${t.english}` : "Terms"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
