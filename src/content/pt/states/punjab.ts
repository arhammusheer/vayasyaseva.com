import type { PtStateDetail } from "../types";

/**
 * Punjab, read on 1 Dec 2026 against the Punjab State Development Tax Act,
 * 2018 (ss.2(j), 2(m), 4(2), 4(3), 5, 6(4), 10(2), 11 and the Schedule:
 * ₹200 a month for anyone assessable to income tax on salary), the Rules of
 * 2018 (rule 3: Form PSDT-1, one application for all places of work;
 * rule 10: annual return PSDT-6 by 30 April), the 2021 amendment of rules 12
 * and 14, and the Taxation Department's PSDT calendar. A flat tax, so no
 * slabs and no calculator.
 *
 * The monthly deposit date is rule 14(3), from the 2021 amendment (the last
 * day of the next month). The lump sum (checked 1 Dec 2026, cross-checked
 * against TeamLease RegTech and the Tribune): the 2025 amending Act adds
 * Schedule entry 3, ₹2,200 a year for those who opt, and s.10(4) (inserted
 * by its s.4), due by 30 April; the First Amendment Rules 2025 (G.S.R.174, in force on
 * publication, 7 Nov 2025) add rule 14(4) and rules 22 and 23 (opt in or
 * out in Form PSDT-17 or PSDT-18 by 31 March). Both are on the department's
 * portal in one file.
 *
 * Left out: the 2025 Act's new section 19 on penalties, whose commencement
 * was not confirmed, and with it the s.19 penalties of 2018; and which
 * income-tax exemption limit s.4(3) means.
 */
export const ptState: PtStateDetail = {
  slug: "punjab",
  name: "Punjab",
  frame: "monthly",
  slabs: [],
  title: "Professional Tax in Punjab 2026: Development Tax",
  description:
    "Punjab has no professional tax slabs: its State Development Tax is ₹200 a month for income-tax payers, deducted by the employer. Who pays, returns, interest.",
  heading: "Professional Tax in Punjab.",
  lede: "Punjab levies the State Development Tax instead: ₹200 a month for people who pay income tax on their salary. The employer deducts it; workers below the income-tax threshold pay nothing.",
  glance: [
    { label: "Each month", note: "income-tax payers", value: "₹200", key: true },
    { label: "A year", value: "₹2,400" },
    { label: "Or once a year", note: "by 30 April, if opted", value: "₹2,200" },
    { label: "Annual return", note: "Form PSDT-6", value: "30 April" },
  ],
  updatedFrom: "Punjab's Act and the Department of Excise and Taxation",
  figure: {
    heading: "₹200 a month, for income-tax payers.",
    intro: "No salary bands: one flat amount for anyone whose income is above the income-tax threshold.",
  },
  calculatorNote: "The employer deducts ₹200 a month from workers who pay income tax and deposits it by the last day of the next month.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone assessable to income tax on salary or wages. The tax is due only when the year's taxable income, before this tax, is above the income-tax exemption limit by at least the amount of this tax." },
        { label: "Left out", text: "Senior citizens, as the Income Tax Act defines them, and people who earn wages on a casual basis. Salary means pay received on a regular basis, more than 180 days; bonus and gratuity do not count." },
        { label: "The business itself", text: "A person assessable to income tax on business or profession pays ₹200 a month as well. Each branch of a firm or company counts as a separate person." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply for a registration certificate in Form PSDT-1 within 30 days of starting. One application covers every place of work in Punjab, filed online or through an authorised agency." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it, and deposit each month's tax by the last day of the next month. The employer owes it whether or not it was deducted." },
        { label: "Or once a year", text: "An employer or enrolled person can opt to pay ₹2,200 for the year instead of ₹200 a month. Apply in Form PSDT-17 by 31 March, before the year starts, and pay by 30 April by challan in Form PSDT-8. Opting out is Form PSDT-18, also by 31 March." },
        { label: "Annual return", text: "File Form PSDT-6 for the financial year by 30 April of the next year." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "2% of the tax due for each month or part of a month, where the employer does not deduct it or does not pay it, for as long as it stays unpaid." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Punjab?",
      answer: "There are no slabs. Punjab levies the State Development Tax: ₹200 a month, ₹2,400 a year, on anyone who pays income tax on a salary, or ₹2,200 once a year by 30 April for those who opt for the lump sum. Workers below the income-tax threshold pay nothing.",
    },
    {
      question: "Is the development tax deducted from every worker in Punjab?",
      answer: "No. Only from workers whose taxable income is above the income-tax exemption limit. Senior citizens and people who earn wages on a casual basis are left out.",
    },
    {
      question: "When is the Punjab development tax return due?",
      answer: "The employer files the annual return in Form PSDT-6 by 30 April, for the financial year just ended.",
    },
  ],
  sourceIds: ["pb-psdt-act", "pb-pt-psdt-2025", "pb-pt-psdt-rules-2018", "pb-psdt-rules-2021", "pb-pt-psdt-calendar", "constitution-276"],
  sources: [
    {
      id: "pb-pt-psdt-2025",
      title: "Punjab State Development Tax (Amendment) Act, 2025 (the ₹2,200 lump sum, Schedule entry 3, and s.10(4): due by 30 April) and the First Amendment Rules, 2025 (rules 14(4), 22 and 23: opting in or out in Forms PSDT-17 and PSDT-18 by 31 March), as the department publishes them together",
      number: "G.S.R.174/P.A.11/2018/S.23/Amd.(3)/2025",
      date: "2025-11-07",
      authority: "Department of Excise and Taxation, Punjab",
      url: "https://psdt.punjab.gov.in/docs/Form17Document.pdf",
    },
    {
      id: "pb-pt-psdt-rules-2018",
      title: "Punjab State Development Tax Rules, 2018 (rule 3: Form PSDT-1, one application for all places of work; rule 10: annual return in Form PSDT-6 by 30 April)",
      number: "G.S.R. 71/P.A.11/2018/S.23/2018",
      date: "2018-09-14",
      authority: "Department of Excise and Taxation, Punjab",
      url: "https://taxation.punjab.gov.in/attachments/attachment0015538141020201602663938_Punjab%20State%20Development%20Rules.pdf",
    },
    {
      id: "pb-pt-psdt-calendar",
      title: "Punjab State Development Tax due dates: the employer's annual return in Form PSDT-6 by 30 April of the next year",
      number: "PSDT calendar",
      date: "2020-10-26",
      authority: "Department of Excise and Taxation, Punjab",
      url: "https://taxation.punjab.gov.in/attachments/attachment0111313311020201604166193_PSDTCALENDER.pdf",
    },
  ],
  hub: { amount: "₹200 a month, as a development tax", who: "Income-tax payers only" },
  checked: "2026-12-01",
};
