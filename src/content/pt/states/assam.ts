import type { PtStateDetail } from "../types";

/**
 * Assam, read on 1 Dec 2026 against the Assam Professions, Trades, Callings
 * and Employments Taxation Act, 1947 (Commissioner of Taxes' consolidated
 * copy: ss.3, 3A, 4, 5, 5A, 7, 12A, 12B), Assam Act XXVIII of 2021 (s.3
 * Explanation, new s.5B, s.7(3) penalty), the Rules of 1947 (rule 12) and
 * Finance (Taxation) notification eCF No.169350/124 of 1 Apr 2025, in force
 * on its publication on 2 Apr 2025. Band edges as the notification prints
 * them: up to ₹15,000; ₹15,001 or more but less than ₹25,000; ₹25,000 and
 * more.
 *
 * Left out, not confirmed: the Assam PTCE Taxation (Amendment) Act, 2022
 * (seen only in search results, not read) and the return cycle on the
 * Commissioner of Taxes' new portal.
 */
export const ptState: PtStateDetail = {
  slug: "assam",
  name: "Assam",
  frame: "monthly",
  slabs: [
    { from: 0, to: 15000, tax: 0 },
    { from: 15001, to: 24999, tax: 180 },
    { from: 25000, tax: 208 },
  ],
  title: "Professional Tax in Assam 2026: Slabs, Due Date",
  description:
    "Assam professional tax for employers: nil up to ₹15,000 a month, ₹180 from ₹15,001, ₹208 from ₹25,000. Form III and the tax are due by the next month's end.",
  heading: "Professional Tax in Assam.",
  lede: "A worker earning ₹25,000 or more in a month pays ₹208, and one earning ₹15,001 to ₹24,999 pays ₹180. The employer deducts it and pays it with the Form III return by the last day of the next month.",
  glance: [
    { label: "From a salary of", note: "a month", value: "₹15,001" },
    { label: "₹15,001 to ₹24,999", note: "a month", value: "₹180" },
    { label: "₹25,000 or more", note: "a month", value: "₹208", key: true },
    { label: "Due", note: "of the next month, with Form III", value: "Last day" },
  ],
  updatedFrom: "Assam's Act and the Finance (Taxation) Department",
  figure: {
    heading: "Three bands on the month's salary.",
    intro: "In force since 2 April 2025, when the Finance (Taxation) Department replaced the salary entry in the Schedule. The top band comes to ₹2,496 a year.",
  },
  calculatorNote: "The employer deducts it from salary and pays it with the Form III return by the last day of the following month.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose salary or wage for the month is above ₹15,000. A person on leave counts as in employment." },
        { label: "Left out", text: "Members of the armed forces, meaning those under the Army, Navy or Air Force Acts serving or posted in Assam, and registered co-operative societies." },
        { label: "Two employers", text: "A worker with more than one employer, or also covered by another entry in the Schedule, can give the employer a certificate and pay the tax directly. The employer then does not deduct it." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply for a certificate of registration within 90 days of becoming liable. An employer already registered under the Assam GST, VAT, Specified Lands, Agricultural Income Tax or Electricity Duty Acts is deemed registered, and must still pay and file returns." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it. The employer owes it whether or not it was deducted." },
        { label: "Monthly return", text: "File Form III for each month by the last day of the next month, after paying the full tax into the treasury. A return without proof of payment is not treated as filed." },
        { label: "Longer periods", text: "On an application in Form IIIA, an employer can be allowed quarterly, half-yearly or annual returns. It then pays the period's tax in advance, within 30 days of the period's start." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "2% of the unpaid tax for each month or part of a month." },
        { label: "Late return", text: "Up to ₹100 for each day of delay, at most ₹5,000." },
        { label: "Penalty", text: "50% to 200% of the tax due, where it is not paid by the date in the notice of demand." },
        { label: "Not registered", text: "Up to ₹20 for each day an employer delays applying, and up to ₹1,000 for false information in the application." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Licences", text: "No authority may register a person, or grant or renew a licence, permit or registration, until that person's professional tax is paid. For a contractor, that covers the licences and registrations it renews." },
        { label: "GST-registered", text: "A contractor registered under Assam GST or VAT is deemed registered under this Act, so it owes the deductions and returns for its workers without a separate certificate." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Assam?",
      answer: "Three bands on the month's salary or wage: nil up to ₹15,000, ₹180 from ₹15,001 to below ₹25,000, and ₹208 from ₹25,000. These rates apply from 2 April 2025.",
    },
    {
      question: "When is professional tax due in Assam?",
      answer: "By the last day of the month after the salary month. The employer pays the full tax into the treasury and files the Form III return for that month with proof of payment.",
    },
    {
      question: "Do I need a separate professional tax registration if I have GST in Assam?",
      answer: "No. Since the 2021 amendment, an employer registered under Assam GST, VAT or the other listed State Acts is deemed registered under the professional tax Act. It must still deduct, pay and file returns.",
    },
  ],
  sourceIds: ["as-pt-2025", "as-pt-act", "as-pt-act-returns", "as-pt-act-interest", "as-pt-2021", "as-pt-rules", "constitution-276"],
  sources: [
    {
      id: "as-pt-2025",
      title: "Modification of Rate of Tax: Schedule entry 1 substituted (up to ₹15,000 nil; ₹15,001 to below ₹25,000 ₹180 a month; ₹25,000 and more ₹208 a month), Assam Gazette Extraordinary No. 139",
      number: "eCF No.169350/124",
      date: "2025-04-01",
      authority: "Finance (Taxation) Department, Government of Assam",
      url: "https://tax.assam.gov.in/AssamTimsInfo/GST/FORMATS/No.%20139%20169350-124%20Dated%2001-04-25.pdf",
    },
    {
      id: "as-pt-act",
      title: "Assam Professions, Trades, Callings and Employments Taxation Act, 1947, Chapter I (section 3: liability and exemptions; section 3A: licences; section 5: the employer deducts and pays; section 5A: registration) (Commissioner of Taxes copy)",
      number: "Assam Act VI of 1947",
      date: "1947-04-01",
      authority: "Commissioner of Taxes, Assam",
      url: "https://tax.assam.gov.in/circular/circular/apt/act/ch1.pdf",
    },
    {
      id: "as-pt-act-returns",
      title: "Assam Professions, Trades, Callings and Employments Taxation Act, 1947, Chapter III (section 7: returns with proof of payment) (Commissioner of Taxes copy)",
      number: "Assam Act VI of 1947",
      date: "1947-04-01",
      authority: "Commissioner of Taxes, Assam",
      url: "https://tax.assam.gov.in/circular/circular/apt/act/ch3.pdf",
    },
    {
      id: "as-pt-act-interest",
      title: "Assam Professions, Trades, Callings and Employments Taxation Act, 1947, Chapter V (section 12A: interest at 2% a month; section 12B: penalty for non-payment) (Commissioner of Taxes copy)",
      number: "Assam Act VI of 1947",
      date: "1947-04-01",
      authority: "Commissioner of Taxes, Assam",
      url: "https://tax.assam.gov.in/circular/circular/apt/act/ch5.pdf",
    },
    {
      id: "as-pt-2021",
      title: "Assam Professions, Trades, Callings and Employments Taxation (Amendment) Act, 2021 (armed forces defined; section 5B: deemed registration for GST and VAT registrants; section 7(3): ₹100 a day, at most ₹5,000, for a late return), Assam Gazette Extraordinary No. 419",
      number: "Assam Act XXVIII of 2021; LGL.55/2005/46",
      date: "2021-09-16",
      authority: "Legislative Department, Government of Assam",
      url: "https://tax.assam.gov.in/AssamTimsInfo/GST/FORMATS/APTC%20(Amendment)%20Act,%202021.pdf",
    },
    {
      id: "as-pt-rules",
      title: "Assam Professions, Trades, Callings and Employments Taxation Rules, 1947 (rule 12: monthly Form III return by the last day of the next month; Form IIIA for longer periods) (Commissioner of Taxes copy)",
      number: "BB.94/45/72",
      date: "1947-10-21",
      authority: "Commissioner of Taxes, Assam",
      url: "https://tax.assam.gov.in/circular/circular/apt/rules/apt.pdf",
    },
  ],
  hub: { amount: "₹180 or ₹208 a month", who: "Salary above ₹15,000 in the month" },
  checked: "2026-12-01",
};
