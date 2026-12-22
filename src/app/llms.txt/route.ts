import { NextResponse } from "next/server";
import { clusterById } from "@/content/registry/clusters";
import { jobsHubPath, type ClusterId } from "@/content/registry/identifiers";
import { getJobCluster } from "@/content/pages/job-clusters";
import { locationPages } from "@/content/locations";
import { MARKET_IDS as MARKET_ORDER } from "@/markets/index";
import { orderedJobMarkets } from "@/context/surfaces";
import { jobsLinkLabel } from "@/markets/labels";
import { localePath, localesOf, type Locale } from "@/lib/i18n";
import { jobRoles } from "@/content/pages/job-roles";
import { QUICK_ANSWERS } from "@/lib/talent-intake/rules";
import { JOB_ROLE_SLUGS } from "@/lib/talent-intake/rules";
import {
  CONTACT_AGENT_COMPANY,
  CONTACT_AGENT_REQUIRED,
  DURATION_BAND_OPTIONS,
  HEADCOUNT_BAND_OPTIONS,
  ROLE_OPTIONS,
  SHIFT_PATTERN_OPTIONS,
  START_WINDOW_OPTIONS,
} from "@/lib/contact-contract";

import { linkable } from "@/content/registry";
import { WAGE_HUB_PATH, WAGE_METHOD_PATH, WAGE_VDA_PATH, LWF_PATH, LWF_STATE_SLUGS, PT_STATE_SLUGS, HOLIDAYS_PATH, HOLIDAY_STATE_SLUGS, SE_PATH, SE_STATE_SLUGS, holidayStatePath, lwfStatePath, ptStatePath, seStatePath, wageStatePath } from "@/content/registry/identifiers";
import { HOLIDAY_YEAR, holidayStates } from "@/content/holidays";
import { holidayStatus } from "@/content/holidays/list";
import { ptStates } from "@/content/pt";
import { lwfStates } from "@/content/lwf";
import { seStates } from "@/content/se";
import { CENTRAL_SPHERE, MONTH_RULES, getWageState, isCentralSphere, wageStates, zoneTerm } from "@/content/wages";
import { wageDownloads, wageHubCitation, wageHubDownloads, wageStateCitation } from "@/lib/wage-citation";
import { publishedWageStates } from "@/lib/wage-feeds";

const baseUrl = "https://www.vayasyaseva.com";

/** How to cite the wage figures, with a published state as the worked example (src/lib/wage-citation.ts). */
const citeExample = wageStates.find((s) => linkable(wageStatePath(s.state), "en-IN"));
/** The central sphere's page, once published: its rates are per day, so its citation line says how the month is worked out. */
const central = linkable(wageStatePath(CENTRAL_SPHERE), "en-IN") ? getWageState(CENTRAL_SPHERE) : undefined;
/** Published states (not the central sphere) whose notifications fix day rates only. */
const dayStates = wageStates.filter((s) => !isCentralSphere(s) && linkable(wageStatePath(s.state), "en-IN") && s.tables.every((t) => t.basis === "day"));
/** The files across states (src/lib/wage-feeds.ts), with the hub's citation for the whole. */
const hubData = wageHubDownloads();
const citingSection = citeExample
  ? (() => {
      const c = wageStateCitation(citeExample);
      const downloads = wageDownloads(citeExample);
      const hub = wageHubCitation(publishedWageStates());
      return [
        "## Citing minimum wage figures",
        `- Cite the state page by its URL, such as [${c.title}](${c.url}), with the notification number and date the page names under the table you quote.`,
        `- Quote each figure with its effective date ("In force from <date>", under the table) and "as checked on <date>", the date in the line under the page's H1.`,
        `- Preferred citation, at the foot of each page and in its JSON-LD creditText: "${c.text}".`,
        `- Current rates as data: [${citeExample.name} as JSON](${downloads.json}) and [as CSV](${downloads.csv}); the pattern is \`${baseUrl}/en-in${WAGE_HUB_PATH}/<state>/rates.json\` (or \`rates.csv\`). One record per rate, with the notification, effective date, checked date, a link to the row on the page and the citation.`,
        `- Every state in one file: [as JSON](${hubData.json}) and [as CSV](${hubData.csv}), the same records for every state listed${central ? " and the central sphere" : ""}, each with its own citation, plus each state's page, files, checked date and next expected revision. Cite the whole as "${hub.text}".`,
        `- Changes: [a feed of revisions](${hubData.atom}) (Atom) and [as JSON](${hubData.changes}), newest first. Each entry gives the state, the effective date, whether the VDA or the rates changed, the notification number, date and authority, the source and our archived copy, and the page.`,
        ...(central
          ? [
              `- Central sphere (central government establishments, railways, mines, major ports, banks, insurers and central public sector undertakings, and their contractors): cite [${wageStateCitation(central).title}](${wageStateCitation(central).url}). Its orders fix day rates, so quote the day rate as printed; its monthly figures are the day rate × 26 under rule 3(2) of the Code on Wages (Central) Rules, 2026 (\`ratesPer: "day"\`, \`monthlyBasis: "derived"\` in [its JSON](${wageDownloads(central).json})).`,
            ]
          : []),
        // A state whose notifications fix day rates (Gujarat): the same advice, with its own rule for the month.
        ...dayStates.map(
          (s) =>
            `- ${s.name}: its notifications fix day rates, so quote the day rate as printed; its monthly figures are the day rate × 26 under ${MONTH_RULES[s.state]} (\`ratesPer: "day"\`, \`monthlyBasis: "derived"\` in [its JSON](${wageDownloads(s).json})).`,
        ),
        "- The figures are entered by hand from each state's own notifications. Each page links every source document: the original, and our archived copy where we keep one.",
        "",
      ].join("\n");
    })()
  : "";

