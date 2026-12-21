import type { PtStateDetail } from "../types";

/**
 * Andhra Pradesh, read on 1 Dec 2026 against the Act of 1987 (PRS copy:
 * ss.5, 6, 7, 11, 12), the First Schedule as substituted by G.O.Ms. No. 82
 * of 2013, rule 12(1) as amended by G.O.Ms. No. 1629 of 2011 and rules 3,
 * 10, 20 and 24 of the 1987 Rules (the common pre-2014 text, served by the
 * Telangana Commercial Taxes Department).
 *
 * Left out, not confirmed: the apct.gov.in portal's registration and filing
 * steps (the site is script-rendered), and G.O.Ms. No. 63 of 2025 on
 * collection in Visakhapatnam and Vijayawada (only its title was seen).
 */
export const ptState: PtStateDetail = {
  slug: "andhra-pradesh",
  name: "Andhra Pradesh",
  frame: "monthly",
  slabs: [
    { from: 0, to: 15000, tax: 0 },
    { from: 15001, to: 20000, tax: 150 },
    { from: 20001, tax: 200 },
  ],
  title: "Andhra Pradesh Professional Tax 2026: Slabs, Due Date",
  description:
    "Andhra Pradesh professional tax for employers: nil up to ₹15,000 a month, ₹150 up to ₹20,000, ₹200 above. Paid with the Form V return by the 10th of next month.",
  heading: "Professional Tax in Andhra Pradesh.",
  lede: "A worker earning more than ₹15,000 in a month pays ₹150, and ₹200 once the salary is above ₹20,000. The employer deducts it and pays it with the Form V return by the 10th of the next month.",
  glance: [
    { label: "From a salary above", note: "a month", value: "₹15,000" },
    { label: "₹15,001 to ₹20,000", note: "a month", value: "₹150" },
    { label: "Above ₹20,000", note: "a month", value: "₹200", key: true },
    { label: "Due", note: "with Form V", value: "10th" },
  ],
  updatedFrom: "Andhra Pradesh's Act, its 2013 Schedule and the Rules",
  figure: {
    heading: "Professional tax slab in Andhra Pradesh.",
    intro: "The salary entry of the First Schedule, as substituted from 6 February 2013: nothing up to ₹15,000, then ₹150, then ₹200 a month.",
  },
  calculatorNote: "The employer deducts it from the month's salary and pays it with the Form V return by the 10th of the next month.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose salary or wage for the month is more than ₹15,000. The tax is the same every month, so ₹200 a month comes to ₹2,400 a year." },
        { label: "Left out", text: "People with a disability of 40% or more, of any kind, are exempt under the Schedule." },
        { label: "Two employers", text: "A worker with more than one employer, or one taxed at a higher rate under another entry, can give the employer a certificate in Form III or IV and pay the tax themselves. The employer then does not deduct it." },
        { label: "The business itself", text: "A company, firm or factory that falls under another entry of the Schedule also enrols and pays its own yearly tax, before 30 June." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply for a certificate of registration in Form I within 30 days of becoming liable, separately to each assessing authority whose area has a place of work." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it. The employer owes the tax whether or not it was deducted." },
        { label: "Return", text: "File the Form V return each month with the tax, by the 10th of the next month. A return without proof of payment does not count as filed." },
        { label: "Records", text: "Keep a register of the salary paid to each worker and the tax deducted from it." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "2% of the unpaid tax for each month or part of a month, from the due date. It applies to tax not deducted and to tax deducted but not paid." },
        { label: "Penalty", text: "25% to 50% of the tax, on top of the interest, if it is not paid within the time a notice of demand allows." },
        { label: "Late registration or return", text: "₹10 to ₹20 for each day an employer is late in applying for registration; ₹5 to ₹100 for each day a return is late without reasonable cause." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Who deducts", text: "The contractor that pays the wages is the employer for its own workers. It registers, deducts the tax and files Form V for them." },
        { label: "The contractor's own tax", text: "Contractors also pay for themselves, by yearly turnover: nothing below ₹10 lakh, ₹1,250 from ₹10 lakh to ₹50 lakh and ₹2,500 above." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Andhra Pradesh?",
      answer: "Three slabs on the month's salary or wage: nothing up to ₹15,000, ₹150 from ₹15,001 to ₹20,000, and ₹200 above ₹20,000. These are the rates of the First Schedule as substituted from 6 February 2013.",
    },
    {
      question: "When is professional tax due in Andhra Pradesh?",
      answer: "By the 10th of the month after the salary month. The employer pays the tax and files the Form V return together; a return without proof of payment does not count as filed.",
    },
    {
      question: "Is professional tax deducted from contract workers?",
      answer: "Yes, on the same slabs, from those earning more than ₹15,000 in the month. The contractor that pays their wages is the employer: it registers, deducts the tax and files Form V for them.",
    },
  ],
  sourceIds: ["ap-pt-act", "ap-pt-schedule", "ap-pt-2013", "tg-pt-due-date", "tg-pt-rules"],
  sources: [],
  hub: { amount: "₹150 or ₹200 a month", who: "Salary above ₹15,000 in the month" },
  checked: "2026-12-01",
};
