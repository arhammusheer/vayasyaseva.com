import { pageMetadata } from "@/lib/metadata";
import Link from "@/components/i18n/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { CtaBlock } from "@/components/sections/cta-block";
import { JsonLd, webPageSchema, breadcrumbSchema } from "@/lib/structured-data";
import { siteConfig } from "@/content/site";
import { COMPLIANCE_HELP, COMPLIANCE_RECORDS, CONTRACTOR_CHECKS, PRINCIPAL_EMPLOYER } from "@/content/compliance";
import { CONSULTANTS_PATH } from "@/content/compliance-consultants";
import { guideSources } from "@/content/guides/sources";
import { RuledRows } from "@/components/sections/ruled-rows";
import { linkable } from "@/content/registry";
import { WAGE_HUB_PATH, guidePath } from "@/content/registry/identifiers";
import { localeParams } from "@/lib/i18n";
export const dynamicParams = false;
export const generateStaticParams = localeParams("/compliance");

const TITLE = "Labour Law Compliance: PF, ESIC, LWF, Contract Licence";
const DESCRIPTION =
  "Registers, payroll, EPF, ESIC, Professional Tax, Labour Welfare Fund and the contract labour licence: what we run for each worker, and the documents you get.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/compliance" },
});

/** Reference pages, in the resources line once published. */
const resources = [
  { href: WAGE_HUB_PATH, label: "Minimum wages by state" },
  { href: guidePath("new-labour-codes"), label: "New labour codes guide" },
].filter((r) => linkable(r.href, "en-IN"));

/** The Code the principal employer's rows are read from. */
const oshCode = guideSources.find((g) => g.id === "code-osh");

export default function CompliancePage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: TITLE, description: DESCRIPTION, url: "/compliance" })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Compliance", href: "/compliance" },
        ])}
      />
      <PageHero
        title="Labour compliance: the records we keep."
        lede="What we keep for every worker on your site, what the law asks of you as principal employer, and what to check before you clear a contractor’s bill."
      />
      <Section>
        <div className="biz-split">
          <h2 className="text-4xl font-medium">For every worker.</h2>
          <div>
            <RuledRows items={COMPLIANCE_RECORDS} topics />
            <p className="compliance-line">
              <span>Registered under EPF and ESIC.</span>
              <Link href="/about" className="text-link">
                Company details on About <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a href={`mailto:${siteConfig.email}?subject=Compliance%20documents`} className="text-link">
                Request compliance documents <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </Section>
      <Section id="principal-employer" variant="subtle" className="scroll-mt-20">
        <div className="biz-split">
          <div>
            <h2 className="text-4xl font-medium">You are the principal employer.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              When workers come through a contractor, the contractor employs them and your company is the principal
              employer. The law still holds you to these.
            </p>
          </div>
          <div>
            <RuledRows items={PRINCIPAL_EMPLOYER} topics />
            {oshCode?.url && (
              <p className="biz-source">
                From the{" "}
                <a href={oshCode.url} target="_blank" rel="noopener">
                  Occupational Safety, Health and Working Conditions Code, 2020
                </a>
                , sections 2(1)(p), 24, 45, 53, 55 and 57. State rules add their own forms.
              </p>
            )}
          </div>
        </div>
      </Section>
      <Section>
        <div className="biz-split">
          <h2 className="text-4xl font-medium">Before you clear a contractor’s bill.</h2>
          <div>
            <RuledRows items={CONTRACTOR_CHECKS} />
            {resources.length > 0 && (
              <p className="link-row mt-8">
                {resources.map((r) => (
                  <Link key={r.href} href={r.href} className="text-link">
                    {r.label} <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                ))}
              </p>
            )}
          </div>
        </div>
      </Section>
      <Section id="help" variant="subtle" className="scroll-mt-20">
        <div className="biz-split">
          <h2 className="text-4xl font-medium">{COMPLIANCE_HELP.heading}</h2>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">{COMPLIANCE_HELP.text}</p>
            <div className="link-row mt-6">
              <Link href={COMPLIANCE_HELP.href} className="text-link">
                {COMPLIANCE_HELP.label} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href={CONSULTANTS_PATH} className="text-link">
                PF and ESI consultants in Bengaluru <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
      <CtaBlock />
    </>
  );
}
