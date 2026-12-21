import type { PtStateDetail } from "../types";

/**
 * Manipur, read on 1 Dec 2026 against the Manipur Professions, Trades,
 * Callings and Employments Taxation Act, 1981 (PRS copy: ss.2(d), 5, 6A,
 * 11, 19, 20), the Ninth Amendment Act, 2020 (Manipur Act 7 of 2020: s.2(d)
 * Explanations, s.3A, s.6A(3), s.19(5), ss.19A and 19B, s.20(4) and the
 * Schedule) and the Second Amendment Rules of 11 Oct 2022 (rule 3A, rule 5,
 * Form XII).
 *
 * The 2020 Act sets annual amounts; s.11(1) second proviso has a salaried
 * employee's tax taken in equal monthly instalments. Payment is stated both
 * ways the documents put it: s.19(3), within 30 days of deduction; Form XII,
 * monthly with the return by the last day of the next month.
 *
 * Left out, not confirmed: the date the 2020 Act was brought into force
 * (its commencement notification was not found), the 1982 Rules' return
 * form, and the PT portal (its certificate did not load on 1 Dec 2026).
 */
export const ptState: PtStateDetail = {
  slug: "manipur",
  name: "Manipur",
  frame: "annual",
  slabs: [
    { from: 0, to: 100000, tax: 0 },
    { from: 100001, to: 200000, tax: 1800 },
    { from: 200001, tax: 2500 },
  ],
  annualSplit: {
    kind: "text",
    note: "A salaried employee's tax is deducted in equal monthly instalments: ₹150 a month on ₹1,800. The Act sets no rounding for ₹2,500.",
  },
  title: "Professional Tax in Manipur 2026: Slabs, Due Date",
  description:
    "Manipur professional tax for employers: ₹1,800 a year on ₹1,00,001 to ₹2,00,000, ₹2,500 above. Deducted in equal monthly instalments, paid within 30 days.",
  heading: "Professional Tax in Manipur.",
  lede: "A worker earning above ₹2,00,000 in a year pays ₹2,500, and one earning ₹1,00,001 to ₹2,00,000 pays ₹1,800. The employer deducts it from salary in equal monthly instalments.",
  glance: [
    { label: "From a salary of", note: "a year", value: "₹1,00,001" },
    { label: "₹1,00,001 to ₹2,00,000", note: "a year, ₹150 a month", value: "₹1,800" },
    { label: "Above ₹2,00,000", note: "a year", value: "₹2,500", key: true },
    { label: "Pay in", note: "of deducting it", value: "30 days" },
  ],
  updatedFrom: "Manipur's Act and its 2020 and 2022 amendments",
  figure: {
    heading: "Professional tax slab in Manipur.",
    intro: "Three slabs on the year's total gross income, as the Ninth Amendment Act, 2020 set them.",
  },
  calculatorNote: "The employer deducts it in equal monthly instalments and pays each into a Government treasury within 30 days of deducting it.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose total gross income for the year is above ₹1,00,000." },
        { label: "Left out", text: "Members of the armed forces of the Union serving in Manipur, and people who earn wages on a casual basis, meaning employment of not more than 180 days in a year." },
        { label: "Two employers", text: "A worker with more than one employer, or also covered by another entry in the Schedule, can give the employer a certificate and pay the tax directly. The employer then does not deduct it." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply in Form XI within 90 days of becoming liable; the certificate is due within seven working days. Each place of work under a different assessing authority needs its own registration, and every branch counts as a separate person." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it. The employer owes it whether or not it was deducted. The Act has it paid into a Government treasury within 30 days of the deduction." },
        { label: "Monthly return", text: "The registration certificate (Form XII) asks for a return for each month by the last day of the next month, with the tax paid monthly and the receipted challan attached." },
        { label: "The business itself", text: "Companies, factory occupiers, shops and establishments, and partnership firms with turnover above ₹5 lakh pay ₹2,500 a year for themselves. Where several entries apply, only the highest is paid." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "2% of the unpaid tax for each month or part of a month." },
        { label: "Penalty", text: "50% to 200% of the tax due, where it is not paid by the date in the notice of demand. In default, the authority can also add up to the amount in arrear." },
        { label: "Not registered", text: "Up to ₹20 for each day an employer delays applying, and up to ₹1,000 for false information in the application." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Manpower agencies", text: "Manpower and private security service providers pay ₹2,500 a year as a business, and so do contractors and suppliers with turnover above ₹5 lakh. Their workers' tax is separate, deducted from wages." },
        { label: "Licences", text: "No authority may register a person, or grant or renew a licence, permit or registration, until that person's professional tax is paid." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Manipur?",
      answer: "Three slabs on total gross income for the year: nil up to ₹1,00,000, ₹1,800 from ₹1,00,001 to ₹2,00,000, and ₹2,500 above ₹2,00,000. For a salaried employee it is taken in equal monthly instalments.",
    },
    {
      question: "When is professional tax paid in Manipur?",
      answer: "The Act has the employer pay the deducted tax into a Government treasury within 30 days of each deduction. The registration certificate asks for a monthly return by the last day of the next month, with the tax paid and the challan attached.",
    },
    {
      question: "Is professional tax deducted from contract workers in Manipur?",
      answer: "Yes, from those earning above ₹1,00,000 in the year, unless the work is casual: employment of 180 days or less in a year is outside the Act. The contractor deducts it, and also pays ₹2,500 a year for itself if it supplies manpower or security.",
    },
  ],
  sourceIds: ["mn-pt-2020", "mn-pt-act", "mn-pt-rules-2022", "constitution-276"],
  sources: [
    {
      id: "mn-pt-2020",
      title: "Manipur Professions, Trades, Callings and Employments Taxation (Ninth Amendment) Act, 2020 (casual wage earners defined; section 3A: the employer deducts and pays; sections 19A and 19B: interest and penalty; section 20(4): licences; the Schedule: ₹1,800 and ₹2,500 a year), Manipur Gazette Extraordinary No. 431",
      number: "Manipur Act No. 7 of 2020; 2/11/2020-Leg/L",
      date: "2020-03-06",
      authority: "Law and Legislative Affairs Department, Government of Manipur",
      url: "https://manipurgovtpress.nic.in/media/gazzete/EOG_431_06-03-2020.pdf",
    },
    {
      id: "mn-pt-act",
      title: "Manipur Professions, Trades, Callings and Employments Taxation Act, 1981 (section 5: exemption; section 6A: registration; section 11: equal monthly instalments; section 19: payment within 30 days of deduction) (PRS copy)",
      number: "Manipur Act 5 of 1981",
      date: "1981-10-17",
      authority: "Government of Manipur",
      url: "https://prsindia.org/files/bills_acts/acts_states/manipur/1981/Manipur%20Act%205%20of%201981.pdf",
    },
    {
      id: "mn-pt-rules-2022",
      title: "Manipur Professions, Trades, Callings and Employments Taxation (Second Amendment) Rules, 2022 (rule 3A: registration in Form XI; Form XII: monthly return by the last day of the next month), Manipur Gazette Extraordinary No. 326",
      number: "FX-7/25/2022-e-FD",
      date: "2022-10-11",
      authority: "Finance Department, Government of Manipur",
      url: "https://manipurgovtpress.nic.in/media/gazzete/EG-326.pdf",
    },
  ],
  hub: { amount: "₹1,800 or ₹2,500 a year", who: "Salary above ₹1,00,000 in the year" },
  checked: "2026-12-01",
};
