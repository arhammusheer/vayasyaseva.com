import { localePath, localesOf, type Locale } from "./i18n";
import { jobsLocale } from "@/lib/i18n";
import { quickApplyCopy } from "@/content/pages/quick-apply";
import { jobsCopy } from "@/content/pages/jobs";
import { getJobRole } from "@/content/pages/job-roles";
import { getJobHub } from "@/content/pages/job-hubs";
import { getJobCluster, jobClusters } from "@/content/pages/job-clusters";
import { JOB_ROLE_SLUGS, JOB_HUB_SLUGS, isJobRole, type JobRole } from "./talent-intake/rules";
import { locationCopyIn, locationPages } from "@/content/locations";
import { servicePages } from "@/content/service-pages";
import { ptStates } from "@/content/pt";
import { seStates } from "@/content/se";
import { lwfStates } from "@/content/lwf";
import { HOLIDAY_YEAR, holidayStates } from "@/content/holidays";
import { holidayStatus } from "@/content/holidays/list";
import { HOLIDAY_STATE_SLUGS, LWF_STATE_SLUGS, PT_STATE_SLUGS, SE_STATE_SLUGS, holidayStatePath, lwfStatePath, ptStatePath, seStatePath } from "@/content/registry/identifiers";

export type ShareContent = { key: string; path: string; locale: Locale; variant: string; heading: string; description: string; eyebrow: string };
export const shareKey = (path: string, locale: Locale, variant = "") => `${locale}:${path}:${variant}`;

