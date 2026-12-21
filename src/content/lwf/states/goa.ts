import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Goa (1 Dec 2026): the Goa Labour Welfare Fund Act, 1986 (Act 4 of 1987):
 * s.2(c) who is an employee (30 continuous days in twelve months), s.2(e)
 * establishments, with no headcount, s.14(2) deduction from wages, s.24
 * recovery as arrears of land revenue. Goa Act 9 of 2015 substituted
 * s.14(1): ₹120 worker, ₹360 employer, ₹240 Government a year. Rules, 1990,
 * rule 4: Form A by 31 July and 31 January for the register on 30 June and
 * 31 December. Form A asks ₹10 and ₹30 per employee per month; the Board's
 * web page labels those monthly figures as half-yearly, so the Act and
 * Form A are followed: ₹60 and ₹180 a half-year.
 */
export const lwfState: LwfStateDetail = {
  slug: "goa",
  name: "Goa",
  title: "Goa Labour Welfare Fund 2026: Rates and Due Dates",
  description:
    "Goa LWF: ₹60 from each worker and ₹180 from the employer every half-year, with no minimum headcount, paid with Form A by 31 July and 31 January.",
  heading: "Labour Welfare Fund in Goa.",
  lede: "₹60 from each worker and ₹180 from the employer every six months, paid by 31 July and 31 January. The Government of Goa adds ₹120 for each worker.",
  glance: [
    { label: "Employee contribution", note: "each half-year, ₹120 a year", value: "₹60" },
    { label: "Employer contribution", note: "each half-year, ₹360 a year", value: "₹180", key: true },
    { label: "Applicable from", note: "no minimum headcount", value: "Any size" },
    { label: "Due date", value: "31 Jul, 31 Jan" },
  ],
  figure: {
    heading: "₹480 a year for each worker.",
    intro: "The Act sets yearly amounts, ₹120 from the worker and ₹360 from the employer, paid in two halves.",
  },
  calculator: { intro: "For one half-year, by the workers on the register on 30 June or 31 December." },
  scheme: {
    period: "half-year",
    bands: [{ worker: 60, employer: 180 }],
    dueMonths: [7, 1],
    dueLabel: "by 31 July and 31 January",
    government: 120,
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "A wide list with no minimum headcount: factories, motor transport, shops and establishments, contractors, plantations, ports and docks, inland water transport, scheduled employments, and any business, society or trust carrying on trade. Government units that are not factories are left out." },
        { label: "Who counts", text: "Anyone employed for hire or reward for a continuous 30 days in twelve months, skilled or unskilled, manual, clerical, supervisory or technical, on the register on 30 June or 31 December." },
        { label: "Left out", text: "People employed mainly as managers, and supervisors drawing more than ₹1,600 a month or doing mainly managerial work." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹120 a year under the 2015 amendment, paid as ₹60 every six months. The employer may deduct it from wages." },
        { label: "Employer", text: "₹360 a year for each worker, paid as ₹180 every six months." },
        { label: "Government", text: "₹240 a year for each worker, ₹120 every six months. The Board uses it for the Retrenched Workers Assistance Scheme." },
        { label: "The Board's table", text: "The Board's web page lists ₹10 and ₹30 for each half-year. Those are the monthly amounts: Form A asks ₹10 and ₹30 per employee per month, which matches the Act's yearly figures." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "For January to June, by 31 July; for July to December, by 31 January, with the statement in Form A." },
        { label: "Paid late", text: "Unpaid sums can be recovered as arrears of land revenue." },
      ],
    },
  ],
  pay: {
    text: "The Goa Labour Welfare Board takes contributions on its online contribution portal, linked from its page on the Labour Department's website.",
    link: { href: "https://labour.goa.gov.in/labour-welfare-board/", label: "Goa Labour Welfare Board" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Goa?",
      answer: "₹60 from each worker and ₹180 from the employer every six months: ₹120 and ₹360 a year under the Act as amended in 2015. The Government of Goa adds ₹240 a year for each worker.",
    },
    {
      question: "Does a small establishment in Goa pay it?",
      answer: "Yes. Goa's Act sets no minimum number of employees. A covered establishment pays for each employee who has worked a continuous 30 days in twelve months.",
    },
    {
      question: "Why does the Board's page say ₹10 and ₹30?",
      answer: "Those are monthly figures. The Act sets ₹120 and ₹360 a year, and Form A asks ₹10 and ₹30 per employee per month, so each half-year is ₹60 and ₹180.",
    },
  ],
  sources: ["ga-lwf-2015", "ga-lwf-act", "ga-lwf-rules", "ga-lwf-form", "ga-lwf-board"],
  documents: [
    {
      id: "ga-lwf-2015",
      title: "Goa Labour Welfare Fund (Amendment) Act, 2015 (section 14(1): ₹120 from the worker, ₹360 from the employer and ₹240 from the Government a year)",
      number: "Goa Act 9 of 2015 (Official Gazette Series I No. 22, Extraordinary No. 2)",
      date: "2015-08-28",
      authority: "Law Department (Legal Affairs), Government of Goa",
      url: "https://labour.goa.gov.in/wp-content/uploads/2020/07/SERIES-I-No.-22.pdf",
    },
    {
      id: "ga-lwf-act",
      title: "Goa Labour Welfare Fund Act, 1986 (section 2: who it covers; section 14(2): deduction from wages; section 24: recovery), Manual of Goa Laws text, section 14(1) as before 2015 (PRS copy)",
      number: "Act 4 of 1987",
      date: "2024-03-01",
      authority: "Government of Goa",
      url: "https://prsindia.org/files/bills_acts/acts_states/goa/1987/1987GOA4.pdf",
    },
    {
      id: "ga-lwf-rules",
      title: "Goa Labour Welfare Fund Rules, 1990 (rule 4: statement in Form A by 31 July and 31 January, for the register on 30 June and 31 December)",
      number: "21/25/87-LAB; Official Gazette Series I No. 49",
      date: "1990-03-08",
      authority: "Government of Goa",
      url: "https://labour.goa.gov.in/wp-content/uploads/2020/07/SERIES-I-No.-49.pdf",
    },
    {
      id: "ga-lwf-form",
      title: "Form A (rule 4): ₹10 from the employee and ₹30 from the employer per employee per month",
      number: "Form A",
      date: "2026-11-27",
      authority: "Goa Labour Welfare Board",
      url: "https://labour.goa.gov.in/wp-content/uploads/2020/07/FORM-A-for-payment-of-Labour-Welfare-Fund-converted.pdf",
    },
    {
      id: "ga-lwf-board",
      title: "About the Goa Labour Welfare Board: half-yearly contributions by 31 July and 31 January; the Government's share funds the Retrenched Workers Assistance Scheme",
      number: "Board web page",
      date: "2026-11-27",
      authority: "Office of the Commissioner, Labour and Employment, Government of Goa",
      url: "https://labour.goa.gov.in/labour-welfare-board/",
    },
  ],
  hub: { covers: "Establishments of any size", worker: "₹60 a half-year", employer: "₹180 a half-year", due: "31 July and 31 January" },
  checked: "2026-12-01",
};
