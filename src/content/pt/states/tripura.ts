import type { PtStateDetail } from "../types";

/**
 * Tripura, read on 1 Dec 2026 against the Tripura Professions, Trades,
 * Callings and Employments Taxation Act, 1997 (ss.4, 5, 6, 8, 9, 10, 27),
 * the Rules of 1998 (rule 3), the Amendment Rules of 11 Jan 2021 (rule 12
 * substituted: annual Form VII by 30 April, tax paid before filing), the
 * Finance Department's rate notification of 25 Jul 2018 with its corrigendum
 * of 30 Oct 2018, the Commissionerate's FAQ (2019) and ptax.tripura.gov.in.
 *
 * Left out, not confirmed: a monthly deposit date (the 2021 rule sets none;
 * Form VII works out interest month by month), the penalty amounts under
 * ss.5(6), 5(7) and 6(3) (left to notifications not found), and the age and
 * disability exemptions some summaries claim.
 */
export const ptState: PtStateDetail = {
  slug: "tripura",
  name: "Tripura",
  frame: "monthly",
  slabs: [
    { from: 0, to: 7500, tax: 0 },
    { from: 7501, to: 15000, tax: 150 },
    { from: 15001, tax: 208 },
  ],
  title: "Professional Tax in Tripura 2026: Slabs, Due Date",
  description:
    "Tripura professional tax for employers: ₹150 a month on ₹7,501 to ₹15,000, ₹208 above ₹15,000. Tax paid before the annual Form VII return, due by 30 April.",
  heading: "Professional Tax in Tripura.",
  lede: "A worker earning above ₹15,000 a month pays ₹208, and one earning ₹7,501 to ₹15,000 pays ₹150. The employer deducts it, pays it into the treasury and files the year's Form VII return by 30 April.",
  glance: [
    { label: "From a salary of", note: "a month", value: "₹7,501" },
    { label: "₹7,501 to ₹15,000", note: "a month", value: "₹150" },
    { label: "Above ₹15,000", note: "a month", value: "₹208", key: true },
    { label: "Annual return", note: "Form VII, tax paid first", value: "30 April" },
  ],
  updatedFrom: "Tripura's Act and the Commissionerate of Taxes and Excise",
  figure: {
    heading: "Three bands on the month's gross income.",
    intro: "In force since 25 July 2018, as corrected on 30 October 2018. A year comes to ₹1,800 in the middle band and ₹2,496 at the top.",
  },
  calculatorNote: "The employer deducts it every month and pays the year's tax into the treasury before filing Form VII by 30 April.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose gross income for the month is above ₹7,500." },
        { label: "Left out", text: "People under the Army, Navy or Air Force Acts serving in Tripura." },
        { label: "Two employers", text: "A worker with more than one employer, or also covered by another entry in the Schedule, can give the employer a certificate in Form V and pay the tax directly. The employer then does not deduct it." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply in Form I within 90 days of becoming liable; the authority decides within 30 days. Each place of work under a different authority needs its own application." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it. The employer owes it whether or not it was deducted." },
        { label: "The year", text: "File the annual return in Form VII by 30 April after the financial year, with copies of the challans. The full tax goes into the treasury before the return is filed. Form VII lists the tax and any interest month by month." },
        { label: "The business itself", text: "Companies, factory occupiers and shops-and-establishments employers pay ₹2,500 a year for themselves, before 30 September, or within a month of enrolling after August. Where several entries apply, the highest one is paid." },
        { label: "Where", text: "On the Profession Tax portal, ptax.tripura.gov.in, for enrolment and payment." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "2% of the unpaid tax for each month or part of a month." },
        { label: "Penalty", text: "Up to 200% of the tax due, where it is not paid by the date in the notice of demand." },
        { label: "Offences", text: "On conviction, up to six months' imprisonment, a fine of up to ₹5,000, or both, and up to ₹100 a day while the offence continues." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Manpower agencies", text: "Manpower and private security service providers pay ₹2,500 a year as a business, and so do contractors and suppliers with turnover above ₹5 lakh. Their workers' tax is separate: the agency deducts it from wages as the employer." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Tripura?",
      answer: "Three bands on monthly gross income: nil up to ₹7,500, ₹150 a month from ₹7,501 to ₹15,000, and ₹208 a month above ₹15,000. A year at the top band comes to ₹2,496.",
    },
    {
      question: "When is professional tax due in Tripura?",
      answer: "The employer files one return for the year, Form VII, by 30 April after the financial year ends, and must pay the full tax into the treasury before filing it. Unpaid tax carries interest at 2% a month.",
    },
    {
      question: "Do manpower agencies pay professional tax in Tripura?",
      answer: "Yes. The agency pays ₹2,500 a year for itself as a manpower or security service provider, and it deducts the monthly tax from the wages of each worker earning above ₹7,500.",
    },
  ],
  sourceIds: ["tr-pt-2018", "tr-pt-2018-corrigendum", "tr-pt-act", "tr-pt-rules", "tr-pt-rules-2021", "tr-pt-faq", "tr-pt-portal", "constitution-276"],
  sources: [
    {
      id: "tr-pt-2018",
      title: "Notification revising the rates of professions tax (entry 1: up to ₹7,500 nil, then ₹150 and ₹208 a month; entry 4: manpower and private security service providers ₹2,500 a year), Tripura Gazette Extraordinary No. 443",
      number: "F.II-1(7)-TAX/99(P-I)",
      date: "2018-07-25",
      authority: "Finance Department (Taxes and Excise), Government of Tripura",
      url: "https://taxes.tripura.gov.in/sites/default/files/2024-04/PTAX_NOTF_2_up.pdf",
    },
    {
      id: "tr-pt-2018-corrigendum",
      title: "Corrigendum to the notification of 25 July 2018 (band (ii) to read ₹7,501 to ₹15,000), Tripura Gazette Extraordinary No. 1031",
      number: "F.II-1(7)-TAX/99(P-I)",
      date: "2018-10-30",
      authority: "Finance Department (Taxes and Excise), Government of Tripura",
      url: "https://taxes.tripura.gov.in/sites/default/files/2024-04/PTAX_NOTF_3_up.pdf",
    },
    {
      id: "tr-pt-act",
      title: "Tripura Professions, Trades, Callings and Employments Taxation Act, 1997 (section 4: the employer deducts and pays; section 5: registration; section 9: interest; section 10: penalty; section 27: exemption)",
      number: "Tripura Act No. 3 of 1997",
      date: "1997-08-08",
      authority: "Law Department, Government of Tripura",
      url: "https://taxes.tripura.gov.in/sites/default/files/2024-04/The%20Tripura%20Professions%20Act.pdf",
    },
    {
      id: "tr-pt-rules",
      title: "Tripura Professions, Trades, Callings and Employments Taxation Rules, 1998, as amended to 11 January 2021 (rule 3: registration in Form I) (High Court of Tripura copy)",
      number: "F.II-4(7)-TAX/97",
      date: "1998-05-13",
      authority: "Government of Tripura",
      url: "https://www.thc.nic.in/Tripura%20State%20Lagislation%20Rules/Professions,%20Trades,%20Callings%20and%20Employments%20Taxation%20Rules,%20Tripura,%201998.pdf",
    },
    {
      id: "tr-pt-rules-2021",
      title: "Tripura Professions, Trades, Callings and Employments Taxation (Amendment) Rules, 2021 (rule 12: annual return in Form VII by 30 April, the tax paid before filing), Tripura Gazette Extraordinary No. 88",
      number: "F.11-1(7)-TAX/2020",
      date: "2021-01-11",
      authority: "Finance Department (Taxes and Excise), Government of Tripura",
      url: "https://taxes.tripura.gov.in/sites/default/files/2024-04/2_1.pdf",
    },
    {
      id: "tr-pt-faq",
      title: "FAQs on Professions Tax (payment by 30 September for enrolled persons; interest at 2% a month; penalty up to 200%; offences)",
      number: "Commissionerate of Taxes and Excise",
      date: "2019-03-08",
      authority: "Commissionerate of Taxes and Excise, Government of Tripura",
      url: "https://ptax.tripura.gov.in/Files/FAQ_PTax_08032019.pdf",
    },
    {
      id: "tr-pt-portal",
      title: "Profession Tax portal, Tax Details: the salary bands and the ₹2,500 a year for manpower and private security providers, as listed on 1 December 2026",
      number: "ptax.tripura.gov.in",
      date: "2026-12-01",
      authority: "Commissionerate of Taxes and Excise, Government of Tripura",
      url: "https://ptax.tripura.gov.in/TaxDetails.aspx",
    },
  ],
  hub: { amount: "₹150 or ₹208 a month", who: "Gross income above ₹7,500 in the month" },
  checked: "2026-12-01",
};
