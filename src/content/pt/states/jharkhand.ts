import type { PtStateDetail } from "../types";

/**
 * Jharkhand, read on 1 Dec 2026 against the Commercial Taxes Department's
 * copy of the Jharkhand Tax on Professions, Trades, Callings and
 * Employments Act, 2011 (headed "Bill, 2011"; Act 2 of 2012 per the
 * department's S.O. 79 of 2020): ss.2, 3, 5, 6, 7, 8, 12 and the Schedule;
 * the Amendment Rules of 2020 (S.O. 79: rules 3, 13, 18) and the
 * department's letter of 22 Dec 2020 on the registration fee.
 *
 * Left out, not confirmed: the Act's commencement date, and any amendment
 * of the Schedule (a full gazette search was not possible).
 */
export const ptState: PtStateDetail = {
  slug: "jharkhand",
  name: "Jharkhand",
  frame: "annual",
  slabs: [
    { from: 0, to: 300000, tax: 0 },
    { from: 300001, to: 500000, tax: 1200 },
    { from: 500001, to: 800000, tax: 1800 },
    { from: 800001, to: 1000000, tax: 2100 },
    { from: 1000001, tax: 2500 },
  ],
  annualSplit: {
    kind: "text",
    note: "Charged by the month and paid by the quarter, within 15 days of its end; the year's tax can be paid in advance in the first quarter.",
  },
  title: "Professional Tax in Jharkhand 2026: Slabs, Due Dates",
  description:
    "Jharkhand professional tax for employers: nil up to ₹3 lakh a year, then ₹1,200 to ₹2,500 a year as per slab, paid each quarter within 15 days on Form JPT-03.",
  heading: "Professional Tax in Jharkhand.",
  lede: "A worker earning more than ₹3 lakh a year pays ₹1,200 to ₹2,500 a year, as per slab. The employer deducts it from monthly salary and pays it each quarter, within 15 days of the quarter's end.",
  glance: [
    { label: "Tax-free up to", note: "a year", value: "₹3,00,000" },
    { label: "₹3 lakh to ₹5 lakh", note: "a year", value: "₹1,200", key: true },
    { label: "Above ₹10 lakh", note: "a year", value: "₹2,500" },
    { label: "Due", note: "after each quarter, Form JPT-03", value: "15 days" },
  ],
  updatedFrom: "Jharkhand's Act and the Commercial Taxes Department",
  figure: {
    heading: "Professional tax slab in Jharkhand.",
    intro: "Entry 1 of the Schedule to the Act: nothing up to ₹3,00,000 a year, then ₹1,200, ₹1,800, ₹2,100 and ₹2,500.",
  },
  calculatorNote: "The employer deducts it from monthly salary and pays it on Form JPT-03 within 15 days of each quarter's end.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Employees earning more than ₹3 lakh in the year who work 120 days or more in it. Salary includes dearness allowance and perquisites; bonus, gratuity and pension do not count." },
        { label: "Left out", text: "People employed with the Union Ministry of Defence, the Union Ministry of Home Affairs and the Border Security Force." },
        { label: "Two employers", text: "A worker with more than one employer, or taxed at a higher rate under another entry, can give the employer a certificate and pay the tax themselves. The employer then does not deduct it." },
        { label: "The business itself", text: "A factory occupier pays ₹1,000 a year. A shop or establishment pays by headcount: ₹500 up to 5 employees, ₹1,000 up to 10, ₹2,000 up to 20 and ₹2,500 above. Where several entries apply, the highest counts." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply online in Form JPT-01 within 60 days of becoming liable. The certificate, Form JPT-02, is generated within 24 hours, and there is no fee." },
        { label: "Deduct and pay", text: "Deduct the tax from the monthly salary before paying it. The employer owes it whether or not it was deducted." },
        { label: "Each quarter", text: "Pay online in Form JPT-03 within 15 days of the quarter's end. The return, Form JPT-04, is generated on payment and counts as filed. The year's tax can be paid in advance in the first quarter." },
        { label: "Where", text: "On the Commercial Taxes Department's portal, ctax.jharkhand.gov.in." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "2% of the tax payable for each month of default or part of a month." },
        { label: "Penalty", text: "15% to 25% of the tax due, on top of the interest, if it is not paid within the time a notice of demand allows." },
        { label: "Late registration or return", text: "₹10 to ₹20 for each day an employer is late in applying for registration; ₹50 to ₹500 for each day a return is late without reasonable cause." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Who deducts", text: "The contractor that pays the wages, on a regular basis or otherwise, is the employer and deducts the tax for its workers." },
        { label: "The contractor's own tax", text: "Contractors also pay for themselves: Class I ₹2,500, Class II ₹2,000 and Class III ₹1,000 a year. Other contractors pay ₹1,500 a year below ₹10 lakh of works contracts in the year, and ₹2,500 above." },
        { label: "Agencies", text: "Agencies providing security personnel pay ₹2,500 a year for themselves." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Jharkhand?",
      answer: "Five slabs on the year's salary: nothing up to ₹3,00,000, ₹1,200 up to ₹5,00,000, ₹1,800 up to ₹8,00,000, ₹2,100 up to ₹10,00,000 and ₹2,500 above. The tax is charged by the month and paid by the quarter.",
    },
    {
      question: "When is professional tax paid in Jharkhand?",
      answer: "Within 15 days of each quarter's end: by 15 July, 15 October, 15 January and 15 April, online in Form JPT-03. The return, Form JPT-04, is generated on payment.",
    },
    {
      question: "Is professional tax deducted from contract workers in Jharkhand?",
      answer: "Yes, from those earning more than ₹3 lakh a year who work 120 days or more in it. The contractor that pays their wages deducts it, and pays its own yearly tax as a contractor as well.",
    },
  ],
  sourceIds: ["jh-pt-act", "jh-pt-rules-2020", "jh-pt-fee"],
  sources: [
    {
      id: "jh-pt-act",
      title: "Jharkhand Tax on Professions, Trades, Callings and Employments Act, 2011: who pays and the ₹3 lakh threshold (section 3), the employer deducts and pays within 15 days of the quarter (sections 5 and 6), registration, returns and penalties (sections 7, 8 and 12) and the Schedule (the Commercial Taxes Department's copy, headed Bill, 2011)",
      number: "Jharkhand Act 2 of 2012",
      date: "2015-12-31",
      authority: "Commercial Taxes Department, Jharkhand",
      url: "https://ctax.jharkhand.gov.in/documents/10231/16291/Other+Acts+and+Rules/4191b34f-315c-43c9-9ceb-628d3c2cb46a?version=1.2",
    },
    {
      id: "jh-pt-rules-2020",
      title: "Professional Tax (Amendment) Rules, 2020: online registration in Form JPT-01 (rule 3), quarterly payment in Form JPT-03 with the Form JPT-04 return generated on payment (rule 13), interest of 2% a month (rule 18)",
      number: "S.O. No. 79, Jharkhand Gazette Extraordinary No. 457",
      date: "2020-09-22",
      authority: "Commercial Taxes Department, Jharkhand",
      url: "https://ctax.jharkhand.gov.in/documents/10231/104268700/S.O.+No.+79++dated+22nd+September,+2020+PT+RULES+AMENDMENT/e54be38b-0789-408c-8801-8d937f670354?version=1.0",
    },
    {
      id: "jh-pt-fee",
      title: "Letter: no fee for professional tax registration",
      number: "Letter of the Joint Commissioner of State Tax (Taxation)",
      date: "2020-12-22",
      authority: "Commercial Taxes Department, Jharkhand",
      url: "https://ctax.jharkhand.gov.in/documents/10231/188350/JPT+Registration+Fee/5c34e408-763a-424f-81dc-e70cd361ec09?version=1.0",
    },
  ],
  hub: { amount: "₹1,200 to ₹2,500 a year", who: "Salary above ₹3 lakh a year" },
  checked: "2026-12-01",
};
