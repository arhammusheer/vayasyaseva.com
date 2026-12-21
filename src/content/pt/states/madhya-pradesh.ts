import type { PtStateDetail } from "../types";

/**
 * Madhya Pradesh, read on 1 Dec 2026 against the Vritti Kar Adhiniyam, 1995
 * (PRS copy and the Commercial Tax Department's compilation: ss.2, 4, 8, 9,
 * 12, 13), Act 20 of 2018 (the Schedule from 1 Apr 2018: annual slabs, with
 * ₹166 × 11 + ₹174 and ₹208 × 11 + ₹212 "for the twelfth month") and the
 * Rules (rule 3: Form 1; rule 13: a twelfth of the year's tax each month).
 * "Year" is the financial year (s.2), so the twelfth month is March.
 *
 * Left out, not confirmed as current: the quarterly Form 7 return by the
 * 15th (rule 11; the Rules copy is undated), any interest on late payment,
 * and Act 20 of 2023 (not obtained).
 */
export const ptState: PtStateDetail = {
  slug: "madhya-pradesh",
  name: "Madhya Pradesh",
  frame: "annual",
  slabs: [
    { from: 0, to: 225_000, tax: 0 },
    { from: 225_001, to: 300_000, tax: 1_500 },
    { from: 300_001, to: 400_000, tax: 2_000 },
    { from: 400_001, tax: 2_500 },
  ],
  annualSplit: { kind: "twelfths", lastMonth: "March" },
  title: "Professional Tax in Madhya Pradesh 2026: Slabs",
  description:
    "Madhya Pradesh professional tax: ₹1,500 to ₹2,500 a year on salaries above ₹2,25,000, deducted monthly by the employer and paid within 10 days of month-end.",
  heading: "Professional Tax in Madhya Pradesh.",
  lede: "Workers earning more than ₹2,25,000 a year pay ₹1,500, ₹2,000 or ₹2,500 a year, as per slab. The employer deducts a twelfth of it each month and pays it within 10 days of the month's end.",
  glance: [
    { label: "Tax starts above", note: "a year", value: "₹2,25,000" },
    { label: "Each month", note: "above ₹4,00,000 a year", value: "₹208", key: true },
    { label: "March", note: "the last month", value: "₹212" },
    { label: "Paid within", note: "of the month's end", value: "10 days" },
  ],
  updatedFrom: "Madhya Pradesh's Act and the Commercial Tax Department",
  figure: {
    heading: "Professional tax slab in Madhya Pradesh.",
    intro: "Four slabs on the year's salary, taken from it in twelve monthly parts.",
  },
  calculatorNote: "The employer deducts a twelfth of the year's tax each month, the balance in the last month of the year (March), and pays it within 10 days of the month's end.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone in employment whose salary or wage for the year is more than ₹2,25,000. Bonus, gratuity and pension do not count as salary." },
        { label: "Left out", text: "People who earn a salary or wage on a casual basis. A worker who leaves before the year ends pays for the part of the year worked." },
        { label: "The business itself", text: "A business registered under GST with an annual turnover above ₹20 lakh pays ₹2,500 a year for itself." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply for a registration certificate in Form 1 within 30 days of becoming liable. One application covers every place of work in the State, filed where the principal place of work is." },
        { label: "Deduct", text: "Deduct a twelfth of each worker's tax for the year from every month's salary, the balance in the last month of the year (March). The employer owes the tax whether or not it was deducted." },
        { label: "Pay", text: "By treasury challan, within 10 days of the end of the month for which it was deducted." },
        { label: "Returns", text: "Each return carries the paid challans. A return without proof of full payment does not count as filed." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Penalty", text: "2% a month of the tax due, up to two-thirds of it, where the tax is not paid on time without reasonable cause." },
        { label: "Late return", text: "Up to ₹20 for each day of delay." },
        { label: "Not registered", text: "Up to ₹20 for each day of delay in applying, at most ₹2,500." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Madhya Pradesh?",
      answer: "On the year's salary: nil up to ₹2,25,000; ₹1,500 from ₹2,25,001 to ₹3,00,000; ₹2,000 from ₹3,00,001 to ₹4,00,000; and ₹2,500 above ₹4,00,000. Monthly, that is ₹125, ₹166 (₹174 in March) or ₹208 (₹212 in March).",
    },
    {
      question: "Why is professional tax ₹212 in March in Madhya Pradesh?",
      answer: "The tax is set for the year and taken in twelve parts. ₹2,500 a year is ₹208 for eleven months and ₹212 for the twelfth, which is March because the year runs from April.",
    },
    {
      question: "Is professional tax deducted from casual workers in Madhya Pradesh?",
      answer: "No. The Act leaves out people who earn a salary or wage on a casual basis. Workers employed on a regular basis pay on the year's salary, and the employer deducts it.",
    },
  ],
  sourceIds: ["mp-pt-act-1995", "mp-pt-act-2018", "mp-pt-rules-1995", "constitution-276"],
  sources: [
    {
      id: "mp-pt-act-1995",
      title: "Madhya Pradesh Vritti Kar Adhiniyam, 1995 (section 2: casual earners left out; section 4: the employer deducts monthly; section 8: registration; section 9: returns; section 12(2): payment within 10 days; section 13: penalty) (PRS copy)",
      number: "M.P. Act No. 16 of 1995",
      date: "1995-04-01",
      authority: "Government of Madhya Pradesh",
      url: "https://prsindia.org/files/bills_acts/acts_states/madhya-pradesh/1995/1995MP16.pdf",
    },
    {
      id: "mp-pt-act-2018",
      title: "Madhya Pradesh Vritti Kar (Sanshodhan) Adhiniyam, 2018: the Schedule replaced, salary slabs on the year's salary, from 1 April 2018 (Madhya Pradesh Gazette)",
      number: "M.P. Act No. 20 of 2018",
      date: "2018-07-18",
      authority: "Law and Legislative Affairs Department, Government of Madhya Pradesh",
      url: "https://mptax.mp.gov.in/mpvatweb/download/act/pdf/PT-Amendment-Act-2018.pdf",
    },
    {
      id: "mp-pt-rules-1995",
      title: "Madhya Pradesh Vritti Kar Adhiniyam and Rules, 1995 (rule 3: Form 1; rule 13: a twelfth of the year's tax each month)",
      number: "Madhya Pradesh Vritti Kar Niyam, 1995",
      date: "1995-04-01",
      authority: "Commercial Tax Department, Madhya Pradesh",
      url: "https://mptax.mp.gov.in/mpvatweb/download/act/pdf/PTACTRules.pdf",
    },
  ],
  hub: { amount: "₹1,500 to ₹2,500 a year", who: "Salary above ₹2,25,000 a year" },
  checked: "2026-12-01",
};