const COMMON: Record<string, { heading: string; description: string }> = {
  "/": { heading: "Workforce.\nWith care.", description: "Contract labour and industrial services, with the workers on our payroll." },
  "/services": { heading: "Contract labour for factories,\nwarehouses and facilities.", description: "Factory, loading and unloading, and housekeeping workers, and how an engagement runs." },
  "/about": { heading: "People at the heart\nof work.", description: "Meet Vayasya Seva: a contract labour and industrial services company." },
  "/faq": { heading: "Questions,\nanswered.", description: "Pricing, manpower, payroll and compliance: what buyers ask us most." },
  "/services/facility-management": { heading: "Facility management\nservices.", description: "Housekeeping, washroom, pantry and gardening staff for factories and offices." },
  "/compliance/pf-esi-consultants-bengaluru": { heading: "PF and ESI consultants\nin Bengaluru.", description: "For companies: registration, monthly returns, pending dues and notices." },
  "/compliance": { heading: "Labour compliance:\nthe records we keep.", description: "Registers, payroll, EPF, ESIC, PT and LWF for every worker on your site." },
  "/vayasya-setu": { heading: "Vayasya Setu.", description: "Attendance, wage and challan records for your site, each month." },
  "/contact": { heading: "Let’s discuss\nyour requirement.", description: "Talk to our team about workforce, site services or a project." },
  "/brand": { heading: "The Vayasya Seva\nbrand.", description: "Our identity, typography, colours and official brand resources." },
  "/privacy": { heading: "Your information.\nHandled with care.", description: "How Vayasya Seva uses information shared through this website." },
  "/terms": { heading: "Using the\nVayasya Seva website.", description: "Terms of use, public information and access to our website." },
  "/minimum-wages": { heading: "Minimum wages\nby state.", description: "Current rates by skill level, each from the state's own notification." },
  "/minimum-wages/uttarakhand": { heading: "Minimum wages\nin Uttarakhand.", description: "Monthly rates by skill level, basic wage and VDA, from the notification." },
  "/minimum-wages/uttar-pradesh": { heading: "Minimum wages\nin Uttar Pradesh.", description: "Rates by district category and skill level, basic wage and VDA." },
  "/gratuity": { heading: "Gratuity for\nemployers.", description: "15 days' wages a year, after five years or one on a fixed term, up to ₹20 lakh." },
  "/ctc-calculator": { heading: "What one\nworker costs.", description: "The minimum wage, every due on top, and the cost a day." },
  "/bonus": { heading: "Statutory\nbonus.", description: "8.33% to 20% of wages, for workers on up to ₹21,000, by 30 November." },
  "/epf": { heading: "EPF for\nemployers.", description: "The ₹25,000 ceiling, the 12% split, due dates and contract workers." },
  "/esic": { heading: "ESIC for\nemployers.", description: "3.25% and 0.75% on wages up to ₹21,000, paid by the 15th." },
  "/professional-tax": { heading: "Professional Tax\nby state.", description: "The slabs in every state that levies it, and the ₹2,500 a year cap." },
  "/resources": { heading: "Labour law\nresources.", description: "Minimum wages, holidays, Shops Act, Professional Tax and LWF by state; EPF, ESIC, bonus and gratuity." },
  "/shops-and-establishments": { heading: "Shops and\nEstablishments.", description: "Who registers in each state, the fee, how long it lasts, and the working day." },
  "/holidays": { heading: "Holidays\nin 2027.", description: "The government lists notified so far, and every state's factory holidays law." },
  "/professional-tax/karnataka": { heading: "Professional Tax\nin Karnataka.", description: "₹200 a month on ₹25,000 or more, ₹300 in February." },
  "/labour-welfare-fund/haryana": { heading: "Labour Welfare Fund\nin Haryana.", description: "0.2% of wages up to ₹35 a month, twice that from the employer." },
  "/labour-welfare-fund/delhi": { heading: "Labour Welfare Fund\nin Delhi.", description: "₹0.75 from the worker and ₹2.25 from the employer, each half-year." },
  "/labour-welfare-fund": { heading: "Labour Welfare Fund\nby state.", description: "Who it covers, what the worker and employer pay, and when it is due." },
  "/minimum-wages/vda": { heading: "VDA revisions\nby state.", description: "The allowance in force, when it changed, and which revisions are due." },
  "/minimum-wages/how-we-check": { heading: "How we check\nminimum wages.", description: "Where the rates come from, when we check them, and how to report an error." },
  "/minimum-wages/delhi": { heading: "Minimum wages\nin Delhi.", description: "Monthly and daily rates by skill level, from the Labour Department's order." },
  "/minimum-wages/haryana": { heading: "Minimum wages\nin Haryana.", description: "Monthly and daily rates by skill level, from the state's notification." },
  "/minimum-wages/punjab": { heading: "Minimum wages\nin Punjab.", description: "Monthly and daily rates by skill level, from the state's notification." },
  "/minimum-wages/karnataka": { heading: "Minimum wages\nin Karnataka.", description: "Basic wage plus VDA by zone and skill, from the 22 May 2026 notification." },
  "/minimum-wages/andhra-pradesh": { heading: "Minimum wages\nin Andhra Pradesh.", description: "Every scheduled employment, basic wage plus VDA, from the state's notifications." },
  "/minimum-wages/gujarat": { heading: "Minimum wages\nin Gujarat.", description: "Day rates by zone and work, basic wage plus special allowance, from the state's notifications." },
  "/minimum-wages/central": { heading: "Central sphere\nminimum wages.", description: "Day rates by area and skill, basic wage plus VDA, from the Centre's orders." },
  "/locations": { heading: "Where we\nsupply manpower.", description: "Andhra Pradesh, Bengaluru, Delhi NCR, Punjab, Telangana and Uttarakhand, each with its own page." },
};

// Professional Tax and holiday state pages, from their own data (1 Dec 2026).
for (const slug of PT_STATE_SLUGS) {
  const d = ptStates[slug];
  COMMON[ptStatePath(slug)] = { heading: `Professional Tax\nin ${d.name}.`, description: `${d.hub.amount}. ${d.hub.who}.` };
}
for (const slug of LWF_STATE_SLUGS) {
  const d = lwfStates[slug];
  if (d.scheme && !COMMON[lwfStatePath(slug)]) COMMON[lwfStatePath(slug)] = { heading: `Labour Welfare Fund\nin ${d.name}.`, description: d.lede.split(". ")[0].replace(/\.$/, "") + "." };
}
for (const slug of SE_STATE_SLUGS) {
  const d = seStates[slug];
  COMMON[seStatePath(slug)] = { heading: `Shops and Establishments\nin ${d.name}.`, description: `Register: ${d.hub.register}. Fee: ${d.hub.fee}. ${d.hub.validity}.` };
}
for (const slug of HOLIDAY_STATE_SLUGS) {
  const d = holidayStates[slug];
  COMMON[holidayStatePath(slug)] = { heading: `${d.name}\nholiday list ${HOLIDAY_YEAR}.`, description: d.lists[HOLIDAY_YEAR] ? `${holidayStatus(d, HOLIDAY_YEAR)}. Factories and shops: ${d.hub.factory}.` : `Factories and shops: ${d.hub.factory}.` };
}

