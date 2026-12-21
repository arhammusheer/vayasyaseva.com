import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { CtaBlock } from "@/components/sections/cta-block";
import { JsonLd, faqSchema, webPageSchema } from "@/lib/structured-data";
import { homeFaqs, FAQ_PATH } from "@/content/faq";
import { ClientStrip } from "@/components/sections/client-strip";
import { servicePages } from "@/content/service-pages";
import { JobsLink } from "@/components/i18n/jobs-link";
import { localeParams } from "@/lib/i18n";
import { locationHubItems } from "@/components/pages/location";
import { MarketList } from "@/components/sections/market-list";
import { LOCATIONS_PATH } from "@/content/registry/identifiers";
import { marketDayCost } from "@/content/manday-cost";
import { siteConfig } from "@/content/site";
import { businessPhone, businessPhoneHref } from "@/content/business-contact";
export const dynamicParams = false;
export const generateStaticParams = localeParams("/");

// National contractor terms (PLAN §5.2, owner decision 7). Place terms live
// on each market's /locations and /jobs pages. The search snapshot
// taken before this retitle is kept outside the repo, with the rollback rule
// in PLAN §9.5. Keep the title, the H1 and the three capability rows.
const TITLE = "Labour Contractor and Manpower Supply Company";
// The service words and every region we supply, so the snippet answers
// "contract labour in <city>" as well as the title answers the company query.
const DESCRIPTION = `Contract labour for factories and warehouses in ${siteConfig.region}: supervised manpower, EPF and ESIC handled.`;

export const metadata = pageMetadata({
  title: { absolute: `${TITLE} | Vayasya Seva` },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
});

/**
 * What a buyer gets, one line each. The payroll line after them is the
 * site's one contractor line (with the agency FAQ below). The training line is described only: no
 * figures until measured and signed off (docs/claim-policy.md).
 */
const benefits = [
  {
    title: "Shifts that stay staffed.",
    text: "Our supervisor runs the team and sends a replacement when someone is absent.",
  },
  {
    title: "A team that learns your line.",
    text: "We track each worker’s training and how long they stay.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          url: "/",
        })}
      />
      <JsonLd data={faqSchema(homeFaqs)} />
      <section className="home-hero">
        <Image
          src="/assets/images/factory-floor.webp"
          alt=""
          fill
          // The LCP on every screen size. Next 16 deprecated `priority`; the
          // docs prefer fetchPriority over `preload` (Lighthouse, 21 Dec 2026:
          // home mobile LCP 3.4 s with the preload alone). Quality 50 halves
          // the bytes (factory floor: about 32 KB to 17 KB on a phone, 135 KB
          // to 69 KB at 1920) with no visible loss, faces included.
          loading="eager"
          fetchPriority="high"
          quality={50}
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-shade" />
        <div className="site-shell hero-content">
          <p className="eyebrow hero-eyebrow rise">
            LABOUR CONTRACTOR AND MANPOWER SUPPLY
          </p>
          <h1 className="home-hero-title rise rise-1">
            Contract labour for factories, warehouses and facilities.
          </h1>
          <p className="hero-description rise rise-2">
            Tell us the roles, the headcount and the shifts. We put a
            supervised team on your floor and keep it running, for a season or
            for years.
          </p>
          {/* The two doors (PLAN §5.2): buyers to the form, job seekers to
              /jobs in their saved language, else English (JobsLink). */}
          <div className="hero-doors rise rise-3">
            <Link href="/contact" className="light-link">
              Request manpower <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            {/* Buyers call before they fill a form (owner, 21 Dec 2026); hidden
                from a visitor the context reads as a job seeker (src/context/css.ts). */}
            <p className="hero-seeker ctx-aud-default">
              Or call
              <a href={businessPhoneHref} className="tabular-nums">
                <Phone size={18} aria-hidden="true" /> {businessPhone.display}
              </a>
            </p>
            <p className="hero-seeker">
              Looking for work?
              <JobsLink path="/jobs" locale="en-IN">
                See jobs <ArrowRight size={18} aria-hidden="true" />
              </JobsLink>
            </p>
          </div>
        </div>
      </section>
      <ClientStrip />
      <section className="capability-section home-supply">
        <div className="site-shell">
          <div className="section-intro">
            <p className="eyebrow">WHAT WE SUPPLY</p>
            <div>
              <h2>
                Manpower for the
                <br />
                work you run.
              </h2>
              <p>Sized to your headcount and shifts, with our supervisor on the floor.</p>
            </div>
          </div>
          <div className="capability-list">
            {servicePages.map((s) => (
              <Link className="capability-row" key={s.slug} href={`/services/${s.slug}`}>
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <ArrowUpRight size={24} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link href="/services" className="text-link">
            All services <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      {/* Why teams use us, with the statutory work inside it: one dark band
          where there were two sections (owner, 22 Dec 2026). */}
      <section id="introduction" className="compliance-feature home-run">
        <div className="site-shell compliance-inner">
          <h2>
            You run the line.
            <br />
            We run the team.
          </h2>
          <ul className="home-run-list">
            {benefits.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
            <li>
              <h3>Payroll and compliance, handled.</h3>
              <p>
                Wages, EPF, ESIC, Professional Tax, LWF and the registers are ours. You get one invoice, with every
                record open to your audit.
              </p>
              <Link href="/compliance" className="light-link">
                How we handle compliance <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>
      {/* Every market's buyer page, linked from the home page so search
          engines weigh them (27 Oct 2026). Same list and order as
          /locations; the visitor context moves their market first. */}
      <section className="site-shell home-intro home-locations">
        <p className="eyebrow">WHERE WE SUPPLY</p>
        <div>
          <h2>
            Manpower near your site, <br className="hidden sm:block" />
            and what a manday costs.
          </h2>
          <p>
            One unskilled worker, for one day: the minimum wage of the place with the statutory dues on it. Our service
            charge is added to this.
          </p>
          {/* Each place with its own day cost (src/content/manday-cost.ts), the
              answer buyers look for first (owner, 22 Dec 2026). */}
          <MarketList
            items={locationHubItems().map((item) => ({ ...item, text: marketDayCost(item.cluster) }))}
            side="business"
            surface="home"
            className="location-areas location-costs"
          />
          <p className="link-row">
            <Link href="/services#manday-rate" className="text-link">
              How a manday rate is built <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href={LOCATIONS_PATH} className="text-link">
              All locations <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>
      <section className="home-faq" id="questions">
        <div className="site-shell home-faq-inner">
          <div>
            <h2>Questions.</h2>
            <p className="faq-call ctx-aud-default">
              Rather talk it through? Call{" "}
              <a href={businessPhoneHref}>{businessPhone.display}</a>
            </p>
          </div>
          <div className="faq-prose">
            {homeFaqs.map((f) => (
              <div key={f.question}>
                <h3>{f.question}</h3>
                <p>{f.answer}</p>
                {f.link && f.link.href !== "/services#manday-rate" && (
                  <Link href={f.link.href} className="text-link mt-2">
                    {f.link.label} <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
            <Link href={FAQ_PATH} className="text-link">
              More questions <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <CtaBlock />
    </>
  );
}
