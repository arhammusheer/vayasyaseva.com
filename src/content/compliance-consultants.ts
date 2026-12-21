import type { FaqItem } from "./types";

/**
 * /compliance/pf-esi-consultants-bengaluru (owner, 22 Dec 2026): companies in
 * Bengaluru search for a PF or ESI consultant. It is the compliance help
 * service (./compliance.ts COMPLIANCE_HELP) for one city: we work out what is
 * due, and the Vayasya Network's CAs, labour lawyers and compliance
 * consultants take the filing and the notices. Nobody in the Network is
 * named. No fee and no result is stated: neither is confirmed.
 *
 * The rates, dates and late charges repeat /epf, /esic,
 * /professional-tax/karnataka and /labour-welfare-fund/karnataka, where the
 * sources are; change them there first.
 */
export const CONSULTANTS_PATH = "/compliance/pf-esi-consultants-bengaluru";

export const pfEsiConsultants = {
  path: CONSULTANTS_PATH,
  name: "PF and ESI help in Bengaluru",
  metaTitle: "PF and ESI Consultants in Bangalore for Employers",
  description:
    "PF and ESI consultants in Bangalore for companies: registration, monthly returns, arrears, Professional Tax, LWF, labour licence and inspection notices.",
  heading: "PF and ESI consultants for companies in Bengaluru.",
  lede: "We work out what your company owes on PF, ESI and Karnataka’s own dues, and connect you with the CAs, labour lawyers and compliance consultants of the Vayasya Network.",
  // The form's place id, so the enquiry says Bengaluru.
  contact: "/contact?type=compliance#location=bengaluru",
  helpHeading: "What you can ask us for.",
  help: [
    { title: "PF and ESI registration", text: "Whether your headcount needs it, the papers to keep ready, and a consultant to file it." },
    { title: "Monthly returns", text: "The PF ECR, the ESI contribution and Form 5-A for Professional Tax, each by its due date." },
    { title: "Missed months", text: "What is due for each worker, with the interest and damages, before you deposit anything." },
    { title: "Notices and inspections", text: "A labour lawyer or consultant to read an EPFO, ESIC or Labour Department notice with you and prepare the reply." },
    { title: "Contract labour licence", text: "Whether you or your contractor needs one, and the application." },
    { title: "Registers and wage slips", text: "The registers an inspector asks for, set up from your attendance and payroll." },
  ],
  dues: {
    heading: "PF, ESI and PT due dates in Karnataka.",
    intro: "What a company in Bengaluru deposits for its workers, by when, and what a late payment costs.",
    head: ["Applies to", "Due date", "If paid late"],
    rows: [
      { name: "PF (EPF)", href: "/epf", cells: ["20 or more employees", "15th of the next month, with the ECR", "12% interest a year, plus damages of 0.25% to 1% a month"] },
      { name: "ESI (ESIC)", href: "/esic", cells: ["10 or more employees, wages up to ₹21,000", "15th of the next month", "12% interest a year, plus damages of 1% a month"] },
      { name: "Professional Tax", href: "/professional-tax/karnataka", cells: ["Salaries of ₹25,000 or more", "20th of the next month, with Form 5-A", "1.5% a month; 10% penalty after a notice"] },
      { name: "Labour Welfare Fund", href: "/labour-welfare-fund/karnataka", cells: ["Shops and offices of 10 or more, and factories", "15 January, for the year before", "12% interest a year, 18% after three months"] },
    ],
    note: "Each name opens the full rules, with the Act or notification behind them.",
  },
  stepsHeading: "How it works.",
  steps: [
    { title: "Tell us what is pending", text: "The dues, your headcount and the months. One form, or a call." },
    { title: "We work out what is due", text: "Worker by worker, from your attendance and payroll, with the late charges." },
    { title: "The Network takes it up", text: "We connect you with the CA, consultant or labour lawyer the work needs." },
  ],
  faqs: [
    {
      question: "When does a company need PF registration?",
      answer: "Once it has 20 or more employees. Contract workers and those above the wage ceiling count, and it stays covered if the headcount falls later.",
      link: { href: "/epf", label: "EPF rules for employers" },
      category: "compliance",
    },
    {
      question: "When does a company need ESI registration?",
      answer: "Once it has 10 or more employees, in an area where ESIC’s benefits are notified. Employees on wages up to ₹21,000 a month are covered.",
      link: { href: "/esic", label: "ESIC rules for employers" },
      category: "compliance",
    },
    {
      question: "Who does the filing?",
      answer: "The CAs and compliance consultants of the Vayasya Network. We work out what is due with you first, so they start with the figures and papers ready.",
      category: "compliance",
    },
    {
      question: "Our contractor has not deposited PF. Are we liable?",
      answer: "Yes. The principal employer answers for the contractor’s PF and ESI, and can recover what it pays from the contractor’s bills. Ask for the challans every month before you clear the bill.",
      link: { href: "/compliance#principal-employer", label: "What the principal employer answers for" },
      category: "compliance",
    },
    {
      question: "Can you help me withdraw my PF?",
      answer: "No, this help is for employers. To withdraw or transfer your own PF, use EPFO’s member portal or the UMANG app.",
      category: "compliance",
    },
  ] satisfies FaqItem[],
};
