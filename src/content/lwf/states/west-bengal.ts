import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * West Bengal (checked 1 Dec 2026): the West Bengal Labour Welfare Fund Act,
 * 1974 (PRS copy with the 2017 and 2023 amending Acts): s.2(3) who is left
 * out, s.2(5) establishments (commercial establishments at ten persons),
 * s.9(2) half-years ending 30 June and 31 December, s.9(3) both shares
 * before 15 July and 15 January, s.9(4) the worker's share deducted from
 * June and December wages only, s.9(5) the employer's share not
 * recoverable, s.9(7) the State pays an amount equal to the employers'
 * share, s.10 interest after the Welfare Commissioner's notice. Notification
 * Labr/576641/2024 (19 Nov 2024): employer ₹30, worker ₹3, from 1 Jan 2024.
 * Left out: the 2023 amending Act (no commencement found), so the ₹1,600
 * supervisory figure, the below-ten exit and the fines; Form D and the
 * Board's portal (secondary only, certificate expired).
 */
export const lwfState: LwfStateDetail = {
  slug: "west-bengal",
  name: "West Bengal",
  title: "West Bengal Labour Welfare Fund 2026: Rates, Due Dates",
  description:
    "West Bengal LWF: ₹3 from each worker and ₹30 from the employer every half-year, with an equal State share, paid by 15 July and 15 January. With examples.",
  heading: "Labour Welfare Fund in West Bengal.",
  lede: "₹3 from each worker and ₹30 from the employer for every half-year, deposited before 15 July and 15 January. The State Government adds an amount equal to the employer's share.",
  glance: [
    { label: "Employee contribution", note: "per half-year", value: "₹3" },
    { label: "Employer contribution", note: "per half-year", value: "₹30", key: true },
    { label: "State adds", note: "equal to the employer's share", value: "₹30" },
    { label: "Due date", value: "15 Jul, 15 Jan" },
  ],
  figure: {
    heading: "₹66 a year for each worker.",
    intro: "The employer deposits ₹33 for each worker every half-year: ₹3 from the worker's wages and ₹30 of its own.",
  },
  calculator: { intro: "For one half-year, by the workers on the register for the six months to 30 June or 31 December." },
  scheme: {
    period: "half-year",
    bands: [{ worker: 3, employer: 30 }],
    dueMonths: [7, 1],
    dueLabel: "by 15 July and 15 January",
    government: 30,
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories, and tramway or motor transport undertakings, of any size. Commercial establishments under the West Bengal Shops and Establishments Act, 1963 that employ ten or more persons, or did on any working day in the last twelve months." },
        { label: "Who counts", text: "Every employee on the establishment's register, sales promotion employees included." },
        { label: "Left out", text: "People employed mainly in a managerial capacity, and supervisors who do mainly managerial work or are paid above the Act's limit." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹3 every six months, deducted only from the wages for June and December. If it is missed, the Inspector can allow it in a later month, in writing." },
        { label: "Employer", text: "₹30 every six months for each worker, from 1 January 2024. The employer cannot recover its share from wages." },
        { label: "Government", text: "The State Government pays the Board an amount equal to the employers' share for every half-year." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares together: for January to June, before 15 July; for July to December, before 15 January." },
        { label: "Paid late", text: "If the employer does not pay within the time in the Welfare Commissioner's notice, simple interest runs: 1% a month for the first three months, 1.5% a month after that." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in West Bengal?",
      answer: "₹3 from each worker and ₹30 from the employer for every half-year, from 1 January 2024. The employer deposits both before 15 July and 15 January, and the State Government adds an amount equal to the employer's share.",
    },
    {
      question: "When can the worker's ₹3 be deducted?",
      answer: "Only from the wages for June and December. If the deduction is missed, the Inspector can allow it in a later month, in writing. The employer's ₹30 cannot be recovered from the worker.",
    },
    {
      question: "Do small shops pay it?",
      answer: "A shop or commercial establishment is covered from ten persons, counting any working day in the last twelve months. Factories and tramway or motor transport undertakings are covered whatever their size.",
    },
  ],
  sources: ["wb-lwf-act", "wb-lwf-2024"],
  documents: [
    {
      id: "wb-lwf-act",
      title: "West Bengal Labour Welfare Fund Act, 1974 (section 2: who it covers; section 9: contributions; section 10: interest), with the 2017 and 2023 amending Acts (PRS copy)",
      number: "West Bengal Act XXXVIII of 1974",
      date: "1974-01-01",
      authority: "Government of West Bengal",
      url: "https://prsindia.org/files/bills_acts/acts_states/west-bengal/1974/ActNo.38of1974WB.pdf",
    },
    {
      id: "wb-lwf-2024",
      title: "Labour Welfare Fund: ₹30 from the employer and ₹3 from the worker every six months, from 1 January 2024 (Kolkata Gazette Extraordinary, 2 December 2024)",
      number: "Labr/576641/2024/(LC-LW/MW)",
      date: "2024-11-19",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/Labr-576641%20Dated-19-11-2024.pdf",
    },
  ],
  hub: { covers: "Factories, transport, shops with 10+ persons", worker: "₹3 a half-year", employer: "₹30 a half-year", due: "15 July and 15 January" },
  checked: "2026-12-01",
};
