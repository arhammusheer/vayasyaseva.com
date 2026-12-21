import type { SeStateDetail } from "../types";

/**
 * Delhi, read on 10 Dec 2026 against the Delhi Shops and Establishments Act,
 * 1954 (Labour Department's annotated copy, checked against the PRS copy:
 * s.2(7) employee "directly or otherwise", s.5 registration within 90 days,
 * s.6 changes within 30 days, s.7 closure within 15 days, s.8 nine hours and
 * 48 a week, overtime up to 54 hours a week and 150 a year, s.10 rest after
 * five hours, s.11 spread-over, s.14 women and young persons, ss.15 to 18
 * opening hours, close day and weekly rest, s.22 leave, ss.33 and 34
 * records and appointment letters), the Rules of 1954 (rule 14 and Forms G,
 * H, I and K), the Amendment Rules of 9 Dec 2025 (rule 5, renewal, omitted),
 * the exemption of 24 Nov 2025 (Schedule I entries 301 and 302), the Delhi
 * Jan Vishwas (Amendment of Provisions) Act, 2026 (ss.40, 41, 42, 45, in
 * force from 16 Apr 2026) and the Labour Department's FAQ on online
 * registration (no fee, no documents, certificate issued online).
 *
 * Left out: the fee schedule in the Rules (₹5 to ₹100), because the
 * department states that online registration is free; the Delhi Shops and
 * Establishments (Amendment) Act, 2026 (Delhi Act 3 of 2026: 20 or more
 * employees, ten hours a day), because it starts only on a date the
 * government notifies and no such notification had been published by
 * 10 Dec 2026; and the department's Act page line that registration has been
 * "kept in abeyance since 1989", which its own FAQ, online services list and
 * the 2025 Amendment Rules do not follow. Both are in the report.
 */
