import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Telangana, read against the documents on 1 Dec 2026: the Telangana Labour
 * Welfare Fund Act, 1987 as adapted by G.O.Ms. No. 6 of 1 Feb 2016 (Labour
 * Department copy: s.2(2) who is an employee, with the ₹1,600 supervisory
 * limit; s.2(4) establishments, twenty or more persons for shops and other
 * establishments; s.10(1) ₹2 and ₹5 a year; recovery as arrears of land
 * revenue) and the 1988 Rules (rule 6: both shares by 31 January with
 * Form F). Andhra Pradesh's 2015 increase does not extend to Telangana. No
 * online portal for contributions was found, so the page has no pay block.
 */
export const lwfState: LwfStateDetail = {
  slug: "telangana",
  name: "Telangana",
  title: "Telangana Labour Welfare Fund 2026: Rates, Due Date",
  description:
    "Telangana LWF: ₹2 from each worker and ₹5 from the employer a year, paid by 31 January with Form F, for factories and units with 20+ persons. With a calculator.",
  heading: "Labour Welfare Fund in Telangana.",
  lede: "₹2 a year from each worker and ₹5 from the employer, paid by 31 January for the year to 31 December, with Form F.",
  glance: [
    { label: "Employee contribution", note: "per year", value: "₹2" },
    { label: "Employer contribution", note: "per year, per employee", value: "₹5", key: true },
    { label: "Shops covered from", value: "20 persons" },
    { label: "Due date", note: "with Form F", value: "31 Jan" },
  ],
  figure: {
    heading: "₹7 a year for each worker.",
    intro: "One deposit a year, for every employee on the register before 31 December: ₹2 from the worker and ₹5 from the employer.",
  },
  calculator: { intro: "For the workers on the register before 31 December." },
  scheme: {
    period: "year",
    bands: [{ worker: 2, employer: 5 }],
    dueMonths: [1],
    dueLabel: "by 31 January, for the year to 31 December",
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories, as the Factories Act defines them, and motor transport undertakings." },
        { label: "Shops and offices", text: "Shops and other establishments, including societies and trusts carrying on a business, that employed twenty or more persons on any working day in the last twelve months. Government establishments that are not factories are left out." },
        { label: "Who counts", text: "Every employee on the register before 31 December who has worked 30 days in the last twelve months." },
        { label: "Left out", text: "People employed mainly in a managerial capacity; supervisors drawing more than ₹1,600 a month; apprentices and part-time employees." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹2 a year, deducted from wages." },
        { label: "Employer", text: "₹5 a year for each worker, deposited with the worker's share." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares for the year to 31 December, by 31 January of the next year, with a statement in Form F." },
        { label: "Paid late", text: "Unpaid sums can be recovered as arrears of land revenue." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Telangana?",
      answer: "₹2 a year from each worker and ₹5 from the employer, ₹7 in all for each employee on the register before 31 December. The employer pays both shares by 31 January.",
    },
    {
      question: "Is Telangana's Labour Welfare Fund the same as Andhra Pradesh's?",
      answer: "The law started as the same 1987 Act, but the amounts differ. Andhra Pradesh charges ₹30 and ₹70 a year; Telangana's Act, as adapted in 2016, still sets ₹2 and ₹5.",
    },
    {
      question: "Does a small shop in Telangana pay the Labour Welfare Fund?",
      answer: "Not below twenty persons. Shops and other establishments are covered once they employ twenty or more persons; factories and motor transport undertakings are covered without that headcount test.",
    },
  ],
  sources: ["tg-lwf-act", "tg-lwf-rules"],
  checked: "2026-12-01",
};
