import type { PtStateDetail } from "../types";

/**
 * Telangana, read on 1 Dec 2026 against the First Schedule and the Rules
 * as printed on tgct.gov.in, G.O.Ms. No. 82 of 2013 (the salary slabs),
 * G.O.Ms. No. 1629 of 2011 (rule 12(1): return and tax by the 10th) and the
 * 1987 Act as adapted (PRS copy of the Andhra Pradesh text: ss.5, 6, 7, 11,
 * 12).
 *
 * Left out, not confirmed: the online registration and payment address and
 * whether Form V must now be filed online, and the texts of the exemption
 * orders known only by title (G.O.Ms. 234/2007, 511/2001, 598/2003).
 */
export const ptState: PtStateDetail = {
  slug: "telangana",
  name: "Telangana",
  frame: "monthly",
  slabs: [
    { from: 0, to: 15000, tax: 0 },
    { from: 15001, to: 20000, tax: 150 },
    { from: 20001, tax: 200 },
  ],
  title: "Professional Tax in Telangana 2026: Slabs, Due Date",
  description:
    "Telangana professional tax for employers: nil up to ₹15,000 a month, ₹150 from ₹15,001 to ₹20,000, ₹200 above. Pay it with Form V by the 10th of the next month.",
  heading: "Professional Tax in Telangana.",
  lede: "A worker earning more than ₹15,000 in a month pays ₹150, and ₹200 above ₹20,000. The employer deducts it from salary and pays it with the Form V return by the 10th of the next month.",
  glance: [
    { label: "From a salary above", note: "a month", value: "₹15,000" },
    { label: "₹15,001 to ₹20,000", note: "a month", value: "₹150" },
    { label: "Above ₹20,000", note: "a month", value: "₹200", key: true },
    { label: "Due", note: "with Form V", value: "10th" },
  ],
  updatedFrom: "Telangana's Act and the Commercial Taxes Department",
  figure: {
    heading: "Professional tax slab in Telangana.",
    intro: "Entry 1 of the First Schedule, as substituted in February 2013 and printed by the Commercial Taxes Department: nothing up to ₹15,000, then ₹150, then ₹200.",
  },
  calculatorNote: "The employer deducts it from salary and pays it with the Form V return by the 10th of the next month.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose salary or wage for the month is more than ₹15,000. The employer deducts it from that month's pay." },
        { label: "Left out", text: "People with a disability of 40% or more, of any kind, are exempt under entry 39 of the Schedule." },
        { label: "Two employers", text: "A worker with more than one employer, or one taxed at a higher rate under another entry, can give the employer a certificate in Form III or IV and pay the tax themselves. The employer then does not deduct it." },
        { label: "The business itself", text: "A company, firm or factory that falls under another entry of the Schedule also takes a certificate of enrolment and pays its own yearly tax, before 30 June." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply for a certificate of registration in Form I within 30 days of becoming liable. Places of work under different assessing authorities need a separate application to each." },
        { label: "Deduct and pay", text: "Deduct the tax before the salary is paid. The employer owes it whether or not it was deducted." },
        { label: "Return", text: "File Form V for each month, showing workers by salary slab and the tax, with the payment, by the 10th of the next month. A return without proof of payment does not count as filed." },
        { label: "Where", text: "The Act, Rules, Schedule and forms are on the Commercial Taxes Department's site, tgct.gov.in." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "₹2 for every ₹100 of tax, or part of it, for each month or part of a month from the due date." },
        { label: "Penalty", text: "25% to 50% of the tax due, on top of the interest, if it is not paid within the time a notice of demand allows." },
        { label: "Late registration or return", text: "₹10 to ₹20 for each day an employer is late in applying for registration; ₹5 to ₹100 for each day a return is late without reasonable cause." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Who deducts", text: "The contractor that disburses the wages is the employer for its own workers, and registers, deducts and files Form V for them." },
        { label: "The contractor's own tax", text: "Contractors are taxed themselves on yearly turnover: nothing below ₹10 lakh, ₹1,250 from ₹10 lakh to ₹50 lakh and ₹2,500 above. Transport contractors pay ₹2,500." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Telangana?",
      answer: "Three slabs on the month's salary or wage: nothing up to ₹15,000, ₹150 from ₹15,001 to ₹20,000, and ₹200 above ₹20,000. A worker above ₹20,000 every month pays ₹2,400 in the year.",
    },
    {
      question: "What is the due date for professional tax in Telangana?",
      answer: "The 10th of the following month. The Form V return and the tax for the month go in together, and interest of 2% a month runs on anything paid late.",
    },
    {
      question: "Is professional tax deducted from contract workers?",
      answer: "Yes, from those earning more than ₹15,000 in the month. The contractor that pays their wages is their employer under the Act, so it registers, deducts the tax and files the return.",
    },
  ],
  sourceIds: ["tg-pt-schedule", "tg-pt-employer", "tg-pt-returns", "tg-pt-due-date", "tg-pt-rules", "ap-pt-act"],
  sources: [
    {
      id: "tg-pt-rules",
      title: "Professional Tax Rules, 1987, as printed by the Commercial Taxes Department: rule 3 (registration in Form I, for each assessing authority), rule 10 (the worker's certificate in Form III or IV), rule 20 (the register of deductions) and rule 24 (interest of ₹2 for every ₹100 a month)",
      number: "Tax on Professions, Trades, Callings and Employments Rules, 1987",
      date: "2026-12-01",
      authority: "Commercial Taxes Department, Telangana",
      url: "https://tgct.gov.in/tgportal/AllActs/APPT/APPTRules.aspx",
    },
  ],
  hub: { amount: "₹150 or ₹200 a month", who: "Salary above ₹15,000 in the month" },
  checked: "2026-12-01",
};
