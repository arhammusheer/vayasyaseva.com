import type { LwfStateDetail } from "@/content/lwf-states";

/**
 * Madhya Pradesh (1 Dec 2026): the Madhya Pradesh Shram Kalyan Nidhi
 * Adhiniyam, 1982 (No. 36 of 1983): s.2(3) who is an employee (supervisors
 * above ₹10,000 left out, MP Act 11 of 2013), s.9(2) as substituted in 2013
 * (on the register on 30 working days in the calendar year; ₹10 worker),
 * s.9(3) before 15 July and 15 January, with the 5% advance incentive and
 * the fine of up to 10% as notified, s.9(8) the State pays an amount equal
 * to the employer's share, s.28 (MP Act 20 of 2014) micro industries exempt.
 * Labour Department notification of 28 January 2026 (Rajpatra Part 1,
 * 30 January 2026, p.530) under s.9(9): employer ₹50 (was ₹30), minimum
 * ₹2,500 a half-year (was ₹1,500), in force on publication. Left out: the
 * s.10 interest rates (poor OCR) and the s.2(5) headcount notification (not
 * found); the more-than-nine figure is the Board's guidelines, attributed.
 */
export const lwfState: LwfStateDetail = {
  slug: "madhya-pradesh",
  name: "Madhya Pradesh",
  title: "Madhya Pradesh Labour Welfare Fund 2026: Rates, Dates",
  description:
    "Madhya Pradesh LWF from 30 January 2026: ₹10 from each worker and ₹50 from the employer every half-year, at least ₹2,500, paid by 15 July and 15 January.",
  heading: "Labour Welfare Fund in Madhya Pradesh.",
  lede: "₹10 from each worker and ₹50 from the employer every six months, deposited before 15 July and 15 January. From 30 January 2026 the employer's share is at least ₹2,500 a half-year.",
  glance: [
    { label: "Employee contribution", note: "per half-year", value: "₹10" },
    { label: "Employer contribution", note: "per employee, per half-year", value: "₹50", key: true },
    { label: "Employer's minimum", note: "each half-year", value: "₹2,500" },
    { label: "Due date", value: "15 Jul, 15 Jan" },
  ],
  figure: {
    // The bars show the per-worker shares; the floor is said here, not drawn (audit, 10 Dec 2026).
    heading: "Employer contribution: minimum ₹2,500 per half-year.",
    intro: "₹10 per employee, deducted from wages. The employer pays ₹50 per employee, subject to a minimum of ₹2,500, so a unit with up to 50 employees pays ₹2,500. The amounts below are for units with more than 50 employees.",
  },
  calculator: { intro: "For one half-year, by the workers on the register on 30 June or 31 December. The employer's share is at least ₹2,500." },
  scheme: {
    period: "half-year",
    bands: [{ worker: 10, employer: 50 }],
    dueMonths: [7, 1],
    dueLabel: "before 15 July and 15 January",
    employerMinimum: 2500,
  },
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Every factory, and establishments carrying on any business or trade, contractors included. The Board's guidelines for employers apply it to establishments with more than nine workers on any day in the last twelve months." },
        { label: "Micro units", text: "Units classed as micro industries under the MSMED Act, 2006 are exempt, unless the State withdraws the exemption." },
        { label: "Who counts", text: "Every employee whose name is on the register on 30 working days in the calendar year: skilled, semi-skilled, unskilled, manual, clerical, supervisory or technical." },
        { label: "Left out", text: "People employed mainly in a managerial or administrative capacity, and supervisors drawing more than ₹10,000 a month or doing mainly managerial work." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Worker", text: "₹10 every six months, deducted from June and December wages." },
        { label: "Employer", text: "₹50 for each worker every six months from 30 January 2026 (₹30 before), and at least ₹2,500 a half-year (₹1,500 before). It cannot be recovered from the worker." },
        { label: "Government", text: "The State Government pays the Board an amount equal to the employer's share." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Payment", text: "Both shares before 15 July and 15 January, for the employees on the register on 30 June and 31 December, with the statement in Form A." },
        { label: "Early or late", text: "Paying two or more periods in advance earns a 5% incentive. Paying after the six-month period draws a fine the State sets by notification, of up to 10%." },
      ],
    },
  ],
  pay: {
    text: "Employers deposit contributions on the Shram Kalyan Mandal's portal, which has moved to a new address; the old MPOnline address now only shows an establishment's details.",
    link: { href: "https://shramkalyanmandal.mp.gov.in/", label: "Madhya Pradesh Shram Kalyan Mandal portal" },
  },
  faqs: [
    {
      question: "What is the Labour Welfare Fund contribution in Madhya Pradesh?",
      answer: "₹10 from each worker and ₹50 from the employer every six months, from 30 January 2026. The employer's share is at least ₹2,500 a half-year, whatever the headcount.",
    },
    {
      question: "What changed in January 2026?",
      answer: "A Labour Department notification of 28 January 2026, published in the Gazette on 30 January, raised the employer's share from ₹30 to ₹50 a worker and the minimum from ₹1,500 to ₹2,500 a half-year. The worker's ₹10 is unchanged.",
    },
    {
      question: "Are micro units covered?",
      answer: "No. Units classed as micro industries under the MSMED Act, 2006 are exempt, though the State can withdraw the exemption if workers' interests require it.",
    },
  ],
  sources: ["mp-lwf-2026", "mp-lwf-act", "mp-lwf-board", "mp-lwf-guidelines"],
  documents: [
    {
      id: "mp-lwf-2026",
      title: "Notification under section 9(9): the employer's share ₹50 a worker and at least ₹2,500 every six months (Madhya Pradesh Rajpatra, Part 1, 30 January 2026, page 530)",
      number: "F. LAB-8-0003-2025-Sec-1-XVI (LAB)",
      date: "2026-01-28",
      authority: "Labour Department, Government of Madhya Pradesh",
      url: "https://govtpress.mp.gov.in/uploads/gazette/2026-01-30-05-part-1.pdf",
    },
    {
      id: "mp-lwf-act",
      title: "Madhya Pradesh Shram Kalyan Nidhi Adhiniyam, 1982, with its amendments (section 2: who it covers; section 9: contributions and due dates; section 28: micro industries) (PRS copy)",
      number: "No. 36 of 1983",
      date: "2026-03-26",
      authority: "Government of Madhya Pradesh",
      url: "https://prsindia.org/files/bills_acts/acts_states/madhya-pradesh/1983/1983MP36.pdf",
    },
    {
      id: "mp-lwf-board",
      title: "Contribution rates: ₹10 from the worker, ₹50 from the employer and an employer's minimum of ₹2,500 every six months (in Hindi)",
      number: "Board web page",
      date: "2026-12-01",
      authority: "Madhya Pradesh Shram Kalyan Mandal",
      url: "https://shramkalyanmandal.mponline.gov.in/Home/contribution",
    },
    {
      id: "mp-lwf-guidelines",
      title: "Guidelines for employers: every factory, and establishments with more than nine workers (in Hindi; still lists the employer's ₹30 from before 2026)",
      number: "Board web page",
      date: "2026-12-01",
      authority: "Madhya Pradesh Shram Kalyan Mandal",
      url: "https://shramkalyanmandal.mponline.gov.in/Home/GuidelinesForEmployers",
    },
  ],
  hub: { covers: "Factories, and units with 10+ workers", worker: "₹10 a half-year", employer: "₹50 a half-year, at least ₹2,500", due: "15 July and 15 January" },
  checked: "2026-12-01",
};
