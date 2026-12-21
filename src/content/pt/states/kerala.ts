import type { PtStateDetail } from "../types";

/**
 * Kerala, read on 1 Dec 2026 against G.O.(Rt) No. 1149/2024/LSGD (the
 * half-yearly rates for panchayats and municipalities from 1 Oct 2024), the
 * Kerala Panchayat Raj Act, 1994 (ss.204, 205 to 205K) and the Kerala
 * Panchayat Raj (Profession Tax) Rules, 1996 (rules 20 to 24), as printed
 * in the Local Self Government Department's law manual.
 *
 * Left out, not confirmed: interest on late payment, the municipal
 * procedure under the Kerala Municipality (Profession Tax) Rules, 2005,
 * exemptions beyond the nil slab, and the professiontax.lsgkerala.gov.in
 * portal (not readable on the day).
 */
export const ptState: PtStateDetail = {
  slug: "kerala",
  name: "Kerala",
  frame: "half-yearly",
  slabs: [
    { from: 0, to: 11999, tax: 0 },
    { from: 12000, to: 17999, tax: 320 },
    { from: 18000, to: 29999, tax: 450 },
    { from: 30000, to: 44999, tax: 600 },
    { from: 45000, to: 99999, tax: 750 },
    { from: 100000, to: 124999, tax: 1000 },
    { from: 125000, tax: 1250 },
  ],
  localBodyNote:
    "The panchayat or municipality where the person works levies and collects the tax. These are the half-yearly rates the State Government fixed for both from 1 October 2024.",
  title: "Professional Tax in Kerala 2026: Slabs, Due Dates",
  description:
    "Kerala professional tax for employers: ₹320 to ₹1,250 a half-year from 1 October 2024, on half-yearly income of ₹12,000 or more, collected by the local body.",
  heading: "Professional Tax in Kerala.",
  lede: "Panchayats and municipalities levy it every half-year: nothing below ₹12,000 of income for the half-year, then ₹320 up to ₹1,250. The employer recovers it from salaries and pays the local body.",
  glance: [
    { label: "From income of", note: "a half-year, or ₹2,000 a month", value: "₹12,000" },
    { label: "Top slab", note: "₹1,25,000 or more a half-year", value: "₹1,250", key: true },
    { label: "Most in a year", note: "two half-years at ₹1,250", value: "₹2,500" },
    { label: "Paid by", note: "in a panchayat", value: "Aug, Feb" },
  ],
  updatedFrom: "the Local Self Government Department's 2024 order and the Panchayat Raj Act",
  figure: {
    heading: "Professional tax slab in Kerala.",
    intro: "Seven slabs on income for the half-year, as revised from 1 October 2024 on the Sixth State Finance Commission's recommendation.",
  },
  calculatorNote: "In a panchayat, the employer recovers it from salary and pays it before the end of August and of February.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "In a panchayat, anyone who holds an appointment in its area for 60 days or more in the half-year, on the slab for their income in that half-year." },
        { label: "What counts", text: "House rent, city compensatory, conveyance and travelling allowances are left out of the income." },
        { label: "Changing workplace", text: "Tax already paid to another local body in Kerala for the same half-year counts. Only the difference, if any, is due to the new one." },
        { label: "The business itself", text: "A company that transacts business in the area for 60 days or more in the half-year also pays for itself." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Tell the panchayat", text: "Each April the Secretary asks every employer for the names and addresses of its offices and enters them in a register. The Secretary can also ask for a list of employees, contractors and suppliers with their pay or income." },
        { label: "Deduct and pay", text: "Once the demand notice is served, deduct the tax from that month's salary and pay it within 10 days, with a statement of names and amounts." },
        { label: "Each half-year", text: "Assess every employee and pay before the end of August and of February, with a list of each employee's half-yearly income and tax, and a certificate that everyone liable is included." },
        { label: "In a municipality", text: "Municipalities and corporations levy it under the Kerala Municipality Act, 1994, at the same rates. The steps above are the Panchayat Raj Act's." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Arrears", text: "Tax that falls into arrears because the employer did not recover or pay it is recovered from the employer, as if the employer owed it." },
        { label: "Penalty", text: "Not answering the Secretary's requisition, or giving false information, is an offence with a ₹100 fine. The Secretary takes penal action against an employer that does not pay on time." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Kerala?",
      answer: "Seven slabs on income for the half-year: nothing up to ₹11,999, then ₹320, ₹450, ₹600, ₹750, ₹1,000, and ₹1,250 from ₹1,25,000. These rates apply in panchayats and municipalities from 1 October 2024.",
    },
    {
      question: "When did Kerala's professional tax rates change?",
      answer: "From 1 October 2024, by a Local Self Government Department order of 27 June 2024. The three lowest taxed slabs rose from ₹120, ₹180 and ₹300 to ₹320, ₹450 and ₹600; the three slabs from ₹45,000 to ₹99,999 became one at ₹750; ₹1,000 and ₹1,250 stayed.",
    },
    {
      question: "Who deducts professional tax for contract workers in Kerala?",
      answer: "The person who draws and pays their wages, which for a contractor's workers is the contractor. The panchayat can also ask the principal employer for a list of its contractors and suppliers with their income.",
    },
  ],
  sourceIds: ["kl-pt-2024", "kl-pt-kpr-204", "kl-pt-kpr-205", "kl-pt-kpr-205f", "kl-pt-kpr-205k", "kl-pt-rules-1996"],
  sources: [
    {
      id: "kl-pt-2024",
      title: "Order revising profession tax in grama panchayats and municipalities on the Sixth State Finance Commission's recommendation: ₹320 to ₹1,250 a half-year, from 1 October 2024 (Malayalam, with the rate table)",
      number: "G.O.(Rt) No. 1149/2024/LSGD",
      date: "2024-06-27",
      authority: "Local Self Government Department, Kerala",
      url: "https://go.lsgkerala.gov.in/files/go20240627_37169.pdf",
    },
    {
      id: "kl-pt-kpr-204",
      title: "Kerala Panchayat Raj Act, 1994, section 204: profession tax every half-year on anyone employed in the area for 60 days or more; house rent and travel allowances left out of income; tax paid to another local body credited (law manual)",
      number: "Kerala Act 13 of 1994, section 204",
      date: "1994-04-23",
      authority: "Local Self Government Department, Kerala",
      url: "https://panchayatwiki.lsgkerala.gov.in/Panchayat:Repo18/Law_Manual_Page0258",
    },
    {
      id: "kl-pt-kpr-205",
      title: "Kerala Panchayat Raj Act, 1994, sections 205 to 205C: the employer recovers the tax from salaries and pays the panchayat, arrears are recovered from the employer, and lists of employees and contractors on requisition (law manual)",
      number: "Kerala Act 13 of 1994, sections 205 to 205C",
      date: "1994-04-23",
      authority: "Local Self Government Department, Kerala",
      url: "https://panchayatwiki.lsgkerala.gov.in/Panchayat:Repo18/Law_Manual_Page0264",
    },
    {
      id: "kl-pt-kpr-205f",
      title: "Kerala Panchayat Raj Act, 1994, sections 205D to 205I: the April register of offices, and payment with the list of employees before the end of August and February (law manual)",
      number: "Kerala Act 13 of 1994, sections 205D to 205I",
      date: "1994-04-23",
      authority: "Local Self Government Department, Kerala",
      url: "https://panchayatwiki.lsgkerala.gov.in/Panchayat:Repo18/Law_Manual_Page0265",
    },
    {
      id: "kl-pt-kpr-205k",
      title: "Kerala Panchayat Raj Act, 1994, sections 205J and 205K: penal action against an employer that does not pay in time; the employer is whoever draws and disburses the wages (law manual)",
      number: "Kerala Act 13 of 1994, sections 205J and 205K",
      date: "1994-04-23",
      authority: "Local Self Government Department, Kerala",
      url: "https://panchayatwiki.lsgkerala.gov.in/Panchayat:Repo18/Law_Manual_Page0266",
    },
    {
      id: "kl-pt-rules-1996",
      title: "Kerala Panchayat Raj (Profession Tax) Rules, 1996, rules 20 to 24: deduction from that month's salary, payment within 10 days, and the ₹100 fine (law manual)",
      number: "S.R.O. No. 15/96, rules 20 to 24",
      date: "1996-04-01",
      authority: "Local Self Government Department, Kerala",
      url: "https://panchayatwiki.lsgkerala.gov.in/Panchayat:Repo18/Law_Manual_Page0528",
    },
  ],
  hub: { amount: "₹320 to ₹1,250 a half-year", who: "Half-yearly income of ₹12,000 or more" },
  checked: "2026-12-01",
};
