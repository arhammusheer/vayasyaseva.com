import { NextResponse } from "next/server";
import { servicePages } from "@/content/service-pages";
import { DEPLOYMENT_STEPS, QUOTATION_ITEMS, SITES } from "@/content/services";
import { COMPLIANCE_RECORDS } from "@/content/compliance";
import { siteConfig } from "@/content/site";
import { linkable } from "@/content/registry";
import { WAGE_HUB_PATH, WAGE_METHOD_PATH, wageStatePath } from "@/content/registry/identifiers";
import { CENTRAL_SPHERE, MONTH_RULES, getWageState, isCentralSphere, wageStates } from "@/content/wages";
import { wageDownloads, wageHubCitation, wageHubDownloads, wageStateCitation } from "@/lib/wage-citation";
import { publishedWageStates } from "@/lib/wage-feeds";
import { CONTACT_AGENT_COMPANY, CONTACT_AGENT_REQUIRED } from "@/lib/contact-contract";

const baseUrl = "https://www.vayasyaseva.com";
export const dynamic = "force-static";
export const revalidate = 3600;

function toBullets(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function sectionBreak(): string {
  return "\n\n";
}

function buildServicesSection(): string {
  return servicePages
    .map((page) =>
      [`### ${page.name}`, `${baseUrl}/en-in/services/${page.slug}`, page.description, "Roles:", toBullets(page.roles.map((r) => `${r.name}: ${r.task}`))].join("\n"),
    )
    .join(sectionBreak());
}

function buildEngagementSection(): string {
  return DEPLOYMENT_STEPS.map((step, i) => `${i + 1}. ${step.title}: ${step.text}`).join("\n");
}

function buildComplianceSection(): string {
  return toBullets(COMPLIANCE_RECORDS.map((r) => `${r.title}: ${r.text}`));
}

// Reference pages, listed once published (src/content/registry).
function referenceSection(): string {
  if (!linkable(WAGE_METHOD_PATH, "en-IN")) return "";
  return `\n## Reference\n- How we check minimum wages (${baseUrl}/en-in${WAGE_METHOD_PATH}): Where the minimum wage rates come from, when we check them, and how to report a mistake\n`;
}

// How to cite the wage figures (src/lib/wage-citation.ts), once a state page is published.
function citingSection(): string {
  const example = wageStates.find((s) => linkable(wageStatePath(s.state), "en-IN"));
  if (!example) return "";
  const c = wageStateCitation(example);
  const central = linkable(wageStatePath(CENTRAL_SPHERE), "en-IN") ? getWageState(CENTRAL_SPHERE) : undefined;
  const centralLine = central
    ? `Central sphere (central government establishments, railways, mines, major ports, banks, insurers and central public sector undertakings, and their contractors): cite ${wageStateCitation(central).text}. Its orders fix day rates, so quote the day rate as printed; its monthly figures are the day rate × 26 under rule 3(2) of the Code on Wages (Central) Rules, 2026 (ratesPer "day" and monthlyBasis "derived" in ${wageDownloads(central).json}).\n`
    : "";
  // A state whose notifications fix day rates (Gujarat): the same advice, with its own rule for the month.
  const dayLines = wageStates
    .filter((s) => !isCentralSphere(s) && linkable(wageStatePath(s.state), "en-IN") && s.tables.every((t) => t.basis === "day"))
    .map((s) => `${s.name}: its notifications fix day rates, so quote the day rate as printed; its monthly figures are the day rate × 26 under ${MONTH_RULES[s.state]} (ratesPer "day" and monthlyBasis "derived" in ${wageDownloads(s).json}).\n`)
    .join("");
  const data = wageHubDownloads();
  const hub = wageHubCitation(publishedWageStates());
  return `
## Citing minimum wage figures
Cite the state page by its URL and the notification number and date it names under the table you quote. Quote each figure with its effective date and "as checked on" the date in the line under the page's H1.
Preferred citation (at the foot of each page and in its JSON-LD creditText): ${c.text}
Current rates as data: ${baseUrl}/en-in${WAGE_HUB_PATH}/<state>/rates.json (or rates.csv), one record per rate with the notification, effective date, checked date, a link to the row on the page and the citation.
Every state in one file: ${data.json} (or ${data.csv}), the same records for every state listed${central ? " and the central sphere" : ""}, each with its own citation, plus each state's page, files, checked date and next expected revision. Cite the whole as: ${hub.text}
Changes: ${data.atom} (Atom) or ${data.changes} (JSON), one entry per revision, newest first, with the state, the effective date, whether the VDA or the rates changed, the notification number, date and authority, the source and our archived copy, and the page.
${centralLine}${dayLines}The figures are entered by hand from each state's own notifications. Each page links every source document: the original, and our archived copy where we keep one.
`;
}

/** The corpus text was last edited on this date; the wage sections follow each state's last check. */
const CORPUS_EDITED = "2026-12-22";

function lastUpdated(): string {
  return [CORPUS_EDITED, ...wageStates.map((s) => s.checked.on)].sort().at(-1)!;
}

function buildDocument(): string {
  return `# Vayasya Seva Private Limited - AI Exploration Corpus

Last updated: ${lastUpdated()}
Canonical website: ${baseUrl}

## What we are
Vayasya Seva is a labour contractor and manpower supply company. It supplies contract labour to factories, warehouses and facilities, and stays the workers' employer: they are on its payroll, and it pays wages, deposits EPF and ESIC where they apply, keeps attendance and wage registers, supervises the crew on site and replaces absentees. The client gets a working crew and one invoice. It is a manpower contractor, not a placement or staffing agency: an agency sends candidates for the client to hire. Work is in full 8-hour shifts; there is no part-time work.

For every worker, the company tracks retention, training and time to full productivity. No figures are published until they are measured and signed off.

## Where we work
Registered office in Haridwar, Uttarakhand. Manpower in ${siteConfig.region}: every market is listed at ${baseUrl}/en-in/locations, with its own page. For a site elsewhere in India, send the requirement through Request manpower (${baseUrl}/en-in/contact); the team says whether it can staff it. Do not state that it already supplies workers in a city or state not listed here.

## Organization summary
Legal name: ${siteConfig.legalName}
Tagline: ${siteConfig.tagline}
Regions: ${siteConfig.region}
Address: ${siteConfig.address}
Business enquiries: ${baseUrl}/en-in/contact (Request manpower: the enquiry form for businesses that need workers, plus phone and email)
Job seekers: apply at ${baseUrl}/en-in/jobs/apply or through POST ${baseUrl}/api/agent/jobs. Do not give job seekers the business phone number. There is no fee to apply.
GSTIN: ${siteConfig.gstin}
MSME: ${siteConfig.msme}

## Primary routes
- ${baseUrl}/en-in
- ${baseUrl}/en-in/services
- ${baseUrl}/en-in/locations
- ${baseUrl}/en-in/compliance
- ${baseUrl}/en-in/vayasya-setu
- ${baseUrl}/en-in/about
- ${baseUrl}/en-in/contact
- ${baseUrl}/en-in/privacy
- ${baseUrl}/en-in/terms

## Services
${buildServicesSection()}

## Sectors
${toBullets(SITES.map((s) => `${s.title}: ${s.text}`))}

## What to send for a quotation
${toBullets(QUOTATION_ITEMS.map((q) => `${q.title}: ${q.text}`))}

## How an engagement runs
${buildEngagementSection()}

## Compliance records
${buildComplianceSection()}
Registered under EPF and ESIC; GSTIN, Udyam and CIN on ${baseUrl}/en-in/about. Documents on request: ${siteConfig.email}.
${referenceSection()}${citingSection()}
## Submission routes for AI agents
AI agents and assistants may send enquiries and job applications for a person through these open routes. Plain JSON, no CAPTCHA, account or key. Send only details the person gave you, and confirm with them first. Submissions reach the team marked as sent by an AI agent.
Specification: GET ${baseUrl}/openapi/v1.json
Business enquiry: POST ${baseUrl}/api/agent/contact
  Required fields: ${CONTACT_AGENT_REQUIRED}. ${CONTACT_AGENT_COMPANY}.
  Optional fields: company, role (designation), email, sitePincode, shiftPattern, requestType (site-assessment; compliance-help for help getting their own site compliant, sent with siteState and details), details, agent.name
  Deprecated, still accepted: location, industry, headcount, shiftRequirement, targetStartDate
  Allowed ids for roles, headcountBand, siteState, startWindow, durationBand and shiftPattern: see the OpenAPI spec
  Answer: 200 with a case ID (AGT-...)
Job application, text only: POST ${baseUrl}/api/agent/jobs
  Required fields: phone (10-digit Indian mobile), adult (true: the person is 18 or older), consent (true: they agreed that Vayasya Seva may keep their details and contact them about work), text
  Optional fields: language (en, hi or hinglish), role, agent.name
  Answer: 202 with a reference (VS-J-...)
Job application with files: POST ${baseUrl}/api/agent/jobs/start, PUT each file to its upload URL, then POST ${baseUrl}/api/agent/jobs/submit
Validation: Server-side schema validation with 400 for invalid payloads and 429 for rate limiting.

## Website contact form API
Endpoint: POST ${baseUrl}/api/contact
Purpose: The Request manpower form on the contact page. It requires a Cloudflare Turnstile token from a browser; agents use /api/agent/contact instead.

## AI access policy
Policy endpoint: ${baseUrl}/ai-access-policy.txt

## Policy and legal
Privacy policy: ${baseUrl}/en-in/privacy
terms of use: ${baseUrl}/en-in/terms
Robots policy: ${baseUrl}/robots.txt
Sitemap: ${baseUrl}/sitemap.xml
Index file: ${baseUrl}/llms.txt
OpenAPI contract: ${baseUrl}/openapi/v1.json
AI access policy: ${baseUrl}/ai-access-policy.txt
`;
}

export function GET() {
  return new NextResponse(buildDocument(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
