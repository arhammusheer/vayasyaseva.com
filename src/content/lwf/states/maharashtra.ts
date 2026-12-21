import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Maharashtra (1 Dec 2026): the Maharashtra Labour Welfare Fund Act, 1953
 * (Bom. XL of 1953) as modified up to 2012: s.2(2) who is an employee,
 * s.2(4) five or more persons, s.6BB(3) before 15 July and 15 January,
 * s.6BB(4) deduction from June and December wages, s.6BB(8) the State's
 * twice-the-employee share, s.6B interest after a demand notice. Mah. Act
 * XXV of 2024 substituted s.6BB(2): ₹25 flat, the employer thrice; the
 * Board applies it from the June 2024 half-year. Mah. Act XX of 2023:
 * s.17A fines and s.17C compounding.
 */
export const lwfState: LwfStateDetail = {
  slug: "maharashtra",
  name: "Maharashtra",
  title: "Maharashtra Labour Welfare Fund 2026: Rates, Due Dates",
  description:
    "Maharashtra LWF: ₹25 from each worker and ₹75 from the employer every half-year, for units with 5 or more persons, paid before 15 July and 15 January.",
  heading: "Labour Welfare Fund in Maharashtra.",
  lede: "₹25 from each worker and ₹75 from the employer every six months, deposited before 15 July and 15 January. The State Government adds ₹50 for each worker.",
  glance: [
    { label: "Employee contribution", note: "per half-year", value: "₹25" },
    { label: "Employer contribution", note: "each half-year, three times the worker's", value: "₹75", key: true },
    { label: "Applicable from", value: "5 persons" },
    { label: "Due date", value: "15 Jul, 15 Jan" },
  ],
  figure: {
    heading: "₹200 a year for each worker.",
    intro: "The same amount at every wage, for each employee on the register on 30 June and 31 December.",
  },
  calculator: { intro: "For the workers on the register on 30 June or 31 December." },
  scheme: {
    period: "half-year",
    bands: [{ worker: 25, employer: 75 }],
    dueMonths: [7, 1],
    dueLabel: "before 15 July and 15 January",
    government: 50,
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories, bus and motor transport undertakings, and shops and establishments that employ five or more persons, or did on any working day in the last twelve months. All branches count as one establishment." },
        { label: "Who counts", text: "Every employee on the register on 30 June and 31 December, including people employed through a contractor or any other agency." },
        { label: "Left out", text: "People employed mainly as managers, supervisors drawing more than ₹3,500 a month or doing mainly managerial work, and apprentices under the Apprentices Act, 1961." },
        { label: "Below five", text: "A unit stays covered if it drops below five, until it has had fewer than five for three months in a row. The employer must then report it by registered post within a month." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹25 every six months at every wage, from the June 2024 half-year, deducted from June and December wages. Before that it was ₹6 or ₹12, by wage." },
        { label: "Employer", text: "Three times the worker's share: ₹75 every six months. It cannot be recovered from the worker." },
        { label: "Government", text: "Twice the worker's share, ₹50 every six months for each worker, paid by the State Government." },
        { label: "Rises", text: "On the Board's proposal, the State can raise the worker's share once every three years, by up to 30%." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares, for January to June before 15 July, and for July to December before 15 January, with the statement in Form A-1. The Board's Form A-1 file still prints the rates from before 2024." },
        { label: "Paid late", text: "If a demand notice of at least 30 days goes unpaid, simple interest runs from the due date: 1.5% a month for the first three months, then 2% a month." },
        { label: "Penalty", text: "A fine of up to ₹1 lakh for a first offence and up to ₹2 lakh after that. The Welfare Commissioner can compound an offence, but not a repeat within five years." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Maharashtra?",
      answer: "₹25 from each worker and ₹75 from the employer every six months, for every employee on the register on 30 June and 31 December. The State Government adds ₹50. The amounts are the same at every wage.",
    },
    {
      question: "Are the old ₹12 and ₹36 rates still in use?",
      answer: "No. The Maharashtra Labour Welfare Fund (Amendment) Act, 2024 replaced the wage bands (₹6 and ₹18 up to ₹3,000 a month, ₹12 and ₹36 above) with ₹25 and ₹75 for everyone, from the June 2024 half-year.",
    },
    {
      question: "Do contract workers count?",
      answer: "Yes. The Act counts anyone employed in the establishment directly or through a contractor or any other agency, apart from managers, supervisors above ₹3,500 a month and apprentices.",
    },
  ],
  sources: ["mh-lwf-2024", "mh-lwf-act", "mh-lwf-board"],
  documents: [
    {
      id: "mh-lwf-2024",
      title: "Maharashtra Labour Welfare Fund Act, 1953, with the Amendment Act, 2024 (section 6BB(2): ₹25 from the worker every six months, the employer thrice) and the Labour Laws (Amendment) Act, 2022 (sections 17A and 17C: fines, compounding) (PRS copy)",
      number: "Bom. XL of 1953; Mah. Act XX of 2023; Mah. Act XXV of 2024",
      date: "2024-03-18",
      authority: "Law and Judiciary Department, Government of Maharashtra",
      url: "https://prsindia.org/files/bills_acts/acts_states/maharashtra/1953/Act40of1953MH.pdf",
    },
    {
      id: "mh-lwf-act",
      title: "Maharashtra Labour Welfare Fund Act, as modified up to 23 November 2012 (section 2: who it covers; section 6BB: contributions, before 15 July and 15 January; section 6B: interest)",
      number: "Bom. XL of 1953",
      date: "2012-11-23",
      authority: "Law and Judiciary Department, Government of Maharashtra",
      url: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2025/02/202502101854137049.pdf",
    },
    {
      id: "mh-lwf-board",
      title: "Labours' Welfare Fund: the revised half-yearly rates from June 2024 (₹25 worker, ₹75 employer, ₹50 government)",
      number: "Board web page",
      date: "2026-12-01",
      authority: "Maharashtra Labour Welfare Board",
      url: "https://mlwb.in/workers-welfare",
    },
  ],
  hub: { covers: "Factories and shops with 5+ persons", worker: "₹25 a half-year", employer: "₹75 a half-year", due: "15 July and 15 January" },
  checked: "2026-12-01",
};
