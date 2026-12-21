import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Punjab (checked 1 Dec 2026): the Punjab Labour Welfare Fund Act, 1965 as in
 * force in Punjab (Haryana's 2007 changes do not apply): s.2(2) employee, no
 * wage limit; s.2(4) establishments (more than twenty persons, other than
 * factories and motor omnibus services); s.9-A (inserted by Punjab Act 18
 * of 2006) the Explanation (the register on the last working day of the
 * month), s.9-A(2) before 15 October and 15 April, s.9-A(3) deduction from
 * wages; Punjab Act 32 of 2014 ₹5 and ₹20 a month; s.20 recovery as arrears
 * of land revenue. Agrees with the statutory.ts row. Left out by decision:
 * the 2025 amending Bill (₹10/₹40), not published as an Act.
 */
export const lwfState: LwfStateDetail = {
  slug: "punjab",
  name: "Punjab",
  title: "Punjab Labour Welfare Fund 2026: Rates, Due Dates",
  description:
    "Punjab LWF: ₹5 a month from each worker and ₹20 from the employer, deposited every six months, before 15 October and 15 April. Who it covers, with examples.",
  heading: "Labour Welfare Fund in Punjab.",
  lede: "₹5 a month from each worker and ₹20 a month from the employer. The employer deposits six months at a time: before 15 October for April to September, and before 15 April for October to March.",
  glance: [
    { label: "Employee contribution", note: "per month", value: "₹5" },
    { label: "Employer contribution", note: "per month", value: "₹20", key: true },
    { label: "Applicable from", note: "outside factories and bus services", value: "21 persons" },
    { label: "Due date", note: "six months at a time", value: "15 Oct, 15 Apr" },
  ],
  figure: {
    heading: "₹150 per employee every six months.",
    intro: "₹25 per month for each employee on the register on the last working day of the month, deposited once in six months.",
  },
  calculator: { intro: "For one month, by the workers on the register on its last working day. The employer deposits six months together." },
  scheme: {
    period: "month",
    bands: [{ worker: 5, employer: 20 }],
    dueMonths: [10, 4],
    dueLabel: "every six months, before 15 October and 15 April",
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories and motor omnibus services of any size. Any other establishment carrying on a business or trade, societies and trusts included, that employed more than twenty persons on any working day in the last twelve months." },
        { label: "Who counts", text: "Every employee on the register on the last working day of the month: anyone employed for hire or reward, skilled or unskilled, manual or clerical. There is no wage limit." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹5 a month, recovered only by deduction from wages. A missed month can be deducted later, after telling the worker and the Inspector in writing." },
        { label: "Employer", text: "₹20 a month for each worker. Not having deducted the worker's share is no excuse for not paying it." },
        { label: "Since", text: "The Punjab Labour Welfare Fund (Amendment) Act, 2014, in force from 15 December 2014." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares together: for April to September, before 15 October; for October to March, before 15 April." },
        { label: "Paid late", text: "Unpaid sums can be recovered as arrears of land revenue." },
      ],
    },
  ],
  pay: {
    text: "Employers deposit the contribution online through the Punjab Labour Department's e-services portal.",
    link: { href: "https://pblabour.gov.in", label: "Punjab Labour Department portal" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Punjab?",
      answer: "₹5 a month from each worker and ₹20 a month from the employer for each worker. The employer deposits both shares every six months, before 15 October and 15 April.",
    },
    {
      question: "Is Punjab's Labour Welfare Fund paid monthly?",
      answer: "It is worked out every month but deposited every six months: for April to September before 15 October, and for October to March before 15 April.",
    },
    {
      question: "Does a shop with twenty employees pay it?",
      answer: "Not at exactly twenty. Establishments other than factories and bus services come in once they have employed more than twenty persons on any working day in the last twelve months. Factories and motor omnibus services pay whatever their size.",
    },
  ],
  sources: ["pb-lwf-act", "pb-lwf-2014"],
  checked: "2026-12-01",
};
