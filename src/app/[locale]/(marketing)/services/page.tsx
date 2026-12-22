import { pageMetadata } from "@/lib/metadata";
import Link from "@/components/i18n/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { RuledRows } from "@/components/sections/ruled-rows";
import { CtaBlock } from "@/components/sections/cta-block";
import { JsonLd, webPageSchema, breadcrumbSchema, servicePageSchema } from "@/lib/structured-data";
import { servicePages } from "@/content/service-pages";
import { COMPLIANCE_SERVICE } from "@/content/compliance";
import { CONSULTANTS_PATH } from "@/content/compliance-consultants";
import { serviceMarketLinks } from "@/components/pages/service-market";
import { DEPLOYMENT_STEPS, QUOTATION_ITEMS, SITES } from "@/content/services";
import { rateStates } from "@/content/manday-cost";
import { RateState } from "@/components/sections/rate-state";
import { businessPhone, businessPhoneHref } from "@/content/business-contact";
import { Button } from "@/components/ui/button";
import { localeParams } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = localeParams("/services");

const TITLE = "Contract Labour Services: Roles, Rates, Quotation";
const DESCRIPTION =
  "Factory, loading, housekeeping and facility management staff on contract: how a manday rate is built, and what to send for a manpower supply quotation.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
});

/**
 * Whose rate shows under "How a manday rate is built" when nothing says
 * where the visitor's site is: one statewide rate and every due in play,
 * so the reader sees each line. Everyone else gets their own state (the
 * visitor context, .ctx-rate in src/context/css.ts), and can change it.
 */
const FIXED_RATE = "HR";

const CITY_PAGES = [
  { label: "Housekeeping and facility management in", links: serviceMarketLinks("housekeeping") },
  { label: "PF and ESI consultants in", links: [{ href: CONSULTANTS_PATH, name: "Bengaluru" }] },
];

/** The services hub: what we supply, the sites, how the rate is built, what to send for a quotation, and how deployment starts. */
export default function ServicesPage() {
  const rates = rateStates();
  const mark = (region: string) => ({ "data-r": region, "data-fixed": region === FIXED_RATE ? "" : undefined });
  return (
    <>
      <JsonLd data={webPageSchema({ type: "CollectionPage", name: TITLE, description: DESCRIPTION, url: "/services" })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ])}
      />
      <JsonLd data={servicePageSchema(servicePages)} />
      <PageHero
        title="Contract labour and manpower supply."
        lede="Supervised workers for factories, warehouses and premises. Here is what we supply, how the rate is built and what to send us for a quotation."
        footnote={
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
            <Button asChild size="lg">
              <Link href="/contact">
                Request manpower <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <a href={businessPhoneHref} className="text-link mt-0 tabular-nums">
              <Phone size={18} aria-hidden="true" /> {businessPhone.display}
            </a>
          </div>
        }
      />
      <section className="capability-section home-supply">
        <div className="site-shell">
          <div className="capability-list">
            {servicePages.map((s) => (
              <Link className="capability-row" key={s.slug} href={`/services/${s.slug}`}>
                <h2>{s.name}</h2>
                <p>{s.summary}</p>
                <ArrowUpRight size={24} aria-hidden="true" />
              </Link>
            ))}
            <Link className="capability-row" href={COMPLIANCE_SERVICE.href}>
              <h2>{COMPLIANCE_SERVICE.name}</h2>
              <p>{COMPLIANCE_SERVICE.summary}</p>
              <ArrowUpRight size={24} aria-hidden="true" />
            </Link>
          </div>
          {/* The services with a page of their own for a city. */}
          <div className="svc-cities">
            {CITY_PAGES.map((s) => (
              <nav key={s.label} aria-label={`${s.label} by city`}>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <ul className="link-row mt-2">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-link">
                        {l.name} <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </section>
      <Section id="sectors" className="scroll-mt-20">
        <div className="biz-split">
          <h2 className="text-4xl font-medium">Sites we staff.</h2>
          <RuledRows items={SITES} />
        </div>
      </Section>
      <section id="manday-rate" className="compliance-feature rate-band">
        <div className="site-shell biz-split">
          <div>
            <h2>How a manday rate is built.</h2>
            <RateState states={rates.map((r) => ({ region: r.region, name: r.place }))} fixed={FIXED_RATE} />
            <div className="ctx-rate">
              {rates.map((r) => (
                <div key={r.region} {...mark(r.region)}>
                  <p className="rate-intro">
                    One unskilled worker {r.where}, on the minimum wage from {r.from}. The month’s cost is divided by {r.days}{" "}
                    working days.
                  </p>
                  <p className="rate-figure">
                    {r.day} <span>a manday, before our service charge</span>
                  </p>
                  {r.otherZones.length > 0 && (
                    <ul className="rate-zones">
                      {r.otherZones.map((z) => (
                        <li key={z.where}>
                          <strong>{z.day}</strong> {z.where}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="ctx-rate">
            {rates.map((r) => (
              <div key={r.region} {...mark(r.region)}>
                <table className="rate-lines">
                  <caption className="sr-only">Manday rate for one unskilled worker {r.where}, a month</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Line</th>
                      <th scope="col">Amount a month</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.lines.map((l) => (
                      <tr key={l.name}>
                        <th scope="row">
                          {l.name} <span>{l.how}</span>
                        </th>
                        <td>{l.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row">Cost a month</th>
                      <td>{r.month}</td>
                    </tr>
                  </tfoot>
                </table>
                <p className="link-row">
                  <Link href={r.calculator} className="light-link">
                    CTC for other grades in {r.place} <ArrowRight size={19} aria-hidden="true" />
                  </Link>
                </p>
              </div>
            ))}
            <p className="rate-note">
              Our service charge is agreed with you before anyone starts, and GST is charged on the bill. Skilled and
              semi-skilled grades start from their own minimum wage.
            </p>
          </div>
        </div>
      </section>
      <Section id="quotation" className="scroll-mt-20">
        <div className="biz-split">
          <div>
            <h2 className="text-4xl font-medium">What to send for a quotation.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Six things decide a manpower supply quotation. Send what you have; we work out the rest at the site visit.
            </p>
            <Link href="/contact" className="text-link">
              Request manpower <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <RuledRows items={QUOTATION_ITEMS} />
        </div>
      </Section>
      <Section variant="subtle" id="engagement">
        <h2 className="text-4xl font-medium">How deployment starts.</h2>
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
      <CtaBlock />
    </>
  );
}
