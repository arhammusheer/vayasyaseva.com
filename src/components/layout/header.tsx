"use client";
import Image from "next/image";
import NextLink from "next/link";
import { useJobsLocale } from "@/components/i18n/jobs-link";
import { stayOnPage } from "@/components/navigation-progress";
import Link from "@/components/i18n/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { FALLBACK_LOCALE, languageLinks, nearestLocalePath, splitLocalePath, type Locale } from "@/lib/i18n";
import {
  BUSINESS_LINKS,
  JOB_HUB_LINKS,
  JOBS_NAV,
  MANPOWER_DOOR,
  RESOURCES_DOOR,
  WORK_DOOR,
  jobsDoorHref,
  referenceBarLinks,
  referenceMenuGroups,
  type NavLink,
} from "@/components/layout/nav-links";
import { clusterById, linkable } from "@/content/registry";
import { LOCATIONS_PATH, RESOURCES_PATH, jobsHubPath, type ClusterId } from "@/content/registry/identifiers";
import { siteConfig } from "@/content/site";
import { track } from "@/lib/measurement/gateway";
import { useVisitorContext } from "@/context/use-context";
import { currentContext, noteAudience, notePick } from "@/context/runtime";
import { reportMarketPick } from "@/context/report";
import { LOCALE_CODES } from "@/context/tables";
import { JOBS_AREA_LABEL, businessLabel, businessMarkets, jobMarkets, jobsAreaHref, orderedJobMarkets } from "@/context/surfaces";
import { marketName } from "@/markets/labels";

/**
 * A link to one market. `pick`: its label names the market, so following it
 * is an explicit pick (remembered, src/context/runtime.ts). An unlabelled
 * door ("Jobs") is not; it is still reported, as surface "jobs-door".
 * `slot`: which candidate it is in a surface the visitor context's CSS
 * chooses from (src/context/css.ts): the business area slot ("" for
 * Locations, "1", "2") or the jobs door ("none", "one", "l1", "l2").
 * `audience`: a door that says who the visitor is.
 */
type AreaLink = NavLink & {
  neutral?: boolean;
  cluster?: string;
  surface?: "business" | "jobs" | "jobs-door";
  pick?: boolean;
  position?: number;
  slot?: "" | "1" | "2" | "none" | "one" | "l1" | "l2";
  audience?: "jobs" | "business";
};
const SLOT_KINDS = new Set(["", "1", "2"]);
const DOOR_KINDS = new Set(["none", "one", "l1", "l2"]);

/**
 * "Request manpower" on business pages, in the page's language. The Hindi and
 * Hinglish labels name the company, so a seeker does not read them as
 * "workers wanted" (drafts for native review).
 */
const CREW_LABEL: Record<Locale, string> = {
  "en-IN": "Request manpower",
  "hi-IN": "कंपनी के लिए कामगार",
  "hi-Latn-IN": "Company ke liye workers",
  "pa-IN": "ਕੰਪਨੀ ਲਈ ਕਾਮੇ",
  "kn-IN": "ಕಂಪನಿಗಳಿಗೆ ಕೆಲಸಗಾರರು",
  "te-IN": "కంపెనీలకు వర్కర్లు",
};

/** The quick switch's "More" (languages outside the page's regional set). */
const MORE_LABEL: Record<Locale, string> = { "en-IN": "More", "hi-IN": "और भाषाएँ", "hi-Latn-IN": "Aur bhashayein", "pa-IN": "ਹੋਰ ਭਾਸ਼ਾਵਾਂ", "kn-IN": "ಇನ್ನಷ್ಟು ಭಾಷೆಗಳು", "te-IN": "మరిన్ని భాషలు" };

/** Legal pages sit in the (legal) layout (no phone) but take the business header. */
const LEGAL = new Set(["/privacy", "/terms"]);

/**
 * Which section the page belongs to; each has its own header, on one rule
 * (owner, 10 Dec 2026, mockups/nav/proposal.md): this section's pages on the
 * left; on the right the doors to the other sections, quiet, then the one
 * action. Business: four pages; Resources and Jobs (the Jobs door in the
 * phone bar too on Hindi and Hinglish pages); Request manpower. Reference:
 * the topics; "Manpower supply"; no button. Jobs: languages and Apply.
 * Wide screens show the business number in the bar on business, location
 * and reference pages (owner, 21 Dec 2026): laptop readers dial it from
 * their own phone, so no tap ever shows in Umami, and calls fell when it left
 * the bar on 10 Dec. The menus and Contact carry it too. Jobs pages never
 * show it.
 */
