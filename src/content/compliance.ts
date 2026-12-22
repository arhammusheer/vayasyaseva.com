import { CONSULTANTS_PATH } from "./compliance-consultants";

/**
 * /compliance: the records we keep, what the law asks of the principal
 * employer, and the checks to make on any contractor's bill. llms-full.txt
 * reads these too. Registration numbers live on /about.
 */
export const COMPLIANCE_RECORDS = [
  { title: "Attendance and wage registers", text: "Attendance for every shift, and the wage register that follows from it." },
  { title: "Payroll and wage slips", text: "Wages for every worker, with a slip each wage period." },
  { title: "EPF and ESIC", text: "Deposited every month for the workers they apply to, and the challans sent to you." },
  { title: "Professional Tax", text: "Deducted, deposited and filed where your site’s state levies it." },
  { title: "Labour Welfare Fund", text: "Worker and employer contributions deposited where your site’s state levies it." },
  { title: "Contract labour licence", text: "Where the state and the number of workers need one, we apply for the contractor’s licence for your site." },
  { title: "Monthly review", text: "Registers, slips, challans and returns open for your monthly review and for audits." },
];

/**
 * Compliance help (owner direction, 16 Oct 2026): for employers behind on
 * their own statutory work. Its one home is /compliance#help; the wage state
 * pages and /faq link here, and the enquiry is /contact?type=compliance.
 */
export const COMPLIANCE_HELP = {
  heading: "Compliance pending? We can help.",
  text: "If EPF, ESIC, PT, LWF, contract labour licence or registers are pending in your company, we calculate the dues, guide you on regularising them, and connect you with the Vayasya Network: the CAs, labour lawyers and compliance consultants we work with.",
  href: "/contact?type=compliance",
  label: "Get compliance help",
};

/** The same service as a row on /services, for the company's own employees. */
export const COMPLIANCE_SERVICE = {
  name: "Statutory compliance",
  summary: "PF, ESI, PT and LWF help for your own employees.",
  href: "/compliance#help",
};

/**
 * Where a state page's "Any compliance pending?" line goes: the city's own
 * page where there is one, else the enquiry form.
 */
export const complianceHelpFor = (state?: string): { href: string; label: string } =>
  state === "karnataka" ? { href: CONSULTANTS_PATH, label: "PF and ESI consultants in Bengaluru" } : { href: COMPLIANCE_HELP.href, label: COMPLIANCE_HELP.label };

/**
 * What the law asks of a company that takes workers through a contractor
 * (owner, 22 Dec 2026: answer what buyers ask). Read from the Gazette copy of
 * the OSH Code on 22 Dec 2026: sections 2(1)(p), 45, 53, 55 and 57. EPF and
 * ESIC as on /epf and /esic. The page links the Code under the rows.
 */
export const PRINCIPAL_EMPLOYER = [
  { title: "Wages", text: "If the contractor does not pay, or pays short, you pay the balance and recover it from the contractor." },
  { title: "EPF and ESIC", text: "You answer for both shares if the contractor does not deposit them, and can recover them from its bills." },
  { title: "Core activity", text: "Contract labour is not allowed in your core activity, except where the work is ordinarily done through a contractor, does not need full-time workers for most of the day, or has to meet a sudden rise in volume. Loading, housekeeping, canteen work and gardening are not core unless they are your business." },
  { title: "Welfare facilities", text: "Drinking water, washrooms and first aid for contract workers are yours to provide, with rest rooms in factories of more than 50 workers and a canteen from 100. Contract workers count." },
  { title: "Contract labour licence", text: "A contractor with 50 or more contract workers needs one before the work starts. Ask to see it." },
];

/** What to look at with every monthly bill, ours included. */
export const CONTRACTOR_CHECKS = [
  { title: "Muster roll", text: "The mandays billed match the attendance for the month." },
  { title: "Wage register", text: "Paid by bank transfer, on time, at or above the minimum wage for your zone and each grade." },
  { title: "EPF and ESIC challans", text: "Paid for the same month, with the workers at your site named in the return." },
  { title: "PT and LWF", text: "Deposited where your state levies them." },
  { title: "Licence", text: "In date, and for at least the number of workers at your site." },
];
