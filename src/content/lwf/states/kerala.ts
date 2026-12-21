import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Kerala, read against the documents on 1 Dec 2026: the Kerala Labour
 * Welfare Fund Act, 1975 (Board copy: s.2(d) who is an employee, s.2(f)
 * establishments, s.14 interest after notice, s.28A penalty); Ordinance 8
 * of 2020 and 120 of 2021 (s.15(1): ₹45 and ₹45 a half-year, from
 * 16 Jan 2020); the 1977 Rules (register on 30 June or 31 December, Form A).
 * Due before 15 July and 15 January (s.15(2)). This is the general fund; the
 * shops workers' fund under the 2006 Act is separate and not covered here.
 */
export const lwfState: LwfStateDetail = {
  slug: "kerala",
  name: "Kerala",
  title: "Kerala Labour Welfare Fund 2026: Rates, Due Dates",
  description:
    "Kerala LWF: ₹45 from each worker and ₹45 from the employer every half-year, paid before 15 July and 15 January. Who it covers, with a calculator.",
  heading: "Labour Welfare Fund in Kerala.",
  lede: "₹45 from each worker and ₹45 from the employer every half-year, paid before 15 July and 15 January. It covers factories, plantations and shops with two or more persons.",
  glance: [
    { label: "Employee contribution", note: "per half-year", value: "₹45" },
    { label: "Employer contribution", note: "per half-year, per employee", value: "₹45", key: true },
    { label: "Shops covered from", value: "2 persons" },
    { label: "Due date", value: "15 Jul, 15 Jan" },
  ],
  figure: {
    heading: "₹180 a year for each worker.",
    intro: "Two deposits a year, for every employee on the register on 30 June and 31 December: ₹45 from the worker and ₹45 from the employer each time.",
  },
  calculator: { intro: "For the workers on the register on 30 June or 31 December." },
  scheme: {
    period: "half-year",
    bands: [{ worker: 45, employer: 45 }],
    dueMonths: [7, 1],
    dueLabel: "before 15 July and 15 January",
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Factories and motor transport undertakings. Plantations of tea, rubber, coffee, cardamom, oil palm or cocoa with ten or more persons." },
        { label: "Shops and offices", text: "Shops and commercial establishments with two or more persons on any working day in the last twelve months. Societies and trusts carrying on a business, with more than twenty persons. Government establishments that are not factories are left out." },
        { label: "Who counts", text: "Every employee on the register on 30 June and on 31 December who has worked at least 30 days in the last twelve months." },
        { label: "Left out", text: "People employed mainly in a managerial capacity, apprentices and part-time employees." },
        { label: "Shops' own fund", text: "Shops and commercial establishments also have a separate welfare fund, under the Kerala Shops and Commercial Establishments Workers' Welfare Fund Act, 2006. This page covers the general fund under the 1975 Act." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹45 every half-year, deducted from wages." },
        { label: "Employer", text: "₹45 every half-year for each worker, deposited with the worker's share. The employer cannot recover its own share from wages." },
        { label: "Since", text: "16 January 2020, when the amounts went up from ₹4 and ₹8." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares, before 15 July and before 15 January, with a statement in Form A naming the employees paid for." },
        { label: "Paid late", text: "After a demand notice of at least 30 days, simple interest of 9% a year from the date the money fell due." },
        { label: "Penalty", text: "Up to six months in prison, a fine of up to ₹500, or both, and the court orders the dues recovered." },
      ],
    },
  ],
  pay: {
    text: "The Kerala Labour Welfare Fund Board takes contributions through the online payment service on its website.",
    link: { href: "https://labourwelfarefund.in/", label: "Kerala Labour Welfare Fund Board" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Kerala?",
      answer: "₹45 from each worker and ₹45 from the employer every half-year, for each employee on the register on 30 June and 31 December. That is ₹180 a year for each worker.",
    },
    {
      question: "Does a small shop in Kerala pay the Labour Welfare Fund?",
      answer: "Yes, from two persons. Shops and commercial establishments that employed two or more persons on any working day in the last twelve months are covered by the 1975 Act.",
    },
    {
      question: "Is the shops workers' welfare fund the same as the Labour Welfare Fund?",
      answer: "No. Shops and commercial establishments also have their own welfare fund, under the Kerala Shops and Commercial Establishments Workers' Welfare Fund Act, 2006. The general Labour Welfare Fund under the 1975 Act is ₹45 and ₹45 every half-year.",
    },
  ],
  sources: ["kl-lwf-act", "kl-lwf-2020", "kl-lwf-2021", "kl-lwf-rules"],
  documents: [
    {
      id: "kl-lwf-act",
      title: "Kerala Labour Welfare Fund Act, 1975, with its 1986 and 1994 amendments (section 2: who it covers; section 14: interest; section 15: contributions; section 28A: penalty) (amounts before 2020)",
      number: "Kerala Act 11 of 1977",
      date: "1977-05-01",
      authority: "Kerala Labour Welfare Fund Board",
      url: "https://labourwelfarefund.in/fund_act",
    },
    {
      id: "kl-lwf-2020",
      title: "Kerala Labour Welfare Fund (Amendment) Ordinance, 2020: ₹45 from the worker and ₹45 from the employer a half-year (PRS copy)",
      number: "Ordinance No. 8 of 2020",
      date: "2020-01-16",
      authority: "Kerala Gazette Extraordinary No. 115",
      url: "https://prsindia.org/files/bills_acts/bills_states/kerala/2020/Ordinance%20No.%208.pdf",
    },
    {
      id: "kl-lwf-2021",
      title: "Kerala Labour Welfare Fund (Amendment) Ordinance, 2021: the ₹45 amounts re-promulgated, with the chain of ordinances since January 2020 (PRS copy)",
      number: "Ordinance No. 120 of 2021",
      date: "2021-08-24",
      authority: "Kerala Gazette Extraordinary No. 2463",
      url: "https://prsindia.org/files/bills_acts/bills_states/kerala/2021/Ordinance%20No.%20120%20of%202021_Kerala.pdf",
    },
    {
      id: "kl-lwf-rules",
      title: "Kerala Labour Welfare Fund Rules, 1977 (payment of contribution: the register on 30 June and 31 December; Form A)",
      number: "G.O.MS.No.24/77/LBR, Kerala Gazette Ex. No. 263",
      date: "1977-04-29",
      authority: "Kerala Labour Welfare Fund Board",
      url: "https://labourwelfarefund.in/fund_rules",
    },
  ],
  hub: { covers: "Factories, plantations, shops with 2+ persons", worker: "₹45 a half-year", employer: "₹45 a half-year", due: "15 July and 15 January" },
  checked: "2026-12-01",
};
