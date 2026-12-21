import type { PtStateDetail } from "../types";

/**
 * Gujarat, read on 1 Dec 2026 against the Act of 1976 with its amending Acts
 * to 2021 (PRS copy: ss.4, 5(5), 6, 9(1); Act 23 of 2006 and Act 10 of 2008
 * amended the per-day penalties and the interest), the State's Schedule I
 * (nil up to ₹12,000, ₹200 above, from 1 Apr 2022), the 2008 notification of
 * designated authorities, the Commercial Tax Department's registration and
 * returns guideline, and the 1 Oct 2023 notification under s.9(1) fixing
 * interest at 1% a month (it replaces the Act's earlier 1.5%).
 *
 * Exactly ₹12,000 follows the Schedule ("up to ₹12,000": nil); the
 * Amdavad page's "₹12,000 or above" wording is not followed. Left out, not
 * confirmed from the Rules: the registration deadline, any quarterly option,
 * and the s.10 penalty as it now stands.
 */
export const ptState: PtStateDetail = {
  slug: "gujarat",
  name: "Gujarat",
  frame: "monthly",
  slabs: [
    { from: 0, to: 12_000, tax: 0 },
    { from: 12_001, tax: 200 },
  ],
  title: "Professional Tax in Gujarat 2026: Slab, Due Date",
  description:
    "Gujarat professional tax: ₹200 a month on salaries above ₹12,000, deducted by the employer and paid with the Form 5 return by the 15th of the next month.",
  heading: "Professional Tax in Gujarat.",
  lede: "Every worker earning more than ₹12,000 a month pays ₹200 a month. The employer deducts it from salary and pays it with the monthly return within 15 days of the month's end.",
  glance: [
    { label: "Each month", value: "₹200", key: true },
    { label: "Above a salary of", note: "a month", value: "₹12,000" },
    { label: "A year", value: "₹2,400" },
    { label: "Due", note: "with Form 5", value: "15th" },
  ],
  updatedFrom: "Gujarat's Act and the Commercial Tax Department",
  figure: {
    heading: "Professional tax slab in Gujarat.",
    intro: "Nil up to ₹12,000, ₹200 a month above it, from 1 April 2022.",
  },
  calculatorNote: "The employer deducts it from salary and pays it with the Form 5 return within 15 days of the month's end.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose salary or wage for the month is more than ₹12,000, in government or private employment. The rate applies from 1 April 2022." },
        { label: "Left out", text: "Salaries of ₹12,000 a month or less. A worker who leaves before the month ends pays for that month in proportion." },
        { label: "The business itself", text: "Companies, firms, factory occupiers and shops with more than five employees on average enrol for their own tax. The State's schedule lists ₹1,000 a year; a local body that collects the tax may list another amount." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Who collects", text: "The municipal corporation, municipality or district panchayat where the unit is, and the State elsewhere and for government salaries. Register and pay with that authority." },
        { label: "Register", text: "Every employer that deducts the tax holds a registration certificate, applied for in Form 1." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it. The employer owes it whether or not it was deducted." },
        { label: "Monthly return", text: "File the Form 5 return within 15 days of the month's end, with proof that the full tax is paid. A return without it does not count as filed." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "1% a month or part of a month on the unpaid tax, the rate the State specified under section 9(1) from 1 October 2023." },
        { label: "Late return", text: "A penalty of up to ₹10 for each day of delay." },
        { label: "Not registered", text: "A penalty of up to ₹20 for each day of delay in applying." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Gujarat?",
      answer: "One slab for salaried workers: ₹200 a month on a salary or wage of more than ₹12,000 for the month, ₹2,400 a year. At ₹12,000 or less there is no tax.",
    },
    {
      question: "When is professional tax paid in Gujarat?",
      answer: "Within 15 days of the end of each month. The employer pays the tax it deducted and files the Form 5 return with proof of payment.",
    },
    {
      question: "Who collects professional tax in Gujarat?",
      answer: "The local body where the unit is: the municipal corporation, the municipality or the district panchayat. The State collects it in other areas and for government salaries.",
    },
  ],
  sourceIds: ["gj-pt-act", "gj-pt-2022", "gj-pt-schedule", "gj-pt-authorities", "gj-pt-flow", "gj-pt-interest", "constitution-276"],
  sources: [
    {
      id: "gj-pt-act",
      title: "Gujarat State Tax on Professions, Trades, Callings and Employments Act, 1976, with its amending Acts to 2021 (section 4: the employer deducts; section 5: registration; section 6: monthly return within 15 days; section 9: interest) (PRS copy)",
      number: "President's Act No. 11 of 1976",
      date: "2021-04-09",
      authority: "Government of Gujarat",
      url: "https://prsindia.org/files/bills_acts/acts_states/gujarat/1976/Act%20No.%2011%20of%201976%20Gujarat.pdf",
    },
  ],
  hub: { amount: "₹200 a month", who: "Salary above ₹12,000 in the month" },
  checked: "2026-12-01",
};
