import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Gujarat (1 Dec 2026): the Bombay Labour Welfare Fund Act, 1953 as amended
 * in Gujarat: s.2(2) who is an employee (supervisors above ₹3,500 left
 * out), s.2(4) ten or more persons, s.6-B(2) ₹3 and ₹6 with the State's
 * power to raise the worker's share to ₹6 (employer twice), s.6-B(3) before
 * 15 July and 15 January, s.6-B(5) deduction from June and December wages,
 * s.6-B(9) the State pays an amount equal to the employer's share, s.6-C
 * interest after a demand notice; rule 3-B Form A-1 by 31 July and
 * 31 January. Form A-1 asks ₹6 and ₹12 (the raising notification is not
 * found, as in statutory.ts). Board resolution 67: online only from
 * 1 July 2022.
 */
export const lwfState: LwfStateDetail = {
  slug: "gujarat",
  name: "Gujarat",
  title: "Gujarat Labour Welfare Fund 2026: Rates, Due Dates",
  description:
    "Gujarat LWF: ₹6 from each worker and ₹12 from the employer every half-year, for units with 10 or more persons, paid online before 15 July and 15 January.",
  heading: "Labour Welfare Fund in Gujarat.",
  lede: "₹6 from each worker and ₹12 from the employer every six months, deposited online before 15 July and 15 January. The State Government adds an amount equal to the employer's share.",
  glance: [
    { label: "Employee contribution", note: "per half-year", value: "₹6" },
    { label: "Employer contribution", note: "per half-year", value: "₹12", key: true },
    { label: "Applicable from", value: "10 persons" },
    { label: "Due date", value: "15 Jul, 15 Jan" },
  ],
  figure: {
    heading: "₹36 a year for each worker.",
    intro: "Not a share of wages: a fixed amount for each employee on the register in June and in December.",
  },
  calculator: { intro: "For the workers on the register on 30 June or 31 December." },
  scheme: {
    period: "half-year",
    bands: [{ worker: 6, employer: 12 }],
    dueMonths: [7, 1],
    dueLabel: "before 15 July and 15 January",
    government: 12,
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories, tramway and motor omnibus services, and shops and establishments that employ ten or more persons, or did on any working day in the last twelve months." },
        { label: "Who counts", text: "Every employee on the register in June and in December: skilled or unskilled, manual, clerical, supervisory or technical." },
        { label: "Left out", text: "People employed mainly as managers, and supervisors drawing more than ₹3,500 a month or doing mainly managerial work." },
        { label: "Below ten", text: "A unit stays covered if it drops below ten, until it has had fewer than ten for three months in a row. The employer must then report it by registered post within a month." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹6 every six months, deducted from June and December wages only. A missed deduction can come from a later month's wages with the Inspector's written permission." },
        { label: "Employer", text: "₹12 every six months, twice the worker's share. It cannot be recovered from the worker." },
        { label: "Government", text: "The State Government pays the Board an amount equal to the employer's share." },
        { label: "The rates", text: "The Act says ₹3 and ₹6 and lets the State raise the worker's share to ₹6, the employer then paying twice it. The Board's Form A-1 asks for ₹6 and ₹12; we have not found the notification that raised them." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares before 15 July for the June register, and before 15 January for the December register." },
        { label: "Form A-1", text: "The statement of both shares, by 31 July and 31 January." },
        { label: "Paid late", text: "If a demand notice of at least 30 days goes unpaid, simple interest of 12% a year for the first three months after it expires, then 18% a year. The Welfare Commissioner can remit it." },
      ],
    },
  ],
  pay: {
    text: "From 1 July 2022 the Gujarat Labour Welfare Board takes contributions online only. Its website links the payment, through SBI Collect.",
    link: { href: "https://glwb.gujarat.gov.in/", label: "Gujarat Labour Welfare Board" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Gujarat?",
      answer: "₹6 from each worker and ₹12 from the employer every six months, for every employee on the register in June and December. The State Government adds an amount equal to the employer's share.",
    },
    {
      question: "Can the contribution be paid by cheque?",
      answer: "No longer. From 1 July 2022 the Gujarat Labour Welfare Board takes contributions online only, under its resolution 67.",
    },
    {
      question: "When does a unit stop paying?",
      answer: "Once it has had fewer than ten persons for three months in a row. Cover ends from the next month, and the employer must report it by registered post within a month.",
    },
  ],
  sources: ["gj-lwf-act", "gj-lwf-form", "gj-lwf-online"],
  checked: "2026-12-01",
};
