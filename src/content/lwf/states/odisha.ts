import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Odisha (checked 1 Dec 2026): the Odisha Labour Welfare Fund Act, 2005
 * (Orissa Act 14 of 2005; Labour Directorate copy, headed 1996): s.2(b) who
 * is an employee and who is left out, s.2(d) establishments (twenty persons
 * for shops and others), s.10(2) the worker's share deducted from wages,
 * s.10(3) recovery as a Payment of Wages Act claim. Odisha Labour Welfare
 * Fund Rules, 2015 (S.R.O. 73/2016): rule 6(1) ₹20 worker, ₹40 employer
 * "per year"; rule 6(2) both shares before 15 January and 15 July, for the
 * workers on the register up to 31 December and 30 June, with Form F (for
 * the half-year); rule 8 the fifteen-day notice. The Rules do not split the
 * yearly amounts between the two dates, so the scheme is yearly and the page
 * says so. Left out: s.9 interest (worded for unpaid accumulations and
 * fines).
 */
export const lwfState: LwfStateDetail = {
  slug: "odisha",
  name: "Odisha",
  title: "Odisha Labour Welfare Fund 2026: Rates, Due Dates",
  description:
    "Odisha LWF: ₹20 a year from each worker and ₹40 from the employer, for factories and units with 20+ persons, paid with Form F by 15 January and 15 July.",
  heading: "Labour Welfare Fund in Odisha.",
  lede: "₹20 a year from each worker and ₹40 a year from the employer for each worker. The employer pays both shares before 15 January and 15 July, with a statement in Form F.",
  glance: [
    { label: "Employee contribution", note: "per year", value: "₹20" },
    { label: "Employer contribution", note: "per year", value: "₹40", key: true },
    { label: "Applicable from", note: "shops and other establishments", value: "20 persons" },
    { label: "Due date", value: "15 Jan, 15 Jul" },
  ],
  figure: {
    heading: "₹60 a year for each worker.",
    intro: "Not a share of wages: ₹20 from the worker and ₹40 from the employer, whatever the wage.",
  },
  calculator: { intro: "For a full year, by the workers on the register." },
  scheme: {
    period: "year",
    bands: [{ worker: 20, employer: 40 }],
    dueMonths: [1, 7],
    dueLabel: "before 15 January and 15 July",
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories and motor transport undertakings. Shops and commercial establishments, societies and trusts carrying on a business or trade included, that employ twenty or more persons, or did on any working day in the last twelve months." },
        { label: "Who counts", text: "Anyone employed for hire or reward in the establishment: skilled or unskilled, manual, supervisory, clerical or technical. There is no wage limit." },
        { label: "Left out", text: "People employed mainly as managers, supervisors who do mainly managerial work, apprentices and part-time employees. Government establishments other than factories are outside the Act." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹20 a year, which the employer may deduct from wages." },
        { label: "Employer", text: "₹40 a year for each worker." },
        { label: "Since", text: "Set by the Odisha Labour Welfare Fund Rules, 2015, in force from 28 January 2016." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares, before 15 January for the workers on the register up to 31 December, and before 15 July for those up to 30 June, each with a Form F statement." },
        { label: "Each instalment", text: "The Rules fix ₹20 and ₹40 a year and the two dates, but do not say how much falls on each. Confirm the split with the Odisha Labour Welfare Board." },
        { label: "Paid late", text: "The Welfare Commissioner can serve a notice to pay within fifteen days. Unpaid sums can be recovered from the employer as a claim under the Payment of Wages Act, 1936." },
      ],
    },
  ],
  pay: {
    text: "The Odisha Labour Welfare Board takes deposits through State Bank of India's SB Collect (state Odisha, Odisha Labour Welfare Board, category 'Sums to be deposited for Labour Welfare'), or by NEFT or RTGS to its account.",
    link: { href: "https://sbcollect.sbi.bank.in/sbicollect/icollecthome.htm", label: "SBI Collect" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Odisha?",
      answer: "₹20 a year from each worker and ₹40 a year from the employer for each worker, under the Odisha Labour Welfare Fund Rules, 2015. The employer pays both before 15 January and 15 July, with Form F.",
    },
    {
      question: "Is it ₹20 at each date, or ₹20 for the year?",
      answer: "The Rules say ₹20 and ₹40 per year. They name two payment dates but not the amount for each, so confirm each instalment with the Odisha Labour Welfare Board.",
    },
    {
      question: "Which shops are covered?",
      answer: "Shops, commercial establishments, societies and trusts with twenty or more persons on any working day in the last twelve months. Factories and motor transport undertakings are covered without that headcount test.",
    },
  ],
  sources: ["od-lwf-act", "od-lwf-rules", "od-lwf-pay"],
  documents: [
    {
      id: "od-lwf-act",
      title: "Odisha Labour Welfare Fund Act, 2005 (section 2: who it covers; section 10: contributions)",
      number: "Orissa Act 14 of 2005",
      date: "2005-11-28",
      authority: "Government of Odisha (India Code)",
      url: "https://indiacode.gov.in/server/api/core/bitstreams/8142bf61-0fe1-41ac-b790-0cb21b41e53b/content",
    },
    {
      id: "od-lwf-rules",
      title: "Odisha Labour Welfare Fund Rules, 2015 (rule 6: ₹20 from the worker and ₹40 from the employer a year, before 15 January and 15 July, with Form F)",
      number: "S.R.O. No. 73/2016",
      date: "2016-01-27",
      authority: "Labour & ESI Department, Government of Odisha",
      url: "https://olwboard.labdirodisha.gov.in/sites/default/files/acts/Odisha%20Labour%20Welfare%20Fund%20Rules.pdf",
    },
    {
      id: "od-lwf-pay",
      title: "Odisha Labour Welfare Board: contributions before 15 January and 15 July, deposited through SB Collect or NEFT/RTGS",
      number: "e-Citizen page",
      date: "2026-01-16",
      authority: "Odisha Labour Welfare Board",
      url: "https://olwboard.labdirodisha.gov.in/?q=node/65",
    },
  ],
  hub: { covers: "Factories, transport, shops with 20+ persons", worker: "₹20 a year", employer: "₹40 a year", due: "15 January and 15 July" },
  checked: "2026-12-01",
};
