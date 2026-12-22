import type { FaqItem } from "./types";
import { AGENCY_FAQ } from "./agency-faq";
import { servicePages } from "./service-pages";
import { WAGE_HUB_PATH } from "@/content/registry/identifiers";

/**
 * /faq: every buyer question in one place, grouped. Each question has one
 * home: the general and compliance groups live here, the service groups in
 * service-pages.ts (each market's questions are on its own page), and
 * the pages show their own group with a "More questions" link to
 * /faq#<group>. Claims follow docs/claims-register.md.
 */
export type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
  /** A topic group (a service or a place). /faq#<id> shows it with the shared groups and hides the other topics. */
  topic?: boolean;
};

export const WORKING_WITH_US: FaqItem[] = [
  {
    question: "How is the manpower priced?",
    answer:
      "Usually per manday: one rate that covers wages, the EPF and ESIC that apply, and our service charge, billed monthly. If you prefer, we can contract per piece or per kg instead.",
    link: { href: "/services#manday-rate", label: "How a manday rate is built" },
    category: "commercial",
  },
  {
    question: "How many workers, and for how long?",
    answer:
      "We’re set up for teams of about 20 workers or more, on 8-hour shifts, for three months or longer: a season, a project or years.",
    category: "commercial",
  },
  {
    question: "Where do you supply manpower?",
    answer:
      "In Andhra Pradesh (Visakhapatnam), Bengaluru, Delhi NCR, Punjab (Jalandhar and Kapurthala), Telangana (Hyderabad) and Uttarakhand (Haridwar, Dehradun and beyond). For a site elsewhere in India, tell us where it is and we’ll tell you plainly whether we can staff it.",
    link: { href: "/locations", label: "Locations" },
    category: "commercial",
  },
  AGENCY_FAQ,
  {
    question: "What happens when a worker is absent?",
    answer: "Our supervisor sends a replacement for the shift. Keeping the headcount up is our job, not yours.",
    category: "operations",
  },
  {
    question: "Who supervises the workers?",
    answer:
      "Our supervisor runs the team on your site: attendance, shift allocation and replacements, working with your site team on the day’s plan.",
    category: "operations",
  },
  {
    question: "Do you supply part-time or hourly workers?",
    answer: "No. Every shift is a full 8 hours.",
    category: "operations",
  },
  {
    question: "How do we start, and how soon can workers join?",
    answer:
      "Send the roles, headcount, shifts and start date. We aim to reply within one working day, visit the site, agree the headcount and the rate with you, and plan the deployment to your start date.",
    link: { href: "/services#quotation", label: "What to send for a quotation" },
    category: "commercial",
  },
];

export const COMPLIANCE_FAQS: FaqItem[] = [
  {
    question: "Who is the employer, and who pays PF and ESIC?",
    answer:
      "We are. The workers are on our payroll: we pay their wages, deposit EPF and ESIC where they apply, and keep their records.",
    category: "compliance",
  },
  {
    question: "What is a principal employer?",
    answer:
      "The company whose site the contract workers work at. The contractor employs and pays them, but if a contractor does not pay their wages, EPF or ESIC, the principal employer has to, and can recover it from the contractor.",
    link: { href: "/compliance#principal-employer", label: "What the law asks of you" },
    category: "compliance",
  },
  {
    question: "Do you deposit EPF and ESIC every month?",
    answer: "Yes, for every worker they apply to, and we share the challans for your review.",
    category: "compliance",
  },
  {
    question: "What about Professional Tax and Labour Welfare Fund?",
    answer:
      "They depend on the state. Where your site’s state levies them, we deduct, deposit and file them for the workers.",
    category: "compliance",
  },
  {
    question: "Does our site need a contract labour licence?",
    answer:
      "It depends on the state and the number of workers. Where one is needed, we apply for the contractor’s licence for your site. Ask us for the registration and licence details before you sign.",
    category: "compliance",
  },
  {
    question: "Do you pay at least the minimum wage?",
    answer: "Yes. We pay at least the notified rate for the state, zone, employment and skill.",
    link: { href: WAGE_HUB_PATH, label: "Minimum wages by state" },
    category: "compliance",
  },
  {
    question: "What records can we see?",
    answer:
      "Attendance and wage registers, wage slips, and the EPF and ESIC challans, every month and for any audit.",
    link: { href: "/compliance", label: "The records we keep" },
    category: "compliance",
  },
  {
    question: "Can you help us get our own workforce compliant?",
    answer:
      "Yes. We calculate the pending dues for EPF, ESIC, PT and LWF, check the licences and registers, guide you on regularising them, and connect you with the CAs, labour lawyers and compliance consultants in the Vayasya Network.",
    link: { href: "/contact?type=compliance", label: "Get compliance help" },
    category: "compliance",
  },
];

/**
 * The five on the home page: what a buyer asks before calling. Where we
 * supply is the section above them, so its question stays on /faq.
 */
const HOME_QUESTIONS = [
  "How is the manpower priced?",
  "How many workers, and for how long?",
  "What happens when a worker is absent?",
  AGENCY_FAQ.question,
  "How do we start, and how soon can workers join?",
];
export const homeFaqs: FaqItem[] = HOME_QUESTIONS.map((q) => {
  const item = WORKING_WITH_US.find((f) => f.question === q);
  if (!item) throw new Error(`The home page asks a question /faq does not have: ${q}`);
  return item;
});

export const faqGroups: FaqGroup[] = [
  { id: "working-with-us", title: "Working with us", items: WORKING_WITH_US },
  { id: "compliance", title: "Payroll and compliance", items: COMPLIANCE_FAQS },
  ...servicePages.map((s) => ({ id: s.slug, title: s.name, items: s.faqs, topic: true })),
  // No location group: each market's questions are on its own page (/locations), none is singled out here.
];

export const FAQ_PATH = "/faq";
export const faqHref = (group: string) => `${FAQ_PATH}#${group}`;
