import { ArrowUpRight, Phone } from "lucide-react";
import Link from "@/components/i18n/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { CtaBlock } from "@/components/sections/cta-block";
import { FaqSection } from "@/components/sections/faq-section";
import { RuledRows } from "@/components/sections/ruled-rows";
import { Button } from "@/components/ui/button";
import { businessPhone, businessPhoneHref } from "@/content/business-contact";
import { COMPLIANCE_HELP } from "@/content/compliance";
import { pfEsiConsultants as page } from "@/content/compliance-consultants";
import { localeParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, serviceLandingSchema, webPageSchema } from "@/lib/structured-data";

export const dynamicParams = false;
export const generateStaticParams = localeParams(page.path);
export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, alternates: { canonical: page.path } });

/** Compliance help for companies in Bengaluru (src/content/compliance-consultants.ts). */
export default function PfEsiConsultantsPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: page.metaTitle, description: page.description, url: page.path })} />
      <JsonLd
        data={{
          ...serviceLandingSchema({ name: page.name, description: page.description, url: page.path }),
          serviceType: "Labour law compliance help",
          areaServed: { "@type": "Place", name: "Bengaluru" },
        }}
      />
      <PageHero
        crumbs={<Breadcrumbs path={page.path} locale="en-IN" name={page.name} />}
        title={page.heading}
        lede={page.lede}
        compact
        footnote={
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
            <Button asChild size="lg">
              <Link href={page.contact}>
                {COMPLIANCE_HELP.label} <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <a href={businessPhoneHref} className="text-link mt-0 tabular-nums">
              <Phone size={18} aria-hidden="true" /> {businessPhone.display}
            </a>
          </div>
        }
      />
      <Section>
        <div className="biz-split">
          <h2 className="text-4xl font-medium">{page.helpHeading}</h2>
          <RuledRows items={page.help} />
        </div>
      </Section>
      <section id="due-dates" className="service-guide">
        <div className="site-shell biz-split">
          <div>
            <h2 className="text-4xl font-medium">{page.dues.heading}</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed">{page.dues.intro}</p>
          </div>
          <div>
            <table className="svc-table">
              <thead>
                <tr>
                  <td />
                  {page.dues.head.map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.dues.rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">
                      <Link href={r.href} className="dues-name-link">{r.name}</Link>
                    </th>
                    {r.cells.map((c, i) => (
                      <td key={page.dues.head[i]} data-label={page.dues.head[i]}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="svc-note">{page.dues.note}</p>
          </div>
        </div>
      </section>
      <Section>
        <h2 className="text-4xl font-medium">{page.stepsHeading}</h2>
        <ol className="ref-steps mt-10">
          {page.steps.map((s, i) => (
            <li key={s.title}>
              <span className="n" aria-hidden="true">{i + 1}</span>
              <p className="when">{s.title}</p>
              <p className="detail">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <FaqSection variant="subtle" items={page.faqs} open />
      <CtaBlock variant="compliance" href={page.contact} />
    </>
  );
}
