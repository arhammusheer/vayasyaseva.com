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
  name: "PF and ESI consultants in Bengaluru",
  metaTitle: "PF and ESI Consultants in Bangalore for Employers",
  description:
    "PF and ESI consultants in Bangalore for companies: registration, monthly returns, pending dues, Professional Tax, LWF, labour licence and inspection notices.",
  heading: "PF and ESI consultants in Bengaluru for companies.",
  lede: "We check what is pending in your PF, ESI, PT and LWF. The CAs, labour lawyers and compliance consultants of the Vayasya Network then handle the registration, returns and notices.",
  // The form's place id, so the enquiry says Bengaluru.
  contact: "/contact?type=compliance#location=bengaluru",
  helpHeading: "Statutory compliance services for employers.",
  help: [
    { title: "PF and ESI registration", text: "We check whether it is applicable to your company and share the list of documents. The consultant files the application." },
    { title: "Monthly challans and returns", text: "Filing of PF ECR, ESI contribution and Form 5-A for Professional Tax, as per the due dates." },
    { title: "Pending PF and ESI dues", text: "Month-wise and employee-wise calculation of the pending contribution, interest and damages." },
    { title: "Notices and inspections", text: "A labour lawyer or consultant checks your records and drafts the reply to EPFO, ESIC or Labour Department notices." },
    { title: "Contract labour licence", text: "We check whether the licence is applicable to you or your contractor, and help with the application." },
    { title: "Registers and wage slips", text: "Muster roll, wage register and wage slips prepared as per your attendance and payroll data." },
  ],
  dues: {
    heading: "PF, ESI and PT due dates in Karnataka.",
    intro: "Statutory dues payable by a company in Bengaluru, with due dates and charges for late payment.",
    head: ["Applicable to", "Due date", "Late payment"],
    rows: [
      { name: "PF (EPF)", href: "/epf", cells: ["Companies with 20 or more employees", "15th of the following month, along with ECR", "Interest 12% p.a., plus damages of 0.25% to 1% per month"] },
      { name: "ESI (ESIC)", href: "/esic", cells: ["Companies with 10 or more employees, for wages up to ₹21,000 per month", "15th of the following month", "Interest 12% p.a., plus damages of 1% per month"] },
      { name: "Professional Tax", href: "/professional-tax/karnataka", cells: ["Employees with salary of ₹25,000 or more per month", "20th of the following month, with Form 5-A", "Interest 1.5% per month, and 10% penalty after notice"] },
      { name: "Labour Welfare Fund", href: "/labour-welfare-fund/karnataka", cells: ["Factories, and shops and offices with 10 or more employees", "15 January, for the previous year", "Interest 12% p.a. for three months, 18% p.a. after that"] },
    ],
    note: "Click on any name for the complete rules, with the Act or notification.",
  },
  stepsHeading: "How we work.",
  steps: [
    { title: "Share your details", text: "Headcount, pending months and type of compliance, through the enquiry form or on call." },
    { title: "Compliance check", text: "We go through your attendance and payroll records and calculate the pending dues with interest." },
    { title: "Filing by consultant", text: "The CA, consultant or labour lawyer from the Vayasya Network handles the registration, return or notice." },
  ],
  faqs: [
    {
      question: "Is PF registration mandatory for my company?",
      answer: "Yes, Provident Fund (PF) registration is mandatory if your company has 20 or more employees. Contract workers and employees above the wage ceiling are also counted. Once covered, PF remains applicable even if the headcount comes down later.",
      link: { href: "/epf", label: "EPF rules for employers" },
      category: "compliance",
    },
    {
      question: "Is ESI registration mandatory for my company?",
      answer: "Yes, if your company has 10 or more employees and the area is notified for ESIC benefits. Employees with wages up to ₹21,000 per month are covered.",
      link: { href: "/esic", label: "ESIC rules for employers" },
      category: "compliance",
    },
    {
      question: "Who will file our PF and ESI returns?",
      answer: "CAs and labour law consultants of the Vayasya Network. We first check your records and calculate the dues, and then the consultant does the filing.",
      category: "compliance",
    },
    {
      question: "Our contractor has not deposited PF. Is our company liable?",
      answer: "Yes. As principal employer, your company is liable for the PF and ESI of contract workers, and can recover the amount from the contractor’s bills. Ask for the PF and ESI challans before clearing every monthly bill.",
      link: { href: "/compliance#principal-employer", label: "Responsibilities of the principal employer" },
      category: "compliance",
    },
    {
      question: "Do you help with PF withdrawal?",
      answer: "No, this service is only for companies. For PF withdrawal or transfer, employees can use the EPFO member portal or the UMANG app.",
      category: "compliance",
    },
  ] satisfies FaqItem[],
};