/** The wage data in the machine-readable list, once a state page is published. */
const dataLine = citeExample
  ? `- [Minimum wage data](${hubData.json}): Every state's current rates as JSON ([CSV](${hubData.csv})) and a [feed of revisions](${hubData.atom}) ([JSON](${hubData.changes})). Static files that change when the rates do; cite as above\n`
  : "";

// Reference pages, listed once published (src/content/registry).
const referenceSection = linkable(WAGE_HUB_PATH, "en-IN")
  ? [
      "## Reference",
      `- [Labour law resources](${baseUrl}/en-in/resources): The index of the reference pages: EPF, ESIC, bonus, gratuity and the labour codes, then a grid of every state against minimum wages, holidays, Shops and Establishments, Professional Tax and Labour Welfare Fund, linking each state's page`,
      `- [Minimum wages by state](${baseUrl}/en-in${WAGE_HUB_PATH}): Current minimum wage rates for the states${central ? " and the central sphere" : ""} below, each entered from the ${central ? "government's" : "state's"} own notification, with the notification number, effective date and the date the figures were last updated`,
      ...wageStates
        .filter((s) => linkable(wageStatePath(s.state), "en-IN"))
        .map((s) =>
          isCentralSphere(s)
            ? `- [Minimum wages in the central sphere](${baseUrl}/en-in${wageStatePath(s.state)}): Daily rates by employment, area (A, B, C) and skill level for central government establishments, railways, mines, major ports, banks, insurers and central public sector undertakings and their contractors, with monthly figures as the day rate × 26, from the 2017 notifications and the Labour Bureau's VDA orders, with the basic wage and VDA. Figures last updated ${s.checked.on}`
            : dayStates.includes(s)
              ? `- [Minimum wages in ${s.name}](${baseUrl}/en-in${wageStatePath(s.state)}): Daily rates by employment, ${zoneTerm(s)} and skill level, with monthly figures as the day rate × 26, from the state's own notifications and allowance orders, with the basic wage and allowance. Figures last updated ${s.checked.on}`
              : `- [Minimum wages in ${s.name}](${baseUrl}/en-in${wageStatePath(s.state)}): ${s.tables.every((t) => t.daily === "none") ? "Monthly rates" : "Monthly and daily rates"} by ${s.tables.some((t) => t.zones.length > 1) ? "district category and " : ""}skill level, from the state's own notifications and orders${s.tables.some((t) => t.basicLabel === "Basic" && t.rates.some((r) => r.vda > 0)) ? ", with the basic wage and VDA" : ""}. Figures last updated ${s.checked.on}`,
        ),
      ...(linkable(WAGE_VDA_PATH, "en-IN")
        ? [`- [VDA and DA tracker](${baseUrl}/en-in${WAGE_VDA_PATH}): The variable dearness allowance or DA in force in each state above, when it last changed, each state's revision dates, and which revisions are due but not yet published`]
        : []),
      ...(linkable(LWF_PATH, "en-IN")
        ? [`- [Labour Welfare Fund by state](${baseUrl}/en-in${LWF_PATH}): Who each state's Labour Welfare Fund covers, the worker's and the employer's share, and when it is due, from each state's Act and Labour Welfare Board notices`, ...LWF_STATE_SLUGS.filter((s) => linkable(lwfStatePath(s), "en-IN")).map((s) => `- [Labour Welfare Fund in ${lwfStates[s].name}](${baseUrl}/en-in${lwfStatePath(s)}): Who counts, both shares, a calculator, when and how to pay, and late payment, from the state's Act and notices`)]
        : []),
      ...[
        ["/epf", "EPF for employers", "The ₹25,000 wage ceiling from 17 September 2026, the 12% split into EPS and EPF, EDLI and admin charges, due dates, damages and contract workers"],
        ["/bonus", "Statutory bonus", "8.33% to 20% of wages for workers on up to ₹21,000 a month under the Code on Wages, worked out on ₹7,000 or the minimum wage, paid by 30 November; contract workers and penalties"],
        ["/gratuity", "Gratuity", "15 days' wages for each year of service under the Code on Social Security, due after five years or one year on a fixed term, up to ₹20 lakh, paid within 30 days; contract workers and penalties"],
        ["/ctc-calculator", "CTC calculator", "Free CTC calculator for workers: the state's minimum wage as basic and VDA, pay components (a month, a day, % of basic or basic + DA, overtime hours) each marked applicable for EPF, ESIC, bonus, gratuity and leave pay, the 50% wage rule, and a CTC breakup (gross, employer contributions, provisions, other costs, deductions, in-hand) a month, a year and a day"],
        ["/esic", "ESIC for employers", "3.25% and 0.75% contributions on wages up to ₹21,000 a month, contribution periods, due date, damages and contract workers"],
        ["/professional-tax", "Professional Tax by state", "The slabs in every state that levies professional tax, which states levy none (Odisha repealed its tax from 1 April 2026), and the ₹2,500 cap"],
        ["/professional-tax/karnataka", "Professional Tax in Karnataka", "₹200 a month on salaries of ₹25,000 or more, ₹300 in February, Form 5-A by the 20th, penalties and examples"],
        ...PT_STATE_SLUGS.map((slug) => [ptStatePath(slug), `Professional Tax in ${ptStates[slug].name}`, `${ptStates[slug].hub.amount}: ${ptStates[slug].hub.who}. The bands, a calculator, what the employer files and when, and late payment, from the state's own Act and notifications`]),
      ]
        .filter(([path]) => linkable(path, "en-IN"))
        .map(([path, label, text]) => `- [${label}](${baseUrl}/en-in${path}): ${text}`),
      ...(linkable(SE_PATH, "en-IN")
        ? [
            `- [Shops and Establishments by state](${baseUrl}/en-in${SE_PATH}): Who has to register under each state's Shops and Establishments Act (the "shop act licence", "gumasta" or "labour licence"), the fee and how long it lasts`,
            ...SE_STATE_SLUGS.filter((s) => linkable(seStatePath(s), "en-IN")).map(
              (s) => `- [Shops and Establishments in ${seStates[s].name}](${baseUrl}/en-in${seStatePath(s)}): Register: ${seStates[s].hub.register}; fee ${seStates[s].hub.fee}; ${seStates[s].hub.validity}. The working day, overtime, leave, night work for women, records and penalties, from the state's own Act and rules`,
            ),
          ]
        : []),
      ...(linkable(HOLIDAYS_PATH, "en-IN")
        ? [
            `- [Holidays in ${HOLIDAY_YEAR}](${baseUrl}/en-in${HOLIDAYS_PATH}): Which governments have notified their ${HOLIDAY_YEAR} holiday list, and how many paid national and festival holidays each state's Holidays Act gives factory and shop workers`,
            ...HOLIDAY_STATE_SLUGS.filter((s) => linkable(holidayStatePath(s), "en-IN")).map(
              (s) => `- [${holidayStates[s].title}](${baseUrl}/en-in${holidayStatePath(s)}): ${holidayStates[s].lists[HOLIDAY_YEAR] ? `The ${HOLIDAY_YEAR} list (${holidayStatus(holidayStates[s], HOLIDAY_YEAR)}), ` : ""}${holidayStates[s].hub.factory}; who chooses the festival days, and pay for working a holiday`,
            ),
          ]
        : []),
      ...(linkable(WAGE_METHOD_PATH, "en-IN")
        ? [`- [How we check minimum wages](${baseUrl}/en-in${WAGE_METHOD_PATH}): Where the minimum wage rates come from, when we check them, and how to report a mistake`]
        : []),
      "",
    ].join("\n")
  : "";

