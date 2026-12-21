import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Tamil Nadu, read against the documents on 1 Dec 2026: the Tamil Nadu
 * Labour Welfare Fund Act, 1972 (Board copy: s.2(b) who is an employee,
 * with the ₹15,000 supervisory limit of Act 8 of 2018; s.2(d)
 * establishments; s.28 recovery); rule 11-A as amended by G.O. Ms. No. 161,
 * Gazette Extraordinary No. 538, 2 Dec 2022 (₹20, ₹40 and ₹20 a year); the
 * Board's Form A (for the year ending December, ₹20 and ₹40 a head); the
 * 2023-24 Policy Note (₹20, ₹40, ₹20 every year). Due 31 January with
 * Form A. Left out: the Board-hosted rules printout's 31 July and 30 June
 * (an older text of rule 12) and the June deduction month that goes with it.
 */
export const lwfState: LwfStateDetail = {
  slug: "tamil-nadu",
  name: "Tamil Nadu",
  title: "Tamil Nadu Labour Welfare Fund 2026: Rates, Due Date",
  description:
    "Tamil Nadu LWF: ₹20 from each worker and ₹40 from the employer a year, with ₹20 from the State, paid by 31 January. Who it covers, with a calculator.",
  heading: "Labour Welfare Fund in Tamil Nadu.",
  lede: "₹20 a year from each worker and ₹40 from the employer, paid by 31 January for the year before. The Government of Tamil Nadu adds ₹20 for each worker.",
  glance: [
    { label: "Employee contribution", note: "per year", value: "₹20" },
    { label: "Employer contribution", note: "per year, per employee", value: "₹40", key: true },
    { label: "Government adds", note: "per year, per employee", value: "₹20" },
    { label: "Due date", note: "for the year before", value: "31 Jan" },
  ],
  figure: {
    heading: "₹60 a year for each worker.",
    intro: "One deposit a year for the calendar year: ₹20 from the worker and ₹40 from the employer.",
  },
  calculator: { intro: "For one year, by the employees the contribution is paid for." },
  scheme: {
    period: "year",
    bands: [{ worker: 20, employer: 40 }],
    dueMonths: [1],
    dueLabel: "by 31 January, for the year before",
    government: 20,
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories, motor transport undertakings and plantations. Catering establishments, shops and other businesses, including societies and trusts, that employed five or more persons on any working day in the last twelve months." },
        { label: "Branches", text: "Departments and branches count as one establishment, wherever they are. Government establishments that are not factories are left out." },
        { label: "Who counts", text: "Anyone employed for hire or reward for 30 days in the last twelve months: skilled or unskilled, manual, supervisory, clerical or technical." },
        { label: "Left out", text: "People employed mainly in a managerial capacity; supervisors drawing more than ₹15,000 a month; apprentices and part-time employees." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹20 a year, deducted from wages." },
        { label: "Employer", text: "₹40 a year for each worker, deposited with the worker's share." },
        { label: "Government", text: "₹20 a year for each worker, paid by the Government of Tamil Nadu." },
        { label: "Since", text: "2 December 2022, when the amounts doubled from ₹10, ₹20 and ₹10." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares for the calendar year, by 31 January of the next year, with a statement in Form A." },
        { label: "Register", text: "A copy of the year's wage register extract in Form B also goes to the Board by 31 January." },
        { label: "Paid late", text: "Unpaid sums can be recovered as arrears of land revenue." },
      ],
    },
  ],
  pay: {
    text: "Employers register the establishment and pay contributions on the Tamil Nadu Labour Welfare Board's portal.",
    link: { href: "https://lwmis.lwb.tn.gov.in", label: "Tamil Nadu Labour Welfare Board portal" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Tamil Nadu?",
      answer: "₹20 a year from each worker and ₹40 from the employer, and the Government of Tamil Nadu adds ₹20. The employer pays both shares for the calendar year by 31 January.",
    },
    {
      question: "Does a small shop in Tamil Nadu pay the Labour Welfare Fund?",
      answer: "Yes, from five persons. Shops, catering establishments and other businesses that employed five or more persons on any working day in the last twelve months are covered.",
    },
    {
      question: "Do supervisors pay Tamil Nadu's Labour Welfare Fund?",
      answer: "Only up to ₹15,000 a month. Supervisors drawing more than that are left out, as are managers, apprentices and part-time employees.",
    },
  ],
  sources: ["tn-lwf-2022", "tn-lwf-form-a", "tn-lwf-policy-2023", "tn-lwf-act"],
  documents: [
    {
      id: "tn-lwf-2022",
      title: "Amendments to the Tamil Nadu Labour Welfare Fund Rules, 1973: rule 11-A, ₹20 from the worker, ₹40 from the employer and ₹20 from the Government a year",
      number: "G.O. Ms. No. 161, Labour Welfare and Skill Development (G2); SRO A-26(b)/2022",
      date: "2022-12-02",
      authority: "Tamil Nadu Government Gazette Extraordinary No. 538",
      url: "https://lwb.tn.gov.in/uploads/labo_205/subpage_files/Gazette_538.pdf",
    },
    {
      id: "tn-lwf-form-a",
      title: "Form A: statement of contributions for the year ending December, ₹20 a head from employees and ₹40 from the employer",
      number: "Form A, rule 12(4) of the Tamil Nadu Labour Welfare Fund Rules, 1973",
      date: "2025-04-03",
      authority: "Tamil Nadu Labour Welfare Board",
      url: "https://lwb.tn.gov.in/uploads/labo_205/subpage_files/FORM%20A.pdf",
    },
    {
      id: "tn-lwf-policy-2023",
      title: "Policy Note 2023-24, Labour Welfare and Skill Development Department: ₹20 from employees, ₹40 from employers and ₹20 from the Government per worker every year",
      number: "Policy Note 2023-24, Demand No. 32",
      date: "2023-03-29",
      authority: "Government of Tamil Nadu",
      url: "https://labour.tn.gov.in/pdf/policy_note_lwsd_e_pn_2023_24.pdf",
    },
    {
      id: "tn-lwf-act",
      title: "Tamil Nadu Labour Welfare Fund Act, 1972 (section 2: who it covers; section 28: recovery) (Board copy; contribution limits before 2021)",
      number: "Tamil Nadu Act 36 of 1972",
      date: "1973-01-01",
      authority: "Tamil Nadu Labour Welfare Board",
      url: "https://lwb.tn.gov.in/uploads/labo_205/subpage_files/tnlwf_act-1972.pdf",
    },
  ],
  hub: { covers: "Factories, plantations, units with 5+ persons", worker: "₹20 a year", employer: "₹40 a year", due: "31 January" },
  checked: "2026-12-01",
};
