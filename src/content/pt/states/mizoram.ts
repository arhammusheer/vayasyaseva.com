import type { PtStateDetail } from "../types";

/**
 * Mizoram, read on 1 Dec 2026 against the Mizoram Professions, Trades,
 * Callings and Employments Taxation Act, 1995 (Taxation Department copy:
 * ss.1(2), 3, 5, 11, 18, 19, 21), the First Amendment Act, 1997 (s.5
 * proviso: armed forces and co-operative societies), the Second Amendment
 * Act, 2002 (s.4 proviso: Schedule changed by notification) and the
 * Taxation Department's notification of 11 Jul 2024, which re-issued the
 * salary bands of 24 May 2013 unchanged.
 *
 * Left out, not confirmed: the start date the 2024 notification intends
 * ("assessment year 2023-2024 with reference to ... 2024-2025"; salary rates
 * are the same either way), any employer registration (none in the Act or
 * the Rules), the Rules' single-instalment return by 30 June (at odds with
 * the Schedule's monthly rates), and the rates in the Autonomous District
 * Council areas.
 */
export const ptState: PtStateDetail = {
  slug: "mizoram",
  name: "Mizoram",
  frame: "monthly",
  slabs: [
    { from: 0, to: 5000, tax: 0 },
    { from: 5001, to: 8000, tax: 75 },
    { from: 8001, to: 10000, tax: 120 },
    { from: 10001, to: 12000, tax: 150 },
    { from: 12001, to: 15000, tax: 180 },
    { from: 15001, to: 20000, tax: 195 },
    { from: 20001, tax: 208 },
  ],
  title: "Professional Tax in Mizoram 2026: Slabs, Due Date",
  description:
    "Mizoram professional tax for employers: seven bands from nil up to ₹5,000 a month to ₹208 above ₹20,000. The employer pays it within 30 days of deducting it.",
  heading: "Professional Tax in Mizoram.",
  lede: "A worker earning above ₹20,000 a month pays ₹208; below that, six bands step down to nil at ₹5,000 or less. The employer deducts it and pays it into the treasury within 30 days.",
  glance: [
    { label: "From a salary of", note: "a month", value: "₹5,001" },
    { label: "₹15,001 to ₹20,000", note: "a month", value: "₹195" },
    { label: "Above ₹20,000", note: "a month", value: "₹208", key: true },
    { label: "Pay in", note: "of deducting it", value: "30 days" },
  ],
  updatedFrom: "Mizoram's Act and the Taxation Department",
  figure: {
    heading: "Seven bands on the month's gross income.",
    intro: "As the Taxation Department notified them on 11 July 2024, unchanged for salaries since 2013. Each band also has a yearly lump sum, ₹2,500 at the top.",
  },
  calculatorNote: "The employer deducts it from pay and pays it into a Government treasury within 30 days of the deduction.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose total gross income for the month is above ₹5,000." },
        { label: "Lump sum", text: "Instead of the monthly rate, the Schedule lets the worker pay a yearly lump sum: ₹900, ₹1,440, ₹1,800, ₹2,160, ₹2,340 or ₹2,500, by band." },
        { label: "Left out", text: "Members of the armed forces, and registered co-operative societies." },
        { label: "Where", text: "The Act does not extend to the areas of the Lai, Mara and Chakma Autonomous District Councils." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Deduct", text: "The principal officer of a Government office, local authority, company, firm or other association deducts the tax from the pay of each person it employs." },
        { label: "Pay", text: "Pay it into a Government treasury within 30 days of deducting it, and send the treasury receipt with the return to the assessing authority." },
        { label: "The business itself", text: "Companies, partnership firms and banking companies pay ₹2,500 a year for themselves. A person under several entries pays at most ₹2,500 a year in all." },
        { label: "Where", text: "The Taxation Department's site, zotax.nic.in, carries the Act, the Rules and the current Schedule." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Default", text: "Tax not paid by the due date puts the person in default. After a hearing, the assessing authority can add a penalty of up to the amount due, and recover it all as arrears of land revenue." },
        { label: "Not deducted", text: "An employer that fails to deduct, or deducts and does not pay, is in default for that tax. A penalty needs a finding that the failure was wilful." },
        { label: "Offences", text: "Not filing a return, filing a false one or evading the tax can bring up to six months' imprisonment, a fine of up to ₹500, or both." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Contractors", text: "Contractors and suppliers pay 2% of the total contracted amount, up to ₹2,500 a year, as their own tax. That is apart from the tax on their workers' pay." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Mizoram?",
      answer: "Seven bands on monthly gross income: nil up to ₹5,000, then ₹75, ₹120, ₹150, ₹180 and ₹195, and ₹208 a month above ₹20,000. Each band can instead be paid as a yearly lump sum, ₹2,500 at the top.",
    },
    {
      question: "When is professional tax paid in Mizoram?",
      answer: "The employer pays the deducted tax into a Government treasury within 30 days of each deduction, and files the treasury receipt with its return.",
    },
    {
      question: "Do contractors pay professional tax in Mizoram?",
      answer: "Yes. A contractor or supplier pays 2% of its total contracted amount, up to ₹2,500 a year, for itself. Its workers pay by their own salary band.",
    },
  ],
  sourceIds: ["mz-pt-2024", "mz-pt-2013", "mz-pt-act", "mz-pt-1997", "mz-pt-2002", "constitution-276"],
  sources: [
    {
      id: "mz-pt-2024",
      title: "Notification modifying the Schedule (entry 1: seven bands on total gross monthly income, nil up to ₹5,000 to ₹208 a month above ₹20,000, or a yearly lump sum; entry 5: contractors 2% up to ₹2,500)",
      number: "J.17011/1/2017-TAX",
      date: "2024-07-11",
      authority: "Taxation Department, Government of Mizoram",
      url: "https://zotax.nic.in/files/tax_schedules/Final%20Profession%20Tax%20Slab%202024.pdf",
    },
    {
      id: "mz-pt-2013",
      title: "Notification revising the Schedule with effect from assessment year 2013-14 (the salary bands re-issued in 2024)",
      number: "J.17011/1/96-TAX",
      date: "2013-05-24",
      authority: "Taxation Department, Government of Mizoram",
      url: "https://zotax.nic.in/files/tax_schedules/PT%20Schedule%20w.e.f.%202013-14.pdf",
    },
    {
      id: "mz-pt-act",
      title: "Mizoram Professions, Trades, Callings and Employments Taxation Act, 1995 (section 1(2): extent; section 11: deduction at source; section 18(3): payment within 30 days; section 19: default and penalty; section 21: offences) (Taxation Department copy)",
      number: "Mizoram Act No. 7 of 1995",
      date: "1995-11-06",
      authority: "Taxation Department, Government of Mizoram",
      url: "https://zotax.nic.in/files/act/TheMizoramProfessionsTradesCallingsandEmploymentsTaxationAct1995.pdf",
    },
    {
      id: "mz-pt-1997",
      title: "Mizoram Professions, Trades, Callings and Employments Taxation (First Amendment) Act, 1997 (section 5 proviso: armed forces and co-operative societies left out), Mizoram Gazette Extraordinary Ex-61/97",
      number: "Mizoram Act No. 3 of 1997",
      date: "1997-03-31",
      authority: "Law and Judicial Department, Government of Mizoram",
      url: "https://mizoramassembly.in/storage/Assembly/Gazette/EO/GZEO26_ISS061.pdf",
    },
    {
      id: "mz-pt-2002",
      title: "Mizoram Professions, Trades, Callings and Employments Taxation (Second Amendment) Act, 2002 (section 4 proviso: the Schedule changed by notification; ₹2,500 a year in all across entries), Mizoram Gazette Extraordinary Ex-203/2002",
      number: "Mizoram Act No. 9 of 2002",
      date: "2002-06-27",
      authority: "Law and Judicial Department, Government of Mizoram",
      url: "https://mizoramassembly.in/storage/Assembly/Gazette/EO/GZEO31_ISS203.pdf",
    },
  ],
  hub: { amount: "₹75 to ₹208 a month", who: "Gross income above ₹5,000 in the month" },
  checked: "2026-12-01",
};
