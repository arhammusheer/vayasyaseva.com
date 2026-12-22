import Link from "@/components/i18n/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Button } from "@/components/ui/button";
import { CtaBlock } from "@/components/sections/cta-block";
import { ClientStrip } from "@/components/sections/client-strip";
import { FaqSection } from "@/components/sections/faq-section";
import { FAQ_PATH } from "@/content/faq";
import { isPaused, linkable } from "@/content/registry";
import { JsonLd, pageUrl, webPageSchema } from "@/lib/structured-data";
import { JOBS_AREA_LABEL, marketSurfaces } from "@/context/surfaces";
import { locationCopyIn, locationPages, type LocationCopy } from "@/content/locations";
import { estatePath, jobsHubPath, locationPath, wageStatePath } from "@/content/registry/identifiers";
import { JobsLink } from "@/components/i18n/jobs-link";
import { localePath, localizeHref, locales, type Locale } from "@/lib/i18n";
import { MARKET_IDS as MARKET_ORDER } from "@/markets/index";
import { MarketList, type MarketItem } from "@/components/sections/market-list";
import { PausedNotice } from "@/components/sections/paused-notice";
import { StateReference } from "@/components/sections/state-reference";
import { serviceMarketPath } from "@/content/service-markets";
import { businessPhone, businessPhoneHref } from "@/content/business-contact";
import { rupees, unskilledCost } from "@/content/manday-cost";
import { DEPLOYMENT_STEPS } from "@/content/services";
import { servicePages } from "@/content/service-pages";
import { CONSULTANTS_PATH } from "@/content/compliance-consultants";
import { formatDate } from "@/content/wages";

const pathOf = (p: LocationCopy) => (p.estate ? estatePath(p.cluster, p.estate) : locationPath(p.cluster));

const SERVICE_HREFS = ["/services/factory-labour", "/services/loading-unloading-labour", "/services/housekeeping", "/services/facility-management"] as const;

/**
 * The page's own words in each language a location page can have. The
 * service landings and /faq are English, so their links say so elsewhere.
 */
const UI: Partial<Record<Locale, { crew: string; seeker: string; clients: string; servicesLabel: string; services: readonly [string, string, string, string]; faqHeading: string; moreFaqs: string; and: string; areasLabel: string }>> = {
  "en-IN": { areasLabel: "Areas we cover", crew: "Request manpower", seeker: "Looking for work?", clients: "Our experience includes work with", servicesLabel: "Our services", services: ["Factory labour", "Loading and unloading", "Housekeeping and gardening", "Facility management"], faqHeading: "Questions.", moreFaqs: "More questions", and: "and" },
  "hi-IN": { areasLabel: "इलाके जहाँ हम काम करते हैं", crew: "कामगार माँगें", seeker: "काम चाहिए?", clients: "इनके साथ काम का अनुभव", servicesLabel: "हमारी टीमें (अंग्रेज़ी में)", services: ["फ़ैक्टरी लेबर", "लोडिंग और अनलोडिंग", "हाउसकीपिंग और गार्डनिंग", "फ़ैसिलिटी मैनेजमेंट"], faqHeading: "सवाल।", moreFaqs: "और सवाल (अंग्रेज़ी में)", and: "और" },
  "hi-Latn-IN": { areasLabel: "Ilaake jahan hum kaam karte hain", crew: "Workers maangein", seeker: "Kaam chahiye?", clients: "Hamare experience mein inke saath kaam", servicesLabel: "Hamari teams (English mein)", services: ["Factory labour", "Loading aur unloading", "Housekeeping aur grounds", "Facility management"], faqHeading: "Sawaal.", moreFaqs: "Aur sawaal (English)", and: "aur" },
  "pa-IN": { areasLabel: "ਇਲਾਕੇ ਜਿੱਥੇ ਅਸੀਂ ਕੰਮ ਕਰਦੇ ਹਾਂ", crew: "ਕਾਮੇ ਮੰਗੋ", seeker: "ਕੰਮ ਚਾਹੀਦਾ ਹੈ?", clients: "ਸਾਡੇ ਤਜਰਬੇ ਵਿੱਚ ਇਨ੍ਹਾਂ ਨਾਲ ਕੰਮ ਸ਼ਾਮਲ ਹੈ", servicesLabel: "ਸਾਡੀਆਂ ਟੀਮਾਂ (ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)", services: ["ਫ਼ੈਕਟਰੀ ਲੇਬਰ", "ਲੋਡਿੰਗ ਅਤੇ ਅਨਲੋਡਿੰਗ", "ਹਾਊਸਕੀਪਿੰਗ ਅਤੇ ਗਰਾਊਂਡ ਦੀ ਸਾਂਭ-ਸੰਭਾਲ", "ਫ਼ੈਸਿਲਿਟੀ ਮੈਨੇਜਮੈਂਟ"], faqHeading: "ਸਵਾਲ।", moreFaqs: "ਹੋਰ ਸਵਾਲ (English)", and: "ਅਤੇ" },
  "te-IN": { areasLabel: "మేము పనిచేసే ప్రాంతాలు", crew: "వర్కర్ల కోసం అడగండి", seeker: "పని కావాలా?", clients: "వీరితో పనిచేసిన అనుభవం మాకు ఉంది", servicesLabel: "మేము ఇచ్చే టీమ్‌లు (English)", services: ["ఫ్యాక్టరీ లేబర్", "లోడింగ్, అన్‌లోడింగ్", "హౌస్‌కీపింగ్, గార్డెనింగ్", "ఫెసిలిటీ మేనేజ్‌మెంట్"], faqHeading: "ప్రశ్నలు.", moreFaqs: "మరిన్ని ప్రశ్నలు (English)", and: "మరియు" },
};
const uiIn = (locale: Locale) => UI[locale] ?? UI["en-IN"]!;