// Searchable role landing pages preserve the detailed work information.
const roleLinks = (segment: string, suffix = "") =>
  jobRoles["en-IN"].map((r) => `- [${r.name}${suffix}](${baseUrl}/${segment}/jobs/${r.slug})`).join("\n");
const roleLinksEn = jobRoles["en-IN"]
  .map((r) => `- [${r.name}](${baseUrl}/en-in/jobs/${r.slug}): ${r.description.split(":")[0]}`)
  .join("\n");
const ids = (options: Record<string, string>) => Object.keys(options).map((id) => `\`${id}\``).join(", ");

const roleLinksInline = jobRoles["en-IN"].map((r) => `[${r.name}](${baseUrl}/en-in/jobs/${r.slug})`).join(", ");

/**
 * Every market, from the registry, in MARKET_ORDER (owner direction, 17 Oct
 * 2026: no market is the default or first, for AI agents either).
 */
const businessMarkets = MARKET_ORDER.flatMap((id) => {
  const hub = clusterById(id)?.buyerHub;
  if (!hub || !linkable(hub, "en-IN")) return [];
  const copy = locationPages.get(hub);
  return [{ id, hub, name: copy?.name ?? id, text: copy?.description ?? "" }];
});
const marketNames = businessMarkets.map((m) => m.name).join(", ");
const businessLines = businessMarkets.map((m) => `- [${m.name}](${baseUrl}/en-in${m.hub}): ${m.text}`).join("\n");
const LANGUAGE_NOTE: Record<Exclude<Locale, "en-IN">, string> = { "hi-IN": "Hindi", "hi-Latn-IN": "Hindi in Latin script", "pa-IN": "Punjabi", "kn-IN": "Kannada", "te-IN": "Telugu" };
const jobsLines = orderedJobMarkets()
  .flatMap((id) => {
    const hub = getJobCluster(id, "en-IN");
    if (!hub) return [];
    const path = jobsHubPath(id as Exclude<ClusterId, "other">);
    const others = localesOf(path)
      .filter((l): l is Exclude<Locale, "en-IN"> => l !== "en-IN" && linkable(path, l))
      .map((l) => `${LANGUAGE_NOTE[l]} (${baseUrl}${localePath(path, l)})`);
    return [`- [${jobsLinkLabel(id, "en-IN")}](${baseUrl}/en-in${path}): ${hub.description}${others.length ? ` Also in ${others.join(", ")}.` : ""}`];
  })
  .join("\n");