export const seState: SeStateDetail = {
  slug: "delhi",
  name: "Delhi",
  act: "Delhi Shops and Establishments Act, 1954",
  registration: {
    tiers: [
      {
        from: 0,
        action: "register",
        fee: "Nil online",
        feeAmount: 0,
        note: "The Act covers a shop or office of any size, including one with no employees.",
      },
    ],
    counts: "employees, including those employed through a contractor",
    within: "Within 90 days of starting work",
    validity: "One-time; the renewal rule was deleted in December 2025",
    portal: { name: "Labour Department, Delhi (labourcis.nic.in)", url: "https://labourcis.nic.in/" },
  },
  day: {
    dailyHours: 9,
    weeklyHours: 48,
    restAfterHours: 5,
    restMinutes: 30,
    spreadOverHours: 12,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "54 hours in a week and 150 hours in a year",
    weeklyHoliday: "24 consecutive hours a week, with wages",
  },
  title: "Shop Registration in Delhi 2026: Fee, Hours, Leave",
  description:
    "Delhi shop registration: free online within 90 days, no renewal. 9 hours a day, 48 a week, 15 days' privilege leave, and women at night with consent.",
  heading: "Shop and establishment registration in Delhi.",
  lede: "Every shop and commercial establishment in Delhi registers with the Labour Department within 90 days of starting work. Registration is online and free, and the certificate needs no renewal.",
  glance: [
    { label: "Register from", note: "employees", value: "Any size", key: true },
    { label: "Fee", note: "online", value: "Nil" },
    { label: "Renewal", value: "None" },
    { label: "Hours", note: "a day", value: "9" },
  ],
  updatedFrom: "the Delhi Shops and Establishments Act, its rules and the Labour Department's notifications",
  figure: {
    heading: "9 hours a day, 48 a week.",
    intro: "Half an hour's rest after five hours, and a spread-over of 12 hours in a shop or 10½ in an office.",
  },
  calculatorNote:
    "Apply on the Labour Department's portal, labourcis.nic.in; the certificate is issued online. A company can register through the MCA SPICe+ form when it is incorporated.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who registers", text: "The occupier of every shop and commercial establishment, including hotels, restaurants and theatres. The Act sets no minimum number of employees." },
        { label: "When", text: "Within 90 days of the date the establishment starts work, by a statement in Form A." },
        { label: "Fee", text: "None. The Labour Department registers establishments online free of charge, with no documents to upload." },
        { label: "Validity", text: "The certificate is one-time. The rule that required renewal every 21 years was deleted on 9 December 2025." },
        { label: "Changes", text: "Report any change in the registered details within 30 days of the change." },
        { label: "Closure", text: "Tell the Chief Inspector within 15 days of closing. The certificate is then cancelled." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "No adult works more than 9 hours a day or 48 hours a week." },
        { label: "Rest", text: "No more than five hours of continuous work before a rest interval of at least half an hour." },
        { label: "Spread-over", text: "Work and rest together within 12 hours a day in a shop and 10½ hours in a commercial establishment." },
        { label: "Overtime", text: "For stock-taking, accounts and similar work, up to 54 hours a week and 150 hours a year, with three days' notice to the Chief Inspector. Paid at twice the ordinary rate of wages." },
        { label: "Opening hours", text: "Since 24 November 2025, every shop and commercial establishment except liquor shops is exempt from the opening and closing hours and the close day, so it may open every day and at any hour." },
        { label: "Weekly rest", text: "Each employee still gets at least 24 consecutive hours of rest every week, with no deduction from wages." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Privilege leave", text: "15 days after 12 months of continuous work, or five days for every four months. Unused leave carries forward up to three years' worth, 45 days." },
        { label: "Sick or casual leave", text: "12 days a year, one for each month worked. It does not carry forward." },
        { label: "Watchmen and caretakers", text: "30 days' privilege leave a year where the Schedule exempts them from the hours rules." },
        { label: "Pay during leave", text: "The daily average of the last three months' wages, dearness allowance included and overtime left out." },
        { label: "National holidays", text: "Three national holidays a year, with wages." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "The Act", text: "No woman works between 9 p.m. and 7 a.m. from April to September, or between 8 p.m. and 8 a.m. from October to March." },
        { label: "Exemption", text: "Since 24 November 2025, every establishment except liquor shops may employ women in those hours on three conditions." },
        { label: "Conditions", text: "Her written consent; safe working conditions, such as CCTV, transport between work and home, a rest room, a separate washroom and lockers; and compliance with the POSH Act, 2013." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Certificate", text: "Display the registration certificate prominently at the establishment." },
        { label: "Registers", text: "A register of employment and wages in Form G, or Forms H and I, recording hours, rest, leave and overtime. Keep each year's registers until the end of the next year." },
        { label: "Notices", text: "A notice in Form K showing the close day, working hours and rest interval." },
        { label: "Appointment letter", text: "Give every employee a letter of appointment with the hours of work, the date of appointment, the wages and the designation." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Breaking the Act", text: "A civil penalty of ₹10,000 to ₹25,000 for each contravention, decided by the Chief Inspector of Shops. Appeal lies to the Labour Commissioner within 60 days." },
        { label: "Records", text: "₹250 to ₹500 for breaches of the records duty." },
        { label: "False entries", text: "₹500 to ₹5,000." },
        { label: "Rising amounts", text: "The minimum penalties rise by 10% every three years from 16 April 2026, under the Delhi Jan Vishwas Act, 2026." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop and establishment registration required in Delhi for a small shop with no employees?",
      answer: "Yes. The Act covers every shop and commercial establishment in Delhi, whatever its size. Registration is online and free, and the certificate is issued without documents.",
    },
    {
      question: "Do I need to renew my Delhi shop and establishment certificate?",
      answer: "No. The rule that required renewal every 21 years was deleted on 9 December 2025, so a certificate stays valid until the establishment closes. Report changes within 30 days and closure within 15 days.",
    },
    {
      question: "Do contract workers count as employees under the Delhi Shops and Establishments Act?",
      answer: "Yes. The Act counts anyone employed about the business of the establishment, \"whether directly or otherwise\", so workers supplied by a contractor are employees for its hours, leave and records rules.",
    },
  ],
  sourceIds: [
    "dl-hol-shops-act-1954",
    "dl-se-rules-1954",
    "dl-se-rules-2025",
    "dl-se-faq",
    "dl-hol-shops-exemption-2025",
    "dl-se-jan-vishwas-2026",
  ],
  sources: [
    {
      id: "dl-se-rules-1954",
      title: "Delhi Shops and Establishments Rules, 1954 (rule 14: registers in Forms G, H and I, notice in Form K, records kept to the end of the following year; rule 15: appointment letters)",
      number: "Rules of 1954, as amended (Labour Department's consolidated copy, posted 30 September 2022)",
      date: "2022-09-30",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://labour.delhi.gov.in/labour/delhi-shops-establishments-rules-1954-0",
    },
    {
      id: "dl-se-rules-2025",
      title: "Delhi Shops and Establishments (Amendment) Rules, 2025 (rule 5, renewal of the registration certificate, omitted)",
      number: "F.No. Lab.-L016/1/2025/4617-4623",
      date: "2025-12-09",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://egazette.gov.in/WriteReadData/2025/268431.pdf",
    },
    {
      id: "dl-se-faq",
      title: "Frequently asked questions on registration under the Delhi Shops and Establishments Act (online at labourcis.nic.in, no fee, no documents, certificate issued online)",
      number: "Labour Department FAQ (PDF dated 13 November 2020)",
      date: "2020-11-13",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://labour.delhi.gov.in/sites/default/files/generic_multiple_files/faq_shop_0.pdf",
    },
    {
      id: "dl-se-jan-vishwas-2026",
      title: "Delhi Jan Vishwas (Amendment of Provisions) Act, 2026 (Schedule entry 2: Delhi Shops and Establishments Act, sections 40, 41, 42 and 45, civil penalties and adjudication; section 3: penalties rise by 10% every three years)",
      number: "Delhi Act No. 06 of 2026",
      date: "2026-04-16",
      authority: "Law, Justice and Legislative Affairs Department, Government of NCT of Delhi",
      url: "https://egazette.gov.in/WriteReadData/2026/271875.pdf",
    },
  ],
  hub: { register: "Every shop and establishment", fee: "Nil online", validity: "No renewal" },
  checked: "2026-12-10",
};
