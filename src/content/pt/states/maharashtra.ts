import type { PtStateDetail } from "../types";

/**
 * Maharashtra, read on 1 Dec 2026 against the Act of 1975 (State Tax
 * Department consolidation to Mah. 19 of 2023: ss.4, 5, 6, 10, 27A and
 * Schedule I entry 1), Mah. 19 of 2023 (women's threshold ₹25,000 from
 * 1 Apr 2023; s.27A(c)), Mah. 32 of 2024 (s.27A(h), from 1 Sep 2024), the
 * Rules of 1975 (rules 11, 11A, 11C-1) and the Amendment Rules of
 * 28 Feb 2026 (rule 11(3): 15 March for the annual return; "15th day" for
 * the monthly return, with the illustration's April salary in the return due
 * by 15 May).
 */
export const ptState: PtStateDetail = {
  slug: "maharashtra",
  name: "Maharashtra",
  frame: "monthly",
  slabs: [
    { from: 0, to: 7_500, tax: 0, gender: "men" },
    { from: 7_501, to: 10_000, tax: 175, gender: "men" },
    { from: 10_001, tax: 200, gender: "men" },
    { from: 0, to: 25_000, tax: 0, gender: "women" },
    { from: 25_001, tax: 200, gender: "women" },
  ],
  february: { month: "February", tax: 300, whenTax: 200 },
  title: "Professional Tax in Maharashtra 2026: Slabs, Due Date",
  description:
    "Maharashtra professional tax: ₹175 or ₹200 a month for men above ₹7,500, ₹200 for women above ₹25,000, ₹300 in February. Returns, due dates and penalties.",
  heading: "Professional Tax in Maharashtra.",
  lede: "Men earning more than ₹10,000 a month and women earning more than ₹25,000 pay ₹200 a month and ₹300 in February, ₹2,500 a year. Men earning ₹7,501 to ₹10,000 pay ₹175; the employer deducts it from salary.",
  glance: [
    { label: "Each month", note: "top slab", value: "₹200", key: true },
    { label: "February", value: "₹300" },
    { label: "Men pay above", note: "a month", value: "₹7,500" },
    { label: "Women pay above", note: "a month", value: "₹25,000" },
  ],
  updatedFrom: "Maharashtra's Act, its rules and the State Tax Department",
  figure: {
    heading: "Professional tax slab in Maharashtra.",
    intro: "Separate slabs for men and women, on the month's salary or wages.",
  },
  calculatorNote: "The employer deducts it from salary and pays it by challan before filing its monthly or annual return.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Men whose salary or wage for the month is more than ₹7,500, and women whose salary is more than ₹25,000. The women's threshold rose from ₹10,000 on 1 April 2023." },
        { label: "Left out", text: "Members of the Army, Navy and Air Force serving in the State, and armed members of the CRPF, BSF, CISF, NSG, ITBP, Assam Rifles and SSB serving in the State. Also people aged 65 or more, badli workers in the textile industry, and people with a benchmark disability, or parents of a child with one, who hold a disability certificate." },
        { label: "The business itself", text: "A company, an LLP or a GST-registered person also enrols for its own tax of ₹2,500 a year, paid by 31 March." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply for a registration certificate (PTRC) in Form I within 30 days of becoming liable. Registering late carries a penalty of ₹5 for each day of delay." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it. The employer owes it whether or not it was deducted. Pay by MTR-6 challan before uploading the return; a return without full payment does not count as filed." },
        { label: "Monthly return", text: "For an employer whose tax for the previous year was ₹1,00,000 or more, by the 15th. The rule's own example puts April's salary, paid in April or May, in the return due by 15 May." },
        { label: "Annual return", text: "Below ₹1,00,000, one return by 15 March, covering March of the previous year to February. A newly registered employer files monthly returns until the end of its first year." },
        { label: "Where", text: "On the Maharashtra GST Department's portal, mahagst.gov.in." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "1.25% of the unpaid tax for a delay of up to one month, 1.5% a month for the second and third months, and 2% a month after three months." },
        { label: "Late return", text: "A late fee of ₹200 if the return is filed within 30 days of the due date, ₹1,000 after that, paid before filing." },
        { label: "Penalty", text: "10% of the tax due, where it is not paid on time without reasonable cause." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in Maharashtra?",
      answer: "For men: nil up to ₹7,500 a month, ₹175 from ₹7,501 to ₹10,000, and ₹200 above ₹10,000 with ₹300 in February. For women: nil up to ₹25,000, then ₹200 a month and ₹300 in February.",
    },
    {
      question: "When is the professional tax return due in Maharashtra?",
      answer: "It depends on the previous year's tax. At ₹1,00,000 or more, the employer files monthly, by the 15th; below that, one annual return by 15 March. The tax is paid before the return is filed. The 15th dates apply from the rules amended on 28 February 2026.",
    },
    {
      question: "Is professional tax deducted from contract workers in Maharashtra?",
      answer: "Yes, on the same slabs. The contractor is their employer, so it holds the registration certificate, deducts the tax from their wages and files the returns.",
    },
  ],
  sourceIds: ["mh-pt-act-1975", "mh-pt-act-2023", "mh-pt-act-2024", "mh-pt-rules-1975", "mh-pt-rules-2026", "constitution-276"],
  sources: [
    {
      id: "mh-pt-act-1975",
      title: "Maharashtra State Tax on Professions, Trades, Callings and Employments Act, 1975, as amended up to Mah. 19 of 2023 (section 4: the employer deducts; section 5: registration; section 6: returns and late fee; section 10: penalty; section 27A: exemptions; Schedule I entry 1: salary slabs)",
      number: "Mah. XVI of 1975",
      date: "2023-04-01",
      authority: "Maharashtra GST Department",
      url: "https://www.mahagst.gov.in/public/uploads/mvatservices/1760346808Maharashtra%20Profession%20Tax%20Act%201975.pdf",
    },
    {
      id: "mh-pt-act-2023",
      title: "Maharashtra State Tax on Professions, Trades, Callings and Employments (Amendment) Act, 2023: Schedule I entry 1 replaced (women nil up to ₹25,000), from 1 April 2023 (English translation)",
      number: "Mah. Act No. XIX of 2023",
      date: "2023-04-06",
      authority: "Law and Judiciary Department, Government of Maharashtra",
      url: "https://www.mahagst.gov.in/public/uploads/mvatservices/1760521417PT%20Amendment%20Act,%202023_English.pdf",
    },
    {
      id: "mh-pt-act-2024",
      title: "Maharashtra Tax Laws (Amendment) Act, 2024 (section 5: section 27A(h), armed members of the central armed police forces exempt) (PRS copy)",
      number: "Mah. Act No. XXXII of 2024",
      date: "2024-07-31",
      authority: "Law and Judiciary Department, Government of Maharashtra",
      url: "https://prsindia.org/files/bills_acts/acts_states/maharashtra/2024/Act32of2024MH.pdf",
    },
    {
      id: "mh-pt-rules-1975",
      title: "Maharashtra State Tax on Professions, Trades, Callings and Employments Rules, 1975, as amended up to 15 March 2024 (rule 11: returns and payment; rule 11A: first year; rule 11C-1: interest)",
      number: "Maharashtra Profession Tax Rules, 1975",
      date: "2024-03-15",
      authority: "Maharashtra GST Department",
      url: "https://www.mahagst.gov.in/public/uploads/mvatservices/1760342379Maharashtra%20Profession%20Tax%20Rules,%201975%20_OCR.pdf",
    },
    {
      id: "mh-pt-rules-2026",
      title: "Maharashtra State Tax on Professions, Trades, Callings and Employments (Amendment) Rules, 2026: rule 11(3), annual return by 15 March, monthly return by the 15th",
      number: "No. व्यकर-2026/C.R.4/Taxation-3",
      date: "2026-02-28",
      authority: "Finance Department, Government of Maharashtra",
      url: "https://www.mahagst.gov.in/public/uploads/mvatservices/1772710759_PT%20Notification%2028.2.2026.pdf",
    },
  ],
  hub: { amount: "₹175 or ₹200 a month, ₹300 in February", who: "Salary above ₹7,500 (men), ₹25,000 (women)" },
  checked: "2026-12-01",
};
