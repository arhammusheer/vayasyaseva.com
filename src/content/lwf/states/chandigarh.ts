import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Chandigarh (checked 1 Dec 2026): the Punjab Labour Welfare Fund Act, 1965
 * as in force in the Union territory (s.2(1) and (6) name the Union
 * territory of Chandigarh), with s.9-A and Punjab's 2014 amounts (₹5 and ₹20
 * a month, before 15 October and 15 April) as extended to it. The same text
 * as Punjab: more than twenty persons outside factories and motor omnibus
 * services, no wage limit, recovery as arrears of land revenue. Left out:
 * the extension notifications' numbers and dates (not read from the
 * Gazette), and the Labour Department's payment page (certificate expired,
 * online-only not confirmed).
 */
export const lwfState: LwfStateDetail = {
  slug: "chandigarh",
  name: "Chandigarh",
  title: "Chandigarh Labour Welfare Fund 2026: Rates, Due Dates",
  description:
    "Chandigarh LWF: ₹5 a month from each worker and ₹20 from the employer, deposited every six months, before 15 October and 15 April. Who it covers, with examples.",
  heading: "Labour Welfare Fund in Chandigarh.",
  lede: "₹5 a month from each worker and ₹20 a month from the employer, under the Punjab Labour Welfare Fund Act as it applies in Chandigarh. The employer deposits six months at a time, before 15 October and 15 April.",
  glance: [
    { label: "Worker pays", note: "a month", value: "₹5" },
    { label: "Employer pays", note: "a month", value: "₹20", key: true },
    { label: "Covered from", note: "outside factories and bus services", value: "21 persons" },
    { label: "Due", note: "six months at a time", value: "15 Oct, 15 Apr" },
  ],
  figure: {
    // In the bars' own unit, a month (audit, 10 Dec 2026).
    heading: "₹25 a month for each worker.",
    intro: "₹5 from the worker and ₹20 from the employer, for each worker on the register on the month's last working day, deposited six months (₹150) at a time.",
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
        { label: "The law", text: "The Punjab Labour Welfare Fund Act, 1965, as in force in the Union territory of Chandigarh, with the same amounts and dates as Punjab." },
        { label: "Establishments", text: "Factories and motor omnibus services of any size. Any other establishment carrying on a business or trade, societies and trusts included, that employed more than twenty persons on any working day in the last twelve months." },
        { label: "Who counts", text: "Every employee on the register on the last working day of the month: anyone employed for hire or reward, skilled or unskilled, manual or clerical. There is no wage limit." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹5 a month, recovered only by deduction from wages. A missed month can be deducted later, after telling the worker and the Inspector in writing." },
        { label: "Employer", text: "₹20 a month for each worker. Not having deducted the worker's share is no excuse for not paying it." },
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
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Chandigarh?",
      answer: "₹5 a month from each worker and ₹20 a month from the employer for each worker. The employer deposits both shares every six months, before 15 October and 15 April.",
    },
    {
      question: "Is Chandigarh's Labour Welfare Fund the same as Punjab's?",
      answer: "It runs under the same Act, with the same amounts, due dates and headcount test: more than twenty persons for establishments other than factories and bus services.",
    },
    {
      question: "Is there a wage limit?",
      answer: "No. The Act counts anyone employed for hire or reward, skilled or unskilled, manual or clerical, whatever the wage. Each worker on the register on the month's last working day counts.",
    },
  ],
  sources: ["pb-lwf-act", "pb-lwf-2014"],
  hub: { covers: "Factories, bus services, others above 20 persons", worker: "₹5 a month", employer: "₹20 a month", due: "15 October and 15 April" },
  checked: "2026-12-01",
};