export function locationMetadata(p: LocationCopy, locale: Locale = "en-IN") {
  const t = locationCopyIn(p, locale);
  return pageMetadata({ title: t.metaTitle, description: t.description, alternates: { canonical: localePath(pathOf(p), locale) }, locale });
}

/** "A, B and C" at the paragraph's {areas}: names only; the ones with a page are linked in the row below. */
function Areas({ areas, and }: { areas: NonNullable<LocationCopy["areas"]>; and: string }) {
  const shown = areas.filter((a) => !a.href || linkable(a.href, "en-IN"));
  return shown.map((a, i) => (
    <span key={a.href ?? a.name}>
      {i > 0 && (i === shown.length - 1 ? ` ${and} ` : ", ")}
      {a.name}
    </span>
  ));
}

/** The areas with a page of their own, as a row of links (not underlined words inside the paragraph). */
function areaLinks(areas: LocationCopy["areas"]) {
  return (areas ?? []).filter((a): a is typeof a & { href: string } => Boolean(a.href) && linkable(a.href!, "en-IN"));
}

/**
 * Every market's location page (owner direction, 17 Oct 2026): the hero
 * with Request manpower (prefilled with the place) and a quiet jobs line where
 * the cluster has a jobs hub; the client strip; one paragraph on the place
 * with its areas and the crews we supply; four questions; the crew band.
 * The business number sits beside Request manpower in the business-first
 * hero only (owner, 21 Dec 2026: buyers call before they fill a form), so a
 * visitor read as a job seeker, and every Hindi page, never sees it there.
 * In Hindi the jobs door comes first, as a
 * button: most hi-IN visitors to a place page are job seekers. Elsewhere
 * both orders are in the HTML and the visitor context shows the jobs-first
 * one to a visitor it reads as a job seeker (src/context/css.ts).
 */
/**
 * "An unskilled worker costs about ₹1,190 a day here": the minimum wage of
 * the place's zone with what the law adds, a month ÷ 26, the same figure as
 * the wage page's "What one worker costs you" and /ctc-calculator.
 */
/** The dues the sentence names, in this order; the welfare fund (₹8 a month) is in the figure but not named. */
const DUES = [
  ["epf", "EPF"],
  ["esic", "ESIC"],
  ["bonus", "bonus"],
  ["leave", "leave"],
  ["holidays", "holidays"],
] as const;

type ZoneCost = { zone: string; day: string; month: string; dues: string[] };

function zoneCosts(wz: NonNullable<LocationCopy["wageZones"]>): ZoneCost[] | null {
  const days = wz.zones.flatMap((id) => {
    const u = unskilledCost(wz.state, id);
    if (!u) return [];
    // Only the dues that apply at this wage: above ₹21,000 a month (Zone 1) there is no ESIC or statutory bonus.
    const due = new Set(u.due.map((c) => c.id as string));
    return [{ zone: u.state.zones.find((z) => z.id === id)!.name, day: rupees(u.cost.day), month: rupees(u.cost.month), dues: DUES.filter(([d]) => due.has(d)).map(([, name]) => name) }];
  });
  if (days.length === 0) return null;
  return days;
}

