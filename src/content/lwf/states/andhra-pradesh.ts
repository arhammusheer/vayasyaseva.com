import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Andhra Pradesh, read against the documents on 1 Dec 2026: the Andhra
 * Pradesh Labour Welfare Fund Act, 1987 (Labour Department copy: s.2(4)
 * establishments, twenty or more persons for shops and other
 * establishments; s.24 recovery); the 1988 Rules (rule 6: the register
 * preceding 31 December, both shares by 31 January with Form F); G.O.Ms.
 * No. 9 of 7 Dec 2020 (s.10(1) as amended in 2015: ₹30 and ₹70 a year;
 * online only; who is left out). Left out: the interest in s.9, which the
 * Act's text gives for unpaid accumulations and fines, not contributions.
 */
export const lwfState: LwfStateDetail = {
  slug: "andhra-pradesh",
  name: "Andhra Pradesh",
  title: "Andhra Pradesh Labour Welfare Fund 2026: Rates",
  description:
    "Andhra Pradesh LWF: ₹30 from each worker and ₹70 from the employer a year, paid online by 31 January with Form F, for units with 20+ persons. With a calculator.",
  heading: "Labour Welfare Fund in Andhra Pradesh.",
  lede: "₹30 a year from each worker and ₹70 from the employer, paid online by 31 January for the year to 31 December.",
  glance: [
    { label: "Employee contribution", note: "per year", value: "₹30" },
    { label: "Employer contribution", note: "per year, per employee", value: "₹70", key: true },
    { label: "Shops covered from", value: "20 persons" },
    { label: "Due date", note: "with Form F", value: "31 Jan" },
  ],
  figure: {
    heading: "₹100 a year for each worker.",
    intro: "One deposit a year, for every employee on the register before 31 December: ₹30 from the worker and ₹70 from the employer.",
  },
  calculator: { intro: "For the workers on the register before 31 December." },
  scheme: {
    period: "year",
    bands: [{ worker: 30, employer: 70 }],
    dueMonths: [1],
    dueLabel: "by 31 January, for the year to 31 December",
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories, as the Factories Act defines them, and motor transport undertakings." },
        { label: "Shops and offices", text: "Shops and other establishments, including societies and trusts carrying on a business, that employed twenty or more persons on any working day in the last twelve months. Government establishments that are not factories are left out." },
        { label: "Who counts", text: "Every employee on the register before 31 December, except those employed mainly in a managerial capacity, apprentices and part-time employees." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹30 a year, deducted from wages." },
        { label: "Employer", text: "₹70 a year for each worker, deposited with the worker's share." },
        { label: "Since", text: "The 2015 amendment to section 10 of the Act, which raised the amounts from ₹2 and ₹5." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares for the year to 31 December, by 31 January of the next year, with a statement in Form F." },
        { label: "How", text: "Online only, since December 2020." },
        { label: "Paid late", text: "Unpaid sums can be recovered as arrears of land revenue." },
      ],
    },
  ],
  pay: {
    text: "Contributions are accepted online only: on the Labour Department's portal, the Labour Welfare Board's website or Meeseva, under online payment of welfare contribution.",
    link: { href: "https://aplabourwelfareboard.ap.gov.in/", label: "AP Labour Welfare Board" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Andhra Pradesh?",
      answer: "₹30 a year from each worker and ₹70 from the employer, ₹100 in all for each employee on the register before 31 December. The employer pays both shares online by 31 January.",
    },
    {
      question: "Does a small shop in Andhra Pradesh pay the Labour Welfare Fund?",
      answer: "Not below twenty persons. Shops and other establishments are covered once they employ twenty or more persons; factories and motor transport undertakings are covered without that headcount test.",
    },
    {
      question: "Can Andhra Pradesh's Labour Welfare Fund be paid by cheque?",
      answer: "No. Since December 2020 every contribution goes online, through the Labour Department's portal, the Labour Welfare Board's website or Meeseva.",
    },
  ],
  sources: ["ap-lwf-act", "ap-lwf-rules", "ap-lwf-2020"],
  checked: "2026-12-01",
};