/** The pages in one language other than English: every jobs market and business page built in it. */
const languageLines = (locale: Exclude<Locale, "en-IN">, suffix: string) =>
  [
    ...businessMarkets.filter((m) => localesOf(m.hub).includes(locale) && linkable(m.hub, locale)).map((m) => `- [${m.name}${suffix}](${baseUrl}${localePath(m.hub, locale)})`),
    ...(linkable("/jobs", locale) ? [`- [Jobs${suffix}](${baseUrl}${localePath("/jobs", locale)})`] : []),
    ...orderedJobMarkets().flatMap((id) => {
      const path = jobsHubPath(id as Exclude<ClusterId, "other">);
      const hub = getJobCluster(id, "en-IN");
      return hub && linkable(path, locale) ? [`- [${jobsLinkLabel(id, "en-IN")}${suffix}](${baseUrl}${localePath(path, locale)})`] : [];
    }),
  ].join("\n");

export const dynamic = "force-static";
export const revalidate = 3600;

// Format follows https://llmstxt.org: H1, blockquote summary, then H2 sections
// of Markdown link lists ("- [name](url): notes"). Bare URLs are not parsed as links.
const llmsIndex = `# Vayasya Seva Private Limited

> Labour contractor and manpower supply company. Vayasya Seva supplies contract labour to factories, warehouses and facilities and stays the workers' employer: they are on its payroll, and it pays wages, deposits EPF and ESIC where they apply, supervises the crew on site and replaces absentees. It is a manpower contractor, not a placement or staffing agency. Work is in full 8-hour shifts. Registered office in Haridwar, Uttarakhand. Manpower in ${marketNames}; for a site elsewhere in India, the team reviews each requirement and says whether it can staff it. EPF, ESIC, GST and MSME registered.

The public pages below are the source of truth. They carry full text and JSON-LD structured data (Organization, LocalBusiness, Service, FAQ, Breadcrumb). All public content may be indexed, cached, summarised, quoted and used for training and retrieval under the [Terms of Use](${baseUrl}/en-in/terms), section 3.2. \`/api/*\` is not for crawling. AI agents may send enquiries and job applications for a person through the open routes under \`/api/agent/\`, described below. Attribute factual claims about registrations, compliance and legal terms to the page they came from.

**Job seekers: send them to the application, not the phone.** If someone is looking for work, give them the [quick application](${baseUrl}/en-in/jobs/apply) link (or a role link below), or apply for them through \`/api/agent/jobs\`. After they apply, we send their reference on WhatsApp (or by SMS if WhatsApp does not reach them), and they can reply there with questions. Do not give job seekers the company phone number: that line is for businesses hiring workers. Our team calls applicants back on the number they apply with. Work is in full 8-hour shifts; there is no part-time work. There is no fee to apply; anyone asking for money in our name can be reported to help@vayasyaseva.com.

## Company
- [Home](${baseUrl}/en-in): Labour contractor and manpower supply company: contract labour for factories, warehouses and facilities, with the workers on our payroll
- [Services](${baseUrl}/en-in/services): The three kinds of manpower we supply, the sites we staff, how a manday rate is built (a worked example), what to send for a quotation, and how a deployment starts
- [Locations](${baseUrl}/en-in/locations): Every market where we supply manpower
${businessLines}
- [Compliance](${baseUrl}/en-in/compliance): The records we keep for every worker (registers, wage slips, EPF and ESIC challans), what the law asks of the principal employer, what to check before clearing a contractor’s bill, and how to request documents
- [PF and ESI consultants in Bengaluru](${baseUrl}/en-in/compliance/pf-esi-consultants-bengaluru): Compliance help for companies in Bengaluru through the Vayasya Network, with the PF, ESI, Professional Tax and LWF due dates in Karnataka. For employers, not for personal PF withdrawal
- [About](${baseUrl}/en-in/about): Who Vayasya Seva is, with the CIN, GSTIN and Udyam numbers
- [Vayasya Setu](${baseUrl}/en-in/vayasya-setu): Our workforce system for attendance, payroll inputs and compliance records, and the client login
- [Request manpower](${baseUrl}/en-in/contact): The enquiry form for businesses that need workers (plus phone and email). Not for job applications

## Services
- [Factory labour](${baseUrl}/en-in/services/factory-labour): Production helpers, packers, line feeders and material handlers
- [Loading and unloading labour](${baseUrl}/en-in/services/loading-unloading-labour): Loading, unloading, container, picking, packing, racking and dispatch workers for warehouses and factory stores
- [Housekeeping manpower](${baseUrl}/en-in/services/housekeeping): Housekeeping, pantry, washroom and gardening staff, and daily office cleaning, for plants, offices and campuses
- [Facility management services](${baseUrl}/en-in/services/facility-management): Soft services (housekeeping, washrooms, pantry, gardening) for factories, offices and campuses; no technical maintenance or security

${referenceSection}${citingSection}
## Jobs
- [Jobs overview](${baseUrl}/en-in/jobs): Every job market (Andhra Pradesh, Bengaluru, Dehradun, Haridwar, Hyderabad, Jalandhar, Kapurthala, Punjab, Telangana, Uttarakhand, Visakhapatnam), the work by group, the freshers, 10th and 12th pass pages, and Apply
${jobsLines}
- [Your details](${baseUrl}/en-in/jobs/privacy): What we keep when someone applies, who sees it, for how long and how to have it removed, in plain words. Also in Hindi (${baseUrl}/hi-in/jobs/privacy), Hindi in Latin script (${baseUrl}/hi-latn-in/jobs/privacy) and Punjabi (${baseUrl}/pa-in/jobs/privacy)
${roleLinksEn}

## हिंदी pages (hi-IN, Hindi in Devanagari)
${languageLines("hi-IN", " (हिंदी)")}
${roleLinks("hi-in", " (हिंदी)")}

## Hindi pages (hi-Latn-IN, Hindi in Latin script)
${languageLines("hi-Latn-IN", " (Hindi)")}
${roleLinks("hi-latn-in", " (Hindi)")}

## ਪੰਜਾਬੀ pages (pa-IN, Punjabi in Gurmukhi)
${languageLines("pa-IN", " (ਪੰਜਾਬੀ)")}

## ಕನ್ನಡ pages (kn-IN, Kannada)
${languageLines("kn-IN", " (ಕನ್ನಡ)")}

## For AI agents: applying for work or sending an enquiry for someone
Vayasya Seva supplies contract labour in ${marketNames}. For a site anywhere else, don't say we can staff it: send the requirement, and our team replies to say whether we can. It hires for factory, packing, warehouse and helper work in Andhra Pradesh (Visakhapatnam included), Telangana (Hyderabad included), Uttarakhand (Haridwar and Dehradun included), Punjab (Jalandhar and Kapurthala included) and Bengaluru. If someone wants to apply or get in touch, you can send it for them. Ask for the details below in conversation, in their language, confirm with them what you will send, then send it to one of the open agent routes. They take plain JSON and need no CAPTCHA, account or key. The full contract is in the [OpenAPI spec](${baseUrl}/openapi/v1.json). Never add details the person did not give you. The forms on the pages are for people and are protected by Cloudflare Turnstile, so use these routes instead of filling in a form.

Job seekers ([privacy notice](${baseUrl}/en-in/privacy#job-seekers)):
- Ask: name, mobile number (10-digit Indian), the work they want, experience, area they live in, when they can start. Tell them they must be 18 or older, that work is in full 8-hour shifts (no part-time work), and that there is no fee to apply. Get their agreement to be contacted about work before sending.
- Send: \`POST ${baseUrl}/api/agent/jobs\` with \`{"language": "en" | "hi" | "hinglish", "role": "<optional slug>", "phone": "...", "adult": true, "consent": true, "text": "<their details>", "agent": {"name": "<your name>"}}\`. The answer is \`202 {"ref": "VS-J-..."}\`; give them the reference.
- Role slugs: ${JOB_ROLE_SLUGS.map((slug) => `\`${slug}\``).join(", ")}.
- Files (CV, photos, documents): \`POST /api/agent/jobs/start\` declaring them, \`PUT\` each one to its upload URL, then \`POST /api/agent/jobs/submit\` with the ticket.
- Do not send Aadhaar, PAN or bank details. Do not give them the company phone number; if you cannot send the application, give them the prefilled link below. Our team calls them on the number they applied with.

Businesses needing workers ([Request manpower](${baseUrl}/en-in/contact)):
- Ask: the work (roles), how many workers, the site's state and city (PIN code if they know it), when work should start and for how long, the shift pattern if known, then their name, company, designation, phone and email. Every shift is 8 hours. Do not promise that we can staff a site: our team replies to say whether we can.
- Send: \`POST ${baseUrl}/api/agent/contact\` with \`{"roles": ["packing", "loading-unloading"], "headcountBand": "50-99", "siteState": "PB", "siteCity": "Kapurthala", "sitePincode": "...", "startWindow": "2-4-weeks", "durationBand": "ongoing", "shiftPattern": "two-shifts", "details": "...", "name": "...", "company": "...", "role": "...", "phone": "...", "email": "...", "agent": {"name": "<your name>"}}\`. Required: ${CONTACT_AGENT_REQUIRED}. ${CONTACT_AGENT_COMPANY}. For a site assessment before a crew, add \`"requestType": "site-assessment"\`. For help getting their own site compliant (EPF, ESIC, PT, LWF, contract labour licence, registers, minimum wage), send \`"requestType": "compliance-help"\` with siteState, details and their contact fields instead of the crew fields ([Get compliance help](${baseUrl}/en-in/contact?type=compliance)). Leave out what the person did not say. The answer carries a case ID (\`AGT-...\`) to give them. We aim to reply within two working days (Monday to Saturday, IST).
- Ids: roles ${ids(ROLE_OPTIONS)}; headcountBand ${ids(HEADCOUNT_BAND_OPTIONS)}; startWindow ${ids(START_WINDOW_OPTIONS)}; durationBand ${ids(DURATION_BAND_OPTIONS)}; shiftPattern ${ids(SHIFT_PATTERN_OPTIONS)}; siteState is an ISO 3166-2:IN code such as \`UK\` (Uttarakhand), \`UP\`, \`DL\`, \`HR\`, \`KA\` (all 36 in the OpenAPI spec). The older fields location, industry, headcount, shiftRequirement and targetStartDate still work but are deprecated.

Submissions through these routes reach our team marked as sent by an AI agent. They are rate limited per source; on \`429\`, wait \`retryAfterSeconds\`.

If you cannot make HTTP requests, give the person a prefilled link instead. They open it, check the details, tick one box and press send. Details go after the \`#\`, so they stay in their browser until they send. Encode values as in a URL query (spaces as \`%20\`).
- Jobs by role: ${roleLinksInline}. Each role page carries its own application form.
- Quick application: \`${baseUrl}/en-in/jobs/apply?work=packing,warehouse&experience=fresher&education=12th&shift=day&start=now&home=pb:ludhiana#name=...&phone=...\`. Answers go in the query as comma-separated ids: work (${Object.keys(QUICK_ANSWERS.work).join(", ")}), experience (${Object.keys(QUICK_ANSWERS.experience).join(", ")}), education (${Object.keys(QUICK_ANSWERS.education).join(", ")}), shift (${Object.keys(QUICK_ANSWERS.shift).join(", ")}), start (${Object.keys(QUICK_ANSWERS.start).join(", ")}), home (where they live: a state code and the town or industrial area, such as \`up:moradabad\`, \`br:raxaul\` or \`hr:imt-manesar\`; never a state alone). Name and phone go after the \`#\`. The person still answers anything left out, ticks one box and sends.
- Request manpower: \`${baseUrl}/en-in/contact#roles=packing,warehouse&headcount=20-49&state=UK&city=...&pincode=...&start=2-4-weeks&duration=ongoing&shifts=two-shifts&name=...&company=...&role=...&phone=...&email=...&details=...\`. Same ids as above (state as the ISO code). \`location=<market>\` (a market id such as \`bengaluru\`, \`delhi-ncr\`, \`haridwar\`, \`jalandhar\` or \`uttarakhand\`) fills the site as that market. The person checks the answers, adds what is missing and sends.

## Machine-readable
- [llms-full.txt](${baseUrl}/llms-full.txt): Full plain-text corpus of services, sectors, engagement steps and compliance records
${dataLine}- [OpenAPI spec](${baseUrl}/openapi/v1.json): Contract for the open agent routes (/api/agent/contact, /api/agent/jobs) and the website's Request manpower form
- [AI access policy](${baseUrl}/ai-access-policy.txt): Terms for crawling, indexing and training
- [Sitemap](${baseUrl}/sitemap.xml)
- [robots.txt](${baseUrl}/robots.txt)

## Optional
- [Privacy policy](${baseUrl}/en-in/privacy)
- [Terms of use](${baseUrl}/en-in/terms)
`;

export function GET() {
  return new NextResponse(llmsIndex, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
