import type { PtStateDetail } from "../types";

/**
 * Tamil Nadu, read on 1 Dec 2026 against the Tamil Nadu Urban Local Bodies
 * Act, 1998, Chapter VI-A (ss.117-A to 117-H, State Finance Commission
 * copy), the Amendment Act 35 of 2022, the Urban Local Bodies Rules, 2023
 * (rules 274 to 288, G.O.Ms. No. 45 of 2023) and Greater Chennai
 * Corporation's Revenue Department page (its rates from the second half of
 * 2024-25).
 *
 * Left out, not confirmed: village panchayats' current rates (the Rural
 * Development page still prints the 1998 table), other councils' revisions
 * since 2023, and the content of Form 14.
 */
export const ptState: PtStateDetail = {
  slug: "tamil-nadu",
  name: "Tamil Nadu",
  frame: "half-yearly",
  slabs: [
    { from: 0, to: 21000, tax: 0 },
    { from: 21001, to: 30000, tax: 135 },
    { from: 30001, to: 45000, tax: 315 },
    { from: 45001, to: 60000, tax: 690 },
    { from: 60001, to: 75000, tax: 1025 },
    { from: 75001, tax: 1250 },
  ],
  localBodyNote:
    "Each council revises its rates once every five years, by 25% to 35%, and the state's slabs apply until it does. Greater Chennai Corporation's rates are from October 2024.",
  // Greater Chennai Corporation's Revenue page, "w.e.f. II/2024-2025": the same slabs, its own tax (read again on 22 Dec 2026).
  places: {
    rest: "Other cities and towns",
    own: [
      {
        name: "Chennai",
        slabs: [
          { from: 0, to: 21000, tax: 0 },
          { from: 21001, to: 30000, tax: 180 },
          { from: 30001, to: 45000, tax: 425 },
          { from: 45001, to: 60000, tax: 930 },
          { from: 60001, to: 75000, tax: 1025 },
          { from: 75001, tax: 1250 },
        ],
      },
    ],
  },
  title: "Professional Tax in Tamil Nadu 2026: Slabs, Due Dates",
  description:
    "Tamil Nadu professional tax for employers: ₹135 to ₹1,250 a half-year on income above ₹21,000, deducted from August and January pay, due 30 Sept and 31 March.",
  heading: "Professional Tax in Tamil Nadu.",
  lede: "Each city and town council levies it every half-year, from ₹135 up to ₹1,250, on half-yearly income above ₹21,000. The employer deducts it from the August and January pay and pays the council by 30 September and 31 March.",
  glance: [
    { label: "From income above", note: "a half-year, or ₹3,500 a month", value: "₹21,000" },
    { label: "Top slab", note: "above ₹12,500 a month", value: "₹1,250", key: true },
    { label: "Deducted from", note: "the pay for", value: "Aug, Jan" },
    { label: "Paid by", value: "30 Sep, 31 Mar" },
  ],
  updatedFrom: "Tamil Nadu's Urban Local Bodies Act and Rules",
  figure: {
    heading: "Professional tax slab in Tamil Nadu.",
    intro: "The six slabs the Urban Local Bodies Rules, 2023 set for city and town councils, on average half-yearly income, then Chennai's own rates on the same slabs.",
  },
  calculatorNote: "The employer deducts it from the August and January pay and pays the council by 30 September and 31 March.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose place of work is in the council's area, on the slab for their average half-yearly income: the average of the two half-years of the previous financial year." },
        { label: "What counts", text: "Pay, dearness allowance and other regular pay and perquisites. Bonus and gratuity are left out." },
        { label: "Left out", text: "People employed on a casual basis, members of the armed forces, CRPF and CISF serving in the State, and persons with a benchmark disability." },
        { label: "Village panchayats", text: "Village panchayats levy their own tax under the Tamil Nadu Panchayats Act, 1994. The slabs on this page are for urban local bodies." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "File a return with the Commissioner showing the salaries paid and the tax deducted. The council assigns a permanent number and issues a certificate within 30 days, valid until the next general revision." },
        { label: "Deduct", text: "Deduct the tax from the pay bills for August and January. The employer owes it whether or not it was deducted." },
        { label: "Pay", text: "Pay each half-year's tax by 30 September and 31 March, with the details in Form 14. Tax recovered in monthly instalments is still paid in one sum on time." },
        { label: "Pay not drawn", text: "If a worker's August or January pay was not drawn, deduct the tax when it is, and pay it with Form 14 within 15 days." },
        { label: "Where", text: "At the municipal office, through the council's online payment, or by challan, cheque or demand draft to the Commissioner. Greater Chennai Corporation takes payment on its website." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "1% simple interest a month on the unpaid tax, for the whole period of default." },
        { label: "Penalty", text: "A sum equal to the shortfall, where a return is incorrect or incomplete, imposed within three years of the assessment." },
        { label: "No return", text: "A return without proof of payment does not count as filed. Where none is filed, the Commissioner assesses the tax due." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Tamil Nadu?",
      answer: "Six slabs on average half-yearly income under the 2023 Rules: nothing up to ₹21,000, then ₹135, ₹315, ₹690, ₹1,025, and ₹1,250 above ₹75,000. Councils revise these every five years; Greater Chennai Corporation now charges ₹180, ₹425 and ₹930 on the three lowest taxed slabs.",
    },
    {
      question: "When is professional tax paid in Tamil Nadu?",
      answer: "Twice a year. The employer deducts it from the August and January pay and pays the council by 30 September for April to September, and by 31 March for October to March.",
    },
    {
      question: "Is professional tax deducted from contract workers in Tamil Nadu?",
      answer: "Yes, unless they are employed on a casual basis. The contractor that disburses their salary is the employer, so it deducts the tax and pays the council where they work.",
    },
  ],
  sourceIds: ["tn-pt-rules-2023", "tn-pt-ulb-act", "tn-pt-2022", "tn-pt-gcc", "tn-pt-panchayats"],
  sources: [
    {
      id: "tn-pt-rules-2023",
      title: "Tamil Nadu Urban Local Bodies Rules, 2023, rules 274 to 288: the half-yearly Table (rule 275), deduction from August and January pay with Form 14 (rule 277), payment by 30 September and 31 March (rule 284) and 1% interest a month (rule 286) (gazette copy hosted by Sivaganga municipality)",
      number: "G.O.Ms. No. 45, MAWS (Election), S.R.O. A-17(a)/2023",
      date: "2023-04-12",
      authority: "Municipal Administration and Water Supply Department, Tamil Nadu",
      url: "https://tnurbantree.tn.gov.in/sivagangai/wp-content/uploads/sites/38/2023/07/2023-Service-Rules-404-pages.pdf",
    },
    {
      id: "tn-pt-ulb-act",
      title: "Tamil Nadu Urban Local Bodies Act, 1998, Chapter VI-A: the five-yearly revision (section 117-B(13)), the employer deducts and pays (117-C), returns (117-D), penalty and interest (117-F) and exemptions (117-H) (State Finance Commission copy)",
      number: "Tamil Nadu Act 9 of 1999, sections 117-A to 117-H",
      date: "2026-12-01",
      authority: "Tamil Nadu State Finance Commission",
      url: "https://tnsfc.tn.gov.in/assets/pdf/TN-ULB-Act-1998.pdf",
    },
    {
      id: "tn-pt-2022",
      title: "Tamil Nadu Urban Local Bodies (Amendment) Act, 2022, sections 60 and 61: section 117-B(2) substituted, with the tax at most ₹2,500 an employee a year, and the benchmark-disability exemption (Tamil; copy hosted by Dindigul)",
      number: "Tamil Nadu Act 35 of 2022",
      date: "2022-09-14",
      authority: "Government of Tamil Nadu",
      url: "https://www.tnurbantree.tn.gov.in/dindigul/wp-content/uploads/sites/30/2023/04/ULB-ACT-2022_1998.pdf",
    },
    {
      id: "tn-pt-gcc",
      title: "Greater Chennai Corporation, Revenue Department: profession tax slabs, the half-yearly rates from the second half of 2024-25, and online payment",
      number: "Revenue Department page",
      date: "2026-12-01",
      authority: "Greater Chennai Corporation",
      url: "https://chennaicorporation.gov.in/gcc/department/revenue/",
    },
    {
      id: "tn-pt-panchayats",
      title: "Tamil Nadu Panchayats Act, 1994, Chapter IX-A: tax on professions, trades, callings and employments in village panchayats (sections 198-A to 198-I)",
      number: "Tamil Nadu Act 21 of 1994, Chapter IX-A",
      date: "2026-12-01",
      authority: "Rural Development and Panchayat Raj Department, Tamil Nadu",
      url: "https://tnrd.tn.gov.in/pract/chapter_IXA.htm",
    },
  ],
  hub: { amount: "₹135 to ₹1,250 a half-year", who: "Half-yearly income above ₹21,000" },
  checked: "2026-12-01",
};