export type HeaderDoor = "business" | "jobs" | "reference";

/**
 * The business line, passed in by the business, location and reference
 * layouts. This component must not import it (eslint.config.mjs): the jobs
 * and legal layouts cannot hand it a phone, so it cannot show one there.
 */
export type HeaderPhone = { display: string; href: string };

/** A menu row: one link, or several on one line, with an optional lead-in. */
type SheetRow = { links: AreaLink[]; lead?: string; lang?: string };
/**
 * A labelled block in the menu: the jobs places (two columns), the
 * reference topics by state (`rows`, as large as the pages), and short
 * lines (qualifications, the topics that are the same in every state).
 */
type SheetGroup = { label: string; links: AreaLink[]; grid?: boolean; rows?: boolean };
/** The menu's way to talk to us (business and reference): a label, links, and the phone where the layout passes it. */
type SheetTalk = { label: string; links: AreaLink[]; email?: boolean };


export function Header({ door = "business", phone }: { door?: HeaderDoor; phone?: HeaderPhone }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLDetailsElement>(null);
  const topicsRef = useRef<HTMLDetailsElement>(null);

  // The quick switch's "More" and the reference bar's "More" close on
  // Escape, a tap outside, and a new page (the header stays mounted across
  // client navigations).
  useEffect(() => {
    const menus = [moreRef.current, topicsRef.current].filter((m): m is HTMLDetailsElement => m !== null);
    if (menus.length === 0) return;
    for (const m of menus) m.open = false;
    const close = (event: Event) => {
      for (const more of menus) {
        if (!more.open) continue;
        if (event instanceof KeyboardEvent ? event.key === "Escape" : !more.contains(event.target as Node)) more.open = false;
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [pathname]);

  // Sample only the surfaces behind the header. Blend at section boundaries,
  // without React renders or changing the blur radius during scroll.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const surfaces = Array.from(
      document.querySelectorAll<HTMLElement>("main section, footer"),
    )
      .filter((el) => !el.parentElement?.closest("section"))
      .map((el) => {
        const rgb = getComputedStyle(el)
          .backgroundColor.match(/[\d.]+/g)
          ?.map(Number);
        const color =
          rgb && rgb.length >= 3 && rgb[3] !== 0
            ? rgb.slice(0, 3)
            : [255, 255, 255];
        // Gold surfaces read as dark navy so the header never turns gold
        // behind the gold logo and pill.
        const gold =
          color[0] > 190 && color[1] > 120 && color[1] < 200 && color[2] < 100;
        return { el, color: gold ? [15, 23, 42] : color };
      });
    let frame = 0;
    // Reference pages on phones and tablets: the bar tucks away while the
    // reader scrolls down (tables get the screen) and comes back on the
    // first scroll up (owner, 10 Dec 2026).
    const tuckable = door === "reference";
    let lastY = window.scrollY;
    let tucked = false;
    const update = () => {
      frame = 0;
      const height = header.offsetHeight;
      const y = window.scrollY;
      if (!tuckable || window.innerWidth > 900 || y < 120) tucked = false;
      else if (y > lastY + 4) tucked = true;
      else if (y < lastY - 4) tucked = false;
      lastY = y;
      // The surface under most of the bar, taken whole: a blend of two
      // surfaces showed as a grey bar at every light/dark seam (audit, 10 Dec 2026).
      let best = 0;
      let under: number[] | null = null;
      let heroOverlap = 0;
      // Inner pages start below the header, so nothing sits under it at the
      // top; fill the gap with the surface directly beneath instead of white.
      let fill = [255, 255, 255];
      let fillTop = Infinity;
      for (const { el, color } of surfaces) {
        const rect = el.getBoundingClientRect();
        if (rect.top >= 0 && rect.top < fillTop) {
          fillTop = rect.top;
          fill = color;
        }
        const overlap = Math.max(
          0,
          Math.min(height, rect.bottom) - Math.max(0, rect.top),
        );
        if (!overlap) continue;
        if (overlap > best) {
          best = overlap;
          under = color;
        }
        if (el.classList.contains("home-hero")) heroOverlap = overlap / height;
      }
      const rgb = under ?? fill;
      const dark = rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 < 140;
      // Fully over the hero photo the header goes clear: no plate, no blur.
      const overHero = heroOverlap > 0.95;
      header.style.setProperty(
        "--header-surface",
        // Solid: the brand has no glass, and text ghosted through 94%.
        `rgba(${rgb.join(",")},${overHero ? 0 : 1})`,
      );
      header.dataset.clear = String(overHero);
      // Inside the hero the bar has no plate, so instead of sliding its
      // logo and links across the headline it tucks away until the hero ends.
      header.dataset.hidden = String((overHero && y > 24) || tucked);
      header.dataset.theme = dark ? "dark" : "light";
      header.dataset.top = String(window.scrollY <= 4);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname, door]);
  // The page's other languages: the bar holds as many as its regional set,
  // the rest under "More" (the menu on phones lists them all). Every link
  // is in both, and the visitor context's CSS (src/context/css.ts) shows
  // them in the visitor's order before paint; without it, the fixed split.
  const languages = languageLinks(pathname);
  const quickCount = languages.filter((l) => !l.more).length;
  // The business and reference headers are English; links follow the
  // page's language where they can. The jobs header is in the page's language.
  const split = splitLocalePath(pathname);
  const pageLocale = split.locale ?? FALLBACK_LOCALE;
  const path = split.path;
  // The visitor context (src/context): read at click time and for the menu
  // sheet, which renders when opened. Surfaces visible on load carry every
  // candidate and let CSS choose, so they never change after hydration.
  const ctx = useVisitorContext();
  const isHome = path === "/";
  const view: HeaderDoor = door === "reference" && LEGAL.has(path) ? "business" : door;
  const isJobs = view === "jobs";
  // The number is the business line, passed only by the layouts that may show it.
  // The contact page has its own phone and form: no phone and no Request manpower in its header.
  const onContact = path === "/contact";
  const showPhone = !isJobs && phone && !onContact;
  const pageLang = pageLocale === "en-IN" ? undefined : pageLocale;
  const t = JOBS_NAV[pageLocale];
  // Doors to the other sections. A jobs door opens the decided market's
  // hub, or /jobs (every market) when nothing is decided, in the reader's
  // language (useJobsLocale: on English pages, the language they last
  // picked, else English). "For businesses" opens the home page.
  // Reference pages keep the labels English, as their footer does.
  const doorLocale = view === "reference" ? FALLBACK_LOCALE : pageLocale;
  const jobsLocale = useJobsLocale(doorLocale);
  const doorLang = doorLocale === "en-IN" ? undefined : doorLocale;
  const work = WORK_DOOR[doorLocale];
  const jobIds = jobMarkets();
  const jobsDoorFor = (id: string, slot: AreaLink["slot"]): AreaLink => ({
    href: jobsAreaHref(id, jobsLocale),
    label: slot === "one" ? work.label : (JOBS_AREA_LABEL[doorLocale][id] ?? work.label),
    lang: doorLang,
    neutral: true,
    cluster: id,
    surface: slot === "one" ? "jobs-door" : "jobs",
    pick: slot !== "one",
    slot,
    position: slot === "l2" ? 2 : 1,
  });
  // Every candidate door: /jobs, each hub unlabelled, each hub labelled first or second.
  const jobsDoorSlots: AreaLink[] = [
    { href: jobsDoorHref(jobsLocale), label: work.label, lang: doorLang, neutral: true, slot: "none", audience: "jobs" },
    ...jobIds.map((id) => jobsDoorFor(id, "one")),
    ...jobIds.map((id) => jobsDoorFor(id, "l1")),
    ...jobIds.map((id) => jobsDoorFor(id, "l2")),
  ];
  // The menu sheet's doors, from the context at the time it opens.
  const decidedJobs = ctx?.sides.jobs ?? [];
  const sure = ctx?.region.band === "stated" || ctx?.region.band === "confident";
  const jobsDoors: AreaLink[] = !decidedJobs.length
    ? [jobsDoorSlots[0]]
    : decidedJobs.length === 1 && sure
      ? [jobsDoorFor(decidedJobs[0], "one")]
      : decidedJobs.map((id, i) => jobsDoorFor(id, i ? "l2" : "l1"));
  // The business bar's area slot: "Locations" (every market) when nothing
  // is decided, else the decided markets' buyer pages, first and second.
  const buyerFor = (id: string, slot: "1" | "2"): AreaLink => ({
    href: clusterById(id)?.buyerHub ?? LOCATIONS_PATH,
    label: businessLabel(id),
    cluster: id,
    surface: "business",
    pick: true,
    position: slot === "1" ? 1 : 2,
    slot,
  });
  const businessIds = businessMarkets();
  const locationsLink = BUSINESS_LINKS.find((l) => l.href === LOCATIONS_PATH)!;
  const areaSlot: AreaLink[] = [
    { ...locationsLink, slot: "" },
    ...businessIds.map((id) => buyerFor(id, "1")),
    ...businessIds.map((id) => buyerFor(id, "2")),
  ];
  const sheetAreaLinks: AreaLink[] = (ctx?.sides.business ?? []).filter((id) => clusterById(id)?.buyerHub).map((id, i) => buyerFor(id, i ? "2" : "1"));
  const sheetBusinessLinks: AreaLink[] = BUSINESS_LINKS.flatMap((l) => (l.href === LOCATIONS_PATH && sheetAreaLinks.length ? sheetAreaLinks : [l]));
  // Every market's jobs hub in the jobs menu: decided first, then nearby.
  // Under the "Places" label, so the place name alone (two columns on a phone).
  const jobsHubs = orderedJobMarkets(decidedJobs, ctx?.region.nearby).map((id, i) => ({
    href: nearestLocalePath(jobsHubPath(id as Exclude<ClusterId, "other">), pageLocale),
    label: marketName(id, pageLocale) ?? JOBS_AREA_LABEL[pageLocale][id] ?? id,
    cluster: id,
    surface: "jobs" as const,
    pick: true,
    position: i + 1,
  }));
  // Apply: the decided market's hub (its form), else the form that asks
  // which market (/jobs/apply). Every candidate is rendered; CSS picks one.
  const applyFallback = nearestLocalePath("/jobs/apply", pageLocale);
  const applyHub = (id: string) => nearestLocalePath(jobsHubPath(id as Exclude<ClusterId, "other">), pageLocale);
  const businessDoor: AreaLink = { href: "/", label: JOBS_NAV[doorLocale].business, lang: doorLang, audience: "business" };
  const jobsHome = nearestLocalePath("/jobs", pageLocale);
  // The menu (phones), one per section, by what its visitor came to do
  // (owner, 1 Dec 2026), in the bar's order: the action, the section's
  // pages, labelled groups, then each other section as a door with a lead
  // saying who it is for (owner, 10 Dec 2026). Business: Request manpower, the
  // pages and Contact, how to talk to us, then Resources and Jobs (Setu
  // login is in the footer and on the Setu page). Reference: the index, the
  // topics in the Resources page's groups, then compliance help, Manpower
  // supply and Jobs. Jobs: Apply first, the open jobs, the places (the
  // visitor's first) and qualifications; never the business phone, the
  // email or a contact link.
  const contactLink: AreaLink = { href: "/contact", label: "Contact", audience: "business" };
  const referenceBar = referenceBarLinks();
  const manpowerDoor: AreaLink = { ...MANPOWER_DOOR, audience: "business" };
  const resourcesDoor: AreaLink = { ...RESOURCES_DOOR };
  const nav: {
    bar: AreaLink[];
    /** The reference bar's "More": the topics that do not fit the bar, in labelled groups. */
    barMore?: { label: string; links: AreaLink[] }[];
    doors: AreaLink[];
    title: string;
    sheet: SheetRow[];
    groups: SheetGroup[];
    talk?: SheetTalk;
    more: SheetRow[];
    cta?: NavLink;
  } =
    view === "jobs"
      ? {
          // "All jobs" is the logo. "For businesses" is in the menu and the
          // footer only: a door in the bar led seekers to the business pages.
          bar: [],
          doors: [],
          title: t.menu,
          sheet: [{ links: [{ href: `${jobsHome}#open`, label: t.openNow, neutral: true, audience: "jobs" }] }],
          groups: [
            { label: t.places, grid: true, links: jobsHubs },
            { label: t.forWhom, links: JOB_HUB_LINKS[pageLocale].map((h) => ({ href: nearestLocalePath(`/jobs/${h.slug}`, pageLocale), label: h.label, neutral: true })) },
          ],
          more: [
            {
              links: [
                ...(linkable("/jobs/privacy", pageLocale) ? [{ href: nearestLocalePath("/jobs/privacy", pageLocale), label: t.details, neutral: true }] : []),
                businessDoor,
              ],
            },
          ],
          cta: { href: applyFallback, label: t.apply },
        }
      : view === "reference"
        ? {
            bar: referenceBar.main,
            barMore: referenceBar.more,
            // Readers rarely leave for jobs (1 in 749 visits): Jobs is in the menu and the footer.
            doors: [manpowerDoor],
            title: "Resources",
            sheet: [{ links: [{ href: RESOURCES_PATH, label: "All resources" }] }],
            groups: referenceMenuGroups().map((g, i) => ({ label: g.label, links: g.links, rows: i === 0 })),
            // Readers are employers' HR and payroll staff: the business line, as on wide screens.
            talk: { label: "Talk to us", links: [], email: true },
            more: [
              { lead: "Need help with compliance?", links: [{ ...contactLink, label: "Contact us" }] },
              { lead: "Need workers?", links: [manpowerDoor] },
              { lead: work.lead, lang: doorLang, links: jobsDoors },
            ],
          }
        : {
            bar: BUSINESS_LINKS.flatMap((l) => (l.href === LOCATIONS_PATH ? areaSlot : [l])),
            doors: [resourcesDoor, ...jobsDoorSlots],
            title: "Vayasya Seva",
            sheet: [...sheetBusinessLinks, contactLink].map((l) => ({ links: [l] })),
            groups: [],
            // The contact page has its own phone, email and form.
            talk: onContact ? undefined : { label: "Talk to us", links: [], email: true },
            more: [
              { lead: "Labour law by state?", links: [resourcesDoor] },
              { lead: work.lead, lang: doorLang, links: jobsDoors },
            ],
            cta: { href: "/contact", label: CREW_LABEL[pageLocale], lang: pageLang },
          };
  // In the reference header a topic hub stays current on the pages under it
  // (Haryana's LWF page marks Labour Welfare Fund; a state wage page, Minimum wages).
  const hub = view === "reference" ? [...referenceBar.main, ...referenceBar.more.flatMap((g) => g.links)].find((l) => path.startsWith(`${l.href}/`))?.href : undefined;
  const current = (href: string) => (href === pathname || href === path || href === hub ? "page" : undefined);
  // Apply opens the decided market's jobs hub, else /jobs/apply. A jobs page
  // with the form on it (#apply: market, role and hub pages) scrolls to that
  // form instead, keeping the role it pre-selects. /jobs/apply is left for
  // agent and legacy links.
  const applyHere = (event: React.MouseEvent<HTMLAnchorElement>) => {
    noteAudience("jobs");
    if (!isJobs) return;
    const form = document.getElementById("apply");
    if (!form) return;
    stayOnPage(event);
    setOpen(false);
    form.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    form.querySelector<HTMLElement>(".quick-question")?.focus({ preventScroll: true });
  };
  // One link in the bar or the menu: external, neutral (href already
  // localized, so no locale added), or an in-site link through the i18n Link.
  // An area link reports the tap (market_pick), beside what the context had
  // decided at that moment, and remembers it when the link names the market.
  const picked = (item: AreaLink, then?: () => void) => () => {
    if (item.audience) noteAudience(item.audience);
    if (item.cluster) {
      const side = item.surface === "business" ? "business" : "jobs";
      reportMarketPick(currentContext(), item.cluster, { surface: item.surface ?? "business", side, position: item.position ?? 0, explicit: Boolean(item.pick) });
      if (side === "jobs") noteAudience("jobs");
      if (item.pick) notePick("link", item.cluster);
    }
    then?.();
  };
  const navLink = (item: AreaLink, extra: { className?: string; onClick?: () => void } = {}) => {
    const data = {
      "data-m": item.slot !== undefined ? (item.cluster ?? "") : undefined,
      "data-slot": item.slot !== undefined && SLOT_KINDS.has(item.slot) ? item.slot : undefined,
      "data-door": item.slot !== undefined && DOOR_KINDS.has(item.slot) ? item.slot : undefined,
    };
    const key = `${item.href}|${item.slot ?? ""}`;
    return item.href.startsWith("http") ? (
      <a key={key} href={item.href} className={extra.className}>
        {item.label}
      </a>
    ) : item.neutral ? (
      <NextLink key={key} href={item.href} lang={item.lang} className={extra.className} onClick={picked(item, extra.onClick)} {...data}>
        {item.label}
      </NextLink>
    ) : (
      <Link
        key={key}
        href={item.href}
        lang={item.lang}
        className={extra.className}
        onClick={picked(item, extra.onClick)}
        aria-current={current(item.href)}
        {...data}
      >
        {item.label}
      </Link>
    );
  };
  // Candidates of one surface sit together in a wrapper the context's CSS
  // addresses (display: contents, so the bar's layout is unchanged).
  const grouped = (items: AreaLink[], kinds: Set<string>, className: string) => {
    const runs: (AreaLink | AreaLink[])[] = [];
    for (const item of items) {
      const member = item.slot !== undefined && kinds.has(item.slot);
      const last = runs[runs.length - 1];
      if (member && Array.isArray(last)) last.push(item);
      else runs.push(member ? [item] : item);
    }
    return runs.map((run, i) =>
      Array.isArray(run) ? (
        <span key={`${className}-${i}`} className={className}>
          {run.map((item) => navLink(item))}
        </span>
      ) : (
        navLink(run)
      ),
    );
  };
  const close = () => setOpen(false);
  return (
    <header
      ref={headerRef}
      className="site-header"
      lang={isJobs ? pageLocale : "en-IN"}
      data-door={view}
      data-locale={pageLocale}
      data-theme={isHome ? "dark" : "light"}
      data-home={isHome ? "true" : undefined}
      data-clear={isHome ? "true" : undefined}
      data-top="true"
    >
      <a href="#main-content" className="skip-link">
        {!isJobs || pageLocale === "en-IN" ? "Skip to content" : pageLocale === "hi-IN" ? "सीधे पेज पर जाएँ" : pageLocale === "pa-IN" ? "ਸਿੱਧੇ ਪੰਨੇ 'ਤੇ ਜਾਓ" : pageLocale === "kn-IN" ? "ನೇರವಾಗಿ ಪುಟಕ್ಕೆ ಹೋಗಿ" : "Seedhe page par jaayein"}
      </a>
      <div className="site-shell header-inner">
        <Link
          href={isJobs ? jobsHome : "/"}
          aria-label={isJobs ? t.logo : "Vayasya Seva home"}
          className="brand-lockup"
        >
          <Image
            src="/brand/logos/master-logo-light.svg"
            alt=""
            width={48}
            height={48}
            priority
          />
        </Link>
        {nav.bar.length > 0 && (
          <nav aria-label="Main navigation" className="desktop-nav">
            {grouped(nav.bar, SLOT_KINDS, "ctx-slot")}
            {nav.barMore && nav.barMore.length > 0 && (
              <details className="nav-more" ref={topicsRef} data-current={nav.barMore.some((g) => g.links.some((l) => current(l.href))) || undefined}>
                <summary>
                  More <ChevronDown size={14} aria-hidden="true" />
                </summary>
                <div>
                  {nav.barMore.map((g) => (
                    <div key={g.label}>
                      <p>{g.label}</p>
                      {g.links.map((l) => navLink(l))}
                    </div>
                  ))}
                </div>
              </details>
            )}
          </nav>
        )}
        <div className="header-end">
          {languages.length > 0 && (
            <nav aria-label={isJobs ? t.language : "Language"} className={`header-lang ctx-lang-bar lang-k${quickCount}`}>
              {languages.map((l) => (
                <Link key={l.href} href={l.href} lang={l.lang} hrefLang={l.lang} title={l.hint} data-l={LOCALE_CODES[l.lang]} data-fixed={l.more ? "m" : "q"} onClick={() => track("language_select", { to: l.lang, surface: "header" })}>
                  {l.label}
                </Link>
              ))}
              {languages.length > quickCount && (
                <details className="header-lang-more ctx-lang-more" ref={moreRef}>
                  <summary lang={isJobs ? pageLocale : "en-IN"}>{MORE_LABEL[isJobs ? pageLocale : "en-IN"]}</summary>
                  <div>
                    {languages.map((l) => (
                      <Link key={l.href} href={l.href} lang={l.lang} hrefLang={l.lang} title={l.hint} data-l={LOCALE_CODES[l.lang]} data-fixed={l.more ? "m" : "q"} onClick={() => track("language_select", { to: l.lang, surface: "header" })}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </details>
              )}
            </nav>
          )}
          <nav aria-label={isJobs ? t.sections : "Site sections"} className="header-doors">
            {grouped(nav.doors, DOOR_KINDS, "ctx-door")}
          </nav>
          {showPhone && (
            <a className="header-phone font-data" href={phone.href}>
              {phone.display}
            </a>
          )}
          {nav.cta && isJobs && (
            // Apply: /jobs/apply and every market's hub; the context's CSS shows one.
            <span className="ctx-apply">
              {[{ id: "", href: applyFallback }, ...jobIds.map((id) => ({ id, href: applyHub(id) }))].map(({ id, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="header-contact"
                  lang={nav.cta!.lang}
                  data-m={id}
                  onClick={applyHere}
                  aria-current={current(href)}
                >
                  {nav.cta!.label} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ))}
            </span>
          )}
          {nav.cta && !isJobs && !onContact && (
            <Link
              href={nav.cta.href}
              className="header-contact"
              lang={nav.cta.lang}
              onClick={() => noteAudience("business")}
              aria-current={current(nav.cta.href)}
            >
              {nav.cta.label} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="mobile-menu" aria-label={isJobs ? t.openMenu : "Open navigation"}>
              <Menu size={24} />
            </SheetTrigger>
            <SheetContent className="w-[min(360px,90vw)] overflow-y-auto p-7" lang={isJobs ? pageLang : "en-IN"}>
              <SheetTitle className="mt-8 text-2xl">{nav.title}</SheetTitle>
              {nav.cta && isJobs && (
                // Apply: the same candidates as the bar's; the context's CSS shows one.
                <span className="ctx-apply">
                  {[{ id: "", href: applyFallback }, ...jobIds.map((id) => ({ id, href: applyHub(id) }))].map(({ id, href }) => (
                    <Link key={href} href={href} className="sheet-cta" data-m={id} onClick={(e) => { applyHere(e); close(); }}>
                      {nav.cta!.label}
                    </Link>
                  ))}
                </span>
              )}
              {nav.cta && !isJobs && !onContact && (
                <Link href={nav.cta.href} className="sheet-cta" lang={nav.cta.lang} onClick={() => { noteAudience("business"); close(); }}>
                  {nav.cta.label}
                </Link>
              )}
              <nav aria-label={isJobs ? t.menu : "Mobile navigation"} className="sheet-nav">
                {nav.sheet.map((row) => (
                  <p key={row.links[0].href} className="sheet-row">
                    {row.links.map((item) => navLink(item, { onClick: close }))}
                  </p>
                ))}
              </nav>
              {nav.groups.map((group) => (
                <nav key={group.label} aria-label={group.label} className="sheet-group">
                  <p className="sheet-label">{group.label}</p>
                  <div className={group.grid ? "sheet-grid" : group.rows ? "sheet-rows" : "sheet-line"}>{group.links.map((item) => navLink(item, { onClick: close }))}</div>
                </nav>
              ))}
              {nav.talk && (
                <div className="sheet-talk">
                  <p className="sheet-label">{nav.talk.label}</p>
                  {nav.talk.links.map((item) => navLink(item, { onClick: close }))}
                  {showPhone && (
                    <a href={phone.href} className="font-data">
                      {phone.display}
                    </a>
                  )}
                  {nav.talk.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
                </div>
              )}
              {/* Every language, jobs pages included: on the smallest phones the
                  jobs bar drops its "More" list (globals.css), so this is the full one. */}
              {languages.length > 0 && (
                <nav aria-label={isJobs ? t.language : "Language"} className="sheet-lang">
                  {languages.map((l) => (
                    <Link key={l.href} href={l.href} lang={l.lang} hrefLang={l.lang} title={l.hint} onClick={close}>
                      {l.label}
                    </Link>
                  ))}
                </nav>
              )}
              <nav aria-label={isJobs ? t.more : "More"} className="sheet-more">
                {nav.more.map((row) => (
                  <p key={row.links[0].href} lang={row.lang}>
                    {row.lead && <span>{row.lead} </span>}
                    {row.links.map((item, i) => (
                      <span key={item.href}>
                        {i > 0 && " · "}
                        {navLink(item, { onClick: close })}
                      </span>
                    ))}
                  </p>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
