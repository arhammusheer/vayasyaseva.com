import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Karnataka, read against the documents on 1 Dec 2026: the Karnataka Labour
 * Welfare Fund Act, 1965 (PRS copy: s.2(2), s.2(4), s.7A, s.7B, s.17); the
 * amending Act of 2024 (Karnataka Act 5 of 2025, Gazette Part IVA No. 19,
 * 10 Jan 2025: ₹50, ₹100 and ₹50 in s.7A(2)); the Board's press note of
 * 5 Dec 2025 (who pays, 1 to 15 January, online only, 12% and 18%); and LA
 * Bill 68 of 2025 as passed by the Assembly (ten or more persons in
 * s.2(4)(iii)). The 2025 amendment's commencement is not in any document
 * read, so the page gives its text and no date.
 */
export const lwfState: LwfStateDetail = {
  slug: "karnataka",
  name: "Karnataka",
  title: "Karnataka Labour Welfare Fund 2026: Rates, Due Date",
  description:
    "Karnataka LWF: ₹50 from each worker and ₹100 from the employer a year, with ₹50 from the State, paid by 15 January for the year before. With a calculator.",
  heading: "Labour Welfare Fund in Karnataka.",
  lede: "₹50 a year from each worker and ₹100 from the employer, paid online by 15 January for the year before. The State Government adds ₹50 for each worker.",
  glance: [
    { label: "Worker pays", note: "a year", value: "₹50" },
    { label: "Employer pays", note: "a year, for each worker", value: "₹100", key: true },
    { label: "Government adds", note: "a year, for each worker", value: "₹50" },
    { label: "Due", note: "for the year before", value: "15 Jan" },
  ],
  figure: {
    heading: "₹150 a year for each worker.",
    intro: "One deposit a year, for every employee on the register on 31 December: ₹50 from the worker and ₹100 from the employer.",
  },
  calculator: { intro: "For the workers on the register on 31 December." },
  scheme: {
    period: "year",
    bands: [{ worker: 50, employer: 100 }],
    dueMonths: [1],
    dueLabel: "by 15 January, for the year before",
    government: 50,
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories, plantations, workshops and motor omnibus services. The Board counts factories with 10 or more workers using power, or 20 or more without, and contractors with 20 or more contract workers." },
        { label: "Shops and offices", text: "Shops, commercial establishments, societies and trusts carrying on a business that employed more than fifty persons on any working day in the last twelve months. Government establishments that are not factories are left out." },
        { label: "Change in progress", text: "The Karnataka Labour Welfare Fund (Amendment) Bill, 2025, as passed by the Legislative Assembly, lowers that threshold to ten or more persons. Ask the Board whether it applies to your establishment yet." },
        { label: "Who counts", text: "Every employee on the register on 31 December: anyone employed for wages, skilled or unskilled, manual or clerical." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹50 a year, deducted from December's wages. A later month needs the Inspector's written permission." },
        { label: "Employer", text: "₹100 a year for each worker. The employer cannot recover its own share from wages." },
        { label: "Government", text: "₹50 a year for each worker, paid by the State Government once the Welfare Commissioner reports each employer's contribution." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares for the calendar year, between 1 and 15 January of the next year. The contribution for 2025 was due by 15 January 2026." },
        { label: "How", text: "Online only, on the Karnataka Labour Welfare Board's payment portal." },
        { label: "Paid late", text: "After a demand notice of up to 30 days, simple interest of 12% a year for the first three months and 18% a year after that. Unpaid sums can be recovered as arrears of land revenue." },
      ],
    },
  ],
  pay: {
    text: "The Board takes contributions online only. Employers register the establishment and pay on its portal.",
    link: { href: "https://klwbapps.karnataka.gov.in", label: "Karnataka Labour Welfare Board payments" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Karnataka?",
      answer: "₹50 a year from each worker and ₹100 from the employer, for every employee on the register on 31 December. The State Government adds ₹50 for each worker. The employer pays both shares by 15 January.",
    },
    {
      question: "When is Karnataka's Labour Welfare Fund due?",
      answer: "Once a year, between 1 and 15 January, for the calendar year before. The Board takes it online only. Late payment draws interest of 12% a year for three months, then 18%.",
    },
    {
      question: "Do shops in Karnataka pay the Labour Welfare Fund?",
      answer: "Yes, above the Act's headcount threshold: more than fifty persons in the printed Act. A 2025 amending Bill passed by the Legislative Assembly lowers it to ten or more persons, so check with the Board.",
    },
  ],
  sources: ["ka-lwf-2025", "ka-lwf-press-2025", "ka-lwf-act", "ka-lwf-bill-2025"],
  documents: [
    {
      id: "ka-lwf-press-2025",
      title: "Press note: contribution for calendar year 2025, ₹50 worker and ₹100 employer, last date 15 January 2026, online only, 12% and 18% interest",
      number: "Press note dated 5 December 2025",
      date: "2025-12-05",
      authority: "Karnataka Labour Welfare Board",
      url: "https://klwb.karnataka.gov.in/uploads/Contribution%202025%20Press%20Note%20&%20Gazette%20Copy_1765191206.pdf",
    },
    {
      id: "ka-lwf-act",
      title: "Karnataka Labour Welfare Fund Act, 1965 (section 2: who it covers; section 7A: contributions; section 7B: interest; section 17: recovery) (PRS copy; amounts before the 2024 amendment)",
      number: "Karnataka Act 15 of 1965",
      date: "1965-07-18",
      authority: "PRS Legislative Research",
      url: "https://prsindia.org/files/bills_acts/acts_states/karnataka/1965/1965KR15.pdf",
    },
    {
      id: "ka-lwf-bill-2025",
      title: "Karnataka Labour Welfare Fund (Amendment) Bill, 2025, as passed by the Legislative Assembly: ten or more persons in section 2(4)(iii); online payment in section 7A(3)",
      number: "LA Bill No. 68 of 2025",
      date: "2025-12-12",
      authority: "Karnataka Legislative Council",
      url: "https://kla.kar.nic.in/council/house/bills/157/03eng.pdf",
    },
  ],
  checked: "2026-12-01",
};