export { quickShareVariant } from "./share-variant";

export function getShareContent(path: string, locale: Locale = "en-IN", variant = ""): ShareContent {
  let heading = COMMON[path]?.heading ?? "Vayasya Seva";
  // No place in the defaults: a page with no card of its own names no market.
  let description = COMMON[path]?.description ?? "Contract labour and industrial services.";
  let eyebrow = path.startsWith("/minimum-wages") ? "MINIMUM WAGES · REFERENCE" : "VAYASYA SEVA";
  if (path === "/jobs") {
    const t = jobsCopy[jobsLocale(locale)]; heading = t.heading; description = t.lede; eyebrow = t.eyebrow;
  } else if (path.startsWith("/jobs/") && path !== "/jobs/apply") {
    const slug = path.slice("/jobs/".length);
    const cluster = getJobCluster(slug, locale);
    const content = getJobRole(slug, locale) ?? getJobHub(slug, locale);
    if (cluster) { heading = cluster.heading; description = cluster.lede; eyebrow = cluster.eyebrow; }
    else if (content) { heading = content.heading; description = content.lede; eyebrow = jobsCopy[jobsLocale(locale)].eyebrow; }
  } else if (path === "/jobs/apply") {
    const t = quickApplyCopy[jobsLocale(locale)];
    heading = t.heading; description = t.lede; eyebrow = t.eyebrow;
    const slug = variant.replace(/^role-/, "");
    const role = isJobRole(slug) ? getJobRole(slug, locale) : undefined;
    const hub = variant.startsWith("hub-") ? getJobHub(variant.slice(4), locale) : undefined;
    if (role) { heading = role.heading; description = t.lede; }
    if (hub) { heading = hub.heading; description = t.lede; }
  } else if (locationPages.has(path)) {
    const p = locationCopyIn(locationPages.get(path)!, locale); heading = p.heading; description = p.lede; eyebrow = locale === "en-IN" ? `LOCATIONS · ${p.name.toUpperCase()}` : p.name;
  } else if (path.startsWith("/services/")) {
    const t = servicePages.find((s) => path === `/services/${s.slug}`);
    if (t) { heading = t.heading; description = t.description; eyebrow = t.name; }
  } else if (path === "/contact" && variant === "assessment") {
    heading = "Let’s understand\nyour site."; description = "Share your roles, headcount, shifts and timing to discuss a site assessment."; eyebrow = "SITE ASSESSMENT";
  } else if (path === "/contact" && variant === "compliance") {
    heading = "Get compliance\nhelp."; description = "EPF, ESIC, PT, LWF, licences and registers: we guide you and connect you with CAs and labour lawyers."; eyebrow = "COMPLIANCE HELP · VAYASYA SEVA";
  }
  return { key: shareKey(path, locale, variant), path, locale, variant, heading, description, eyebrow };
}

export function allShareContent(): ShareContent[] {
  const paths = [...Object.keys(COMMON), "/jobs", "/jobs/apply", ...[...JOB_ROLE_SLUGS, ...JOB_HUB_SLUGS, ...jobClusters["en-IN"].map((c) => c.slug)].map((slug) => `/jobs/${slug}`), ...servicePages.map((s) => `/services/${s.slug}`), ...locationPages.keys()];
  const entries = [...new Set(paths)].flatMap((path) => localesOf(path).map((locale) => getShareContent(path, locale)));
  // Only the languages /jobs/apply is built in (local languages only, owner direction 24 Nov 2026).
  for (const locale of localesOf("/jobs/apply")) {
    for (const role of JOB_ROLE_SLUGS) entries.push(getShareContent("/jobs/apply", locale, `role-${role}`));
    for (const hub of JOB_HUB_SLUGS) entries.push(getShareContent("/jobs/apply", locale, `hub-${hub}`));
  }
  entries.push(getShareContent("/contact", "en-IN", "assessment"), getShareContent("/contact", "en-IN", "compliance"));
  return entries;
}

export function shareLanding(content: ShareContent) {
  const params = new URLSearchParams();
  if (content.variant.startsWith("role-")) params.set("role", content.variant.slice(5) as JobRole);
  if (content.variant.startsWith("hub-")) params.set("hub", content.variant.slice(4));
  if (content.variant === "assessment" || content.variant === "compliance") params.set("type", content.variant);
  return `${localePath(content.path, content.locale)}${params.size ? `?${params}` : ""}`;
}