const listed = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** "With EPF, leave and holidays, and ESIC and bonus where they apply, an unskilled worker costs about …": only the dues each zone's wage carries. */
function costSentence(days: ZoneCost[]): string {
  const all = DUES.map(([, name]) => name).filter((n) => days.some((d) => d.dues.includes(n)));
  const common = all.filter((n) => days.every((d) => d.dues.includes(n)));
  const some = all.filter((n) => !common.includes(n));
  const dues = some.length ? `${listed(common)}, and ${listed(some)} where they apply` : listed(common);
  const cost = days.length === 1 ? `about ${days[0].day} a day` : `about ${days.map((d) => `${d.day} a day in ${d.zone}`).join(" and ")}`;
  return `With ${dues}, an unskilled worker costs ${cost}. Our rate per manday covers those dues.`;
}

/** The service's own page for this market where it has one (housekeeping by city). */
function serviceHref(base: (typeof SERVICE_HREFS)[number], cluster: string) {
  const local = serviceMarketPath(base.split("/").pop() as "housekeeping", cluster);
  return linkable(local, "en-IN") ? local : base;
}

/** How a deployment starts, the same four steps on every place page that shows them. */
function DeploymentSteps({ place }: { place: string }) {
  return (
    <Section>
      <h2 className="text-4xl font-medium">Starting deployment in {place}.</h2>
      <ol className="ref-steps mt-10">
        {DEPLOYMENT_STEPS.map((s, i) => (
          <li key={s.title}>
            <span className="n" aria-hidden="true">{i + 1}</span>
            <p className="when">{s.title}</p>
            <p className="detail">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/**
 * The buyer's order (types.ts, buyerFirst): the manpower with its roles, the
 * cost of a manday in one large figure, then the steps. The place's own
 * paragraph sits beside the roles instead of in a section by itself.
 */
function BuyerFirst({ page, days, jobsMarket, state }: { page: LocationCopy; days: ZoneCost[]; jobsMarket: string; state: NonNullable<LocationCopy["wageZones"]>["state"] }) {
  const [before, after] = page.areas ? page.paragraph.split("{areas}") : [page.paragraph, ""];
  return (
    <>
      <Section className="pt-6 sm:pt-10">
        <div className="loc-supply">
          <div>
            <h2 className="text-4xl font-medium">Manpower for your plant or warehouse.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              {before}
              {page.areas && <Areas areas={page.areas} and="and" />}
              {after}
            </p>
          </div>
          <ul className="loc-roles">
            {servicePages.map((s, i) => (
              <li key={s.slug}>
                <Link href={serviceHref(SERVICE_HREFS[i], page.cluster)}>
                  <h3>
                    {s.name}&nbsp;<ArrowUpRight size={22} aria-hidden="true" />
                  </h3>
                  <p>{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <section className="loc-cost" aria-labelledby="cost">
        <div className="site-shell">
          <div>
            <h2 id="cost">What an unskilled worker costs</h2>
            {days.map((d) => (
              <p key={d.zone} className="loc-cost-figure">
                {d.day} <span>per manday</span>
              </p>
            ))}
          </div>
          <div>
            <p className="loc-cost-text">
              That is {days.map((d) => d.month).join(" to ")} a month ÷ 26: the minimum wage plus {listed(days[0].dues)}. Our service charge is added to it, and you are billed monthly by mandays.
            </p>
            <p className="link-row mt-3">
              <Link href="/services#manday-rate" className="text-link">
                How a manday rate is built <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href={`/ctc-calculator?state=${state}#calculator`} className="text-link">
                CTC for other grades <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </p>
            <StateReference market={jobsMarket} />
          </div>
        </div>
      </section>
      <DeploymentSteps place={page.name} />
    </>
  );
}

export function LocationPage({ page: source, locale = "en-IN" }: { page: LocationCopy; locale?: Locale }) {
  // The registry builds a language only where the region's copy has it; never serve English under another language's URL.
  if (locale !== "en-IN" && !source.translations?.[locale]) throw new Error(`${pathOf(source)} has no ${locale} translation; write it or remove ${locale} from LOCATION_LOCALES`);
  const page = locationCopyIn(source, locale);
  const ui = uiIn(locale);
  const path = pathOf(page);
  const url = localePath(path, locale);
  const crewHref = `/contact#location=${page.placeId}`;
  // English only: the cost a day ends the wages answer (the one linking the state's wage page).
  const days = locale === "en-IN" && source.wageZones ? zoneCosts(source.wageZones) : null;
  const buyerFirst = locale === "en-IN" && Boolean(source.buyerFirst) && Boolean(days);
  // The buyer-first page has the cost in a section of its own.
  const cost = days && !buyerFirst ? costSentence(days) : null;
  const facts =
    locale === "en-IN" && source.facts
      ? [...source.facts, ...(days ? [{ label: days.length > 1 ? "An unskilled worker costs, by zone" : "An unskilled worker costs", value: `${days.map((d) => d.day).join(" to ")} a day`, key: true }] : [])]
      : [];
  // Official sources, one mention per publisher ("Invest Karnataka (Kolar district; …)").
  const official = (locale === "en-IN" && source.checked ? source.sources.filter((s) => s.official) : []).reduce<{ publisher: string; items: LocationCopy["sources"] }[]>((groups, o) => {
    const publisher = o.label.split(": ")[0];
    const g = groups.find((x) => x.publisher === publisher);
    if (g) g.items.push(o);
    else groups.push({ publisher, items: [o] });
    return groups;
  }, []);
  const faqs = cost ? page.faqs.map((f) => (f.link?.href === wageStatePath(source.wageZones!.state) ? { ...f, answer: `${f.answer} ${cost}` } : f)) : page.faqs;
  // The jobs market for this page's job seekers: the region's, unless the
  // estate lies in a jobs market of its own (Kapurthala in the Jalandhar region).
  const jobsMarket = page.jobsMarket ?? page.cluster;
  const jobsHub = marketSurfaces()[jobsMarket]?.jobs;
  const hub = locationPages.get(locationPath(page.cluster));
  const jobsLabel = JOBS_AREA_LABEL[locale]?.[jobsMarket] ?? `Jobs in ${hub ? locationCopyIn(hub, locale).name : page.name}`;
  const jobsFirst = locale === "hi-IN" && Boolean(jobsHub);
  const englishOnly = locale === "en-IN" ? undefined : "en-IN";
  const [before, after] = page.areas ? page.paragraph.split("{areas}") : [page.paragraph, ""];
  const crewButton = (second: boolean) => (
    <Button asChild size="lg" variant={second ? "outline" : "default"}>
      <Link href={crewHref}>
        {ui.crew} <ArrowUpRight aria-hidden="true" />
      </Link>
    </Button>
  );
  return (
    <>
      <JsonLd data={webPageSchema({ name: page.metaTitle, description: page.description, url, inLanguage: locales[locale].hreflang })} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${pageUrl(url)}#service`,
          name: page.heading.replace(/\.$/, ""),
          serviceType: "Contract labour supply",
          description: page.description,
          provider: { "@id": `${pageUrl("/")}#organization` },
          areaServed: { "@type": "Place", name: page.name },
          url: pageUrl(url),
        }}
      />
      <PageHero
        crumbs={<Breadcrumbs path={path} locale={locale} name={page.name} />}
        title={page.heading}
        lede={page.lede}
        footnote={
          <>
            {/* Jobs first: always in Hindi; for a visitor the context reads as a job seeker,
                CSS shows this one before paint (owner decision, 18 Oct 2026; src/context/css.ts). */}
            {jobsHub && (
              <div className={`flex flex-wrap gap-3 pt-2 ${jobsFirst ? "" : "ctx-aud-jobs"}`}>
                {/* Wraps on a 320px phone: "Kapurthala aur Phagwara mein job" is wider than the screen. */}
                <Button asChild size="lg" className="h-auto min-h-12 max-w-full whitespace-normal py-3">
                  <JobsLink path={jobsHubPath(jobsMarket)} locale={locale}>
                    {jobsLabel} <ArrowRight aria-hidden="true" />
                  </JobsLink>
                </Button>
                {crewButton(true)}
              </div>
            )}
            {!jobsFirst && (
              <div className={`flex flex-wrap items-center gap-x-8 gap-y-4 pt-2 ${jobsHub ? "ctx-aud-default" : ""}`}>
                {crewButton(false)}
                <a href={businessPhoneHref} className="text-link mt-0 tabular-nums">
                  <Phone size={18} aria-hidden="true" /> {businessPhone.display}
                </a>
                {jobsHub && (
                  <p className="seeker-line">
                    {ui.seeker}{" "}
                    <JobsLink path={jobsHubPath(jobsMarket)} locale={locale} className="text-link mt-0">
                      {jobsLabel} <ArrowRight size={18} aria-hidden="true" />
                    </JobsLink>
                  </p>
                )}
              </div>
            )}
          </>
        }
      />
      <ClientStrip label={ui.clients} />
      {isPaused(path, locale) && (
        <div className="site-shell pb-10">
          <PausedNotice kind="business" locale={locale} />
        </div>
      )}
      {buyerFirst ? (
        <BuyerFirst page={page} days={days!} jobsMarket={jobsMarket} state={source.wageZones!.state} />
      ) : (
      <Section>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.6fr] md:items-baseline">
          <div>
            <p className="eyebrow text-gold-700">{locale === "en-IN" ? page.name.toUpperCase() : page.name}</p>
            {facts.length > 0 && (
              <dl className="loc-facts" aria-label={`${page.name} at a glance`}>
                {facts.map((f) => (
                  <div key={f.label} className={"key" in f ? "is-key" : undefined}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {official.length > 0 && (
              <p className="loc-checked">
                Facts checked {formatDate(source.checked!)} against{" "}
                {official.map((g, i) => (
                  <span key={g.publisher}>
                    {i > 0 && (i === official.length - 1 ? " and " : ", ")}
                    {g.items.length === 1 ? (
                      <a href={g.items[0].url} rel="noopener" target="_blank">{g.publisher}</a>
                    ) : (
                      <>
                        {g.publisher} (
                        {g.items.map((o, j) => (
                          <span key={o.url}>
                            {j > 0 && "; "}
                            <a href={o.url} rel="noopener" target="_blank">{o.label.split(": ").slice(1).join(": ")}</a>
                          </span>
                        ))}
                        )
                      </>
                    )}
                  </span>
                ))}
                .
              </p>
            )}
          </div>
          <div>
            <p className="text-xl leading-relaxed sm:text-2xl">
              {before}
              {page.areas && <Areas areas={page.areas} and={ui.and} />}
              {after}
            </p>
            {areaLinks(page.areas).length > 0 && (
              <nav aria-label={ui.areasLabel} className="mt-10">
                <p className="text-sm text-muted-foreground">{ui.areasLabel}</p>
                <ul className="link-row mt-2">
                  {areaLinks(page.areas).map((a) => (
                    <li key={a.href}>
                      <Link href={a.href} className="text-link">
                        {a.name} <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <nav aria-label={ui.servicesLabel} className="mt-8">
              <p className="text-sm text-muted-foreground">{ui.servicesLabel}</p>
              <ul className="link-row mt-2">
                {SERVICE_HREFS.map((base, i) => {
                  const href = serviceHref(base, page.cluster);
                  return (
                  <li key={href}>
                    <Link href={href} className="text-link" hrefLang={englishOnly}>
                      {ui.services[i]} <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                  );
                })}
                {/* The city's own compliance page. */}
                {locale === "en-IN" && page.cluster === "bengaluru" && (
                  <li>
                    <Link href={CONSULTANTS_PATH} className="text-link">
                      PF and ESI consultants <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
            <StateReference market={jobsMarket} locale={locale} />
          </div>
        </div>
      </Section>
      )}
      {locale === "en-IN" && source.trades && (
        <>
          <Section>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.6fr] md:items-baseline">
              <div>
                <h2 className="text-4xl font-medium">Manpower for {page.name}&rsquo;s trades.</h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
                  Priced per manday: the minimum wage for the grade, statutory dues and our service charge, billed monthly.
                </p>
                <Link href="/ctc-calculator" className="text-link mt-6">
                  Work out the CTC for a grade <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
              <ul className="loc-trades">
                {source.trades.map((t) => (
                  <li key={t.trade}>
                    <p className="trade">{t.trade}</p>
                    <h3>{t.roles}</h3>
                    <p>{t.work}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
          <DeploymentSteps place={page.name} />
        </>
      )}
      <FaqSection title={ui.faqHeading} variant="subtle" items={faqs} open more={{ href: FAQ_PATH, label: ui.moreFaqs }} />
      <CtaBlock locale={locale} href={crewHref} />
    </>
  );
}

/** Every published market hub, one line each, in MARKET_ORDER (no market first, owner direction 17 Oct 2026). */
export function locationHubItems(): MarketItem[] {
  const hubs = new Map(
    [...locationPages.values()].filter((p) => !p.estate && linkable(pathOf(p), "en-IN")).map((p) => [p.cluster as string, p]),
  );
  return MARKET_ORDER.flatMap((id) => {
    const h = hubs.get(id);
    return h ? [{ cluster: id, href: localizeHref(pathOf(h), "en-IN"), title: h.name, text: h.lede }] : [];
  });
}

/**
 * /locations: every market's buyer page, one line each, in MARKET_ORDER;
 * MarketList moves the visitor's market(s) to the front after load.
 */
export function LocationsIndex() {
  const items = locationHubItems();
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Locations", description: "Where Vayasya Seva supplies contract labour.", url: "/locations", type: "CollectionPage" })} />
      <PageHero title="Where we supply manpower." lede="Andhra Pradesh, Bengaluru, Delhi NCR, Punjab, Telangana and Uttarakhand. Pick a region, or tell us where your site is." />
      <Section>
        <MarketList items={items} side="business" surface="locations-index" className="location-areas" />
      </Section>
      <CtaBlock />
    </>
  );
}
