import type { SeStateDetail } from "../types";

/**
 * Uttar Pradesh, read on 10 Dec 2026 against the U.P. Dookan Aur Vanijya
 * Adhishthan Adhiniyam, 1962 (U.P. Act 26 of 1962; PRS copy with the English
 * text and the later amending Acts appended): s.2(4) and (6) commercial
 * establishment and employee, s.3 exemptions, s.4-B registration, s.4-C
 * validity, s.5 hours of business, s.6 hours and overtime, s.7 rest and
 * spread-over, ss.8 and 9 close days and holidays, ss.10 and 11 leave,
 * s.22 women at night, s.28-A, s.32 registers, s.33 improvement notice,
 * s.35 punishment. Amending Acts read: U.P. Act 18 of 2019 (s.4-C: the
 * certificate is valid while the business lasts) and U.P. Act 12 of 2026
 * (assent 1 Jan 2026, Gazette 2 Jan 2026, in force from 19 Nov 2025; it
 * repeals Ordinance 16 of 2025): the Act covers the whole state, shops and
 * commercial establishments with fewer than twenty employees are exempt,
 * outsourced workers are employees, registration on the departmental
 * web-portal within six months, nine hours a day with eleven including
 * overtime, 144 hours of overtime a quarter at twice the rate, women from
 * 7 p.m. to 6 a.m. on conditions, appointment letters, a fifteen-day
 * improvement notice, fines of ₹2,000 and ₹10,000. Rules read: the U.P.
 * Dookan Aur Vanijya Adhishthan Niyamavali, 1963 (rules 2-A, 3, 4, 5, 18;
 * the copy is hosted by the Uttarakhand Labour Department) and the Ninth
 * Amendment Rules, 2022 (No. 1106/XXXVI-03-2022-14(Sa.)/2019, 2 Aug 2022:
 * one-time fee by employees and category, late fee, renewal omitted),
 * checked against the Labour Department's fee page.
 *
 * Left out: the fee bands below twenty employees (₹2,250 to ₹4,500 and
 * ₹3,000 to ₹6,000), as the Act no longer applies there; the 1/15 fee for
 * shops on annual contracts; and the opening and closing times in rule 3,
 * which date from the 1963 Rules and were not checked against a current
 * order.
 */
export const seState: SeStateDetail = {
  slug: "uttar-pradesh",
  name: "Uttar Pradesh",
  act: "Uttar Pradesh Dookan Aur Vanijya Adhishthan Adhiniyam, 1962",
  registration: {
    tiers: [
      {
        from: 0,
        to: 19,
        action: "none",
        fee: "Nil",
        feeAmount: 0,
        note: "Since 19 November 2025 the Act does not apply to shops and commercial establishments with fewer than 20 employees.",
      },
      {
        from: 20,
        to: 25,
        action: "register",
        fee: "₹6,000 (shop) or ₹15,000 (commercial establishment)",
        note: "Hotels, cinemas, guest houses, NBFCs and company-owned shops pay a category fee of ₹15,000 to ₹75,000 instead.",
      },
      {
        from: 26,
        action: "register",
        fee: "₹7,500 (shop) or ₹30,000 (commercial establishment)",
        note: "Hotels, cinemas, guest houses, NBFCs and company-owned shops pay a category fee of ₹15,000 to ₹75,000 instead.",
      },
    ],
    counts: "employees, including contract, piece-rate and outsourced workers and apprentices; the fee goes by the most employed in the financial year",
    within: "Within six months of starting business",
    validity: "One-time fee; valid while the business lasts, with no renewal",
    portal: { name: "Nivesh Mitra single window", url: "https://niveshmitra.up.gov.in/" },
  },
  day: {
    dailyHours: 9,
    weeklyHours: 48,
    restAfterHours: 5,
    restMinutes: 30,
    spreadOverHours: 12,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "144 hours in a quarter",
    weeklyHoliday: "One whole day a week, with the shop closed one day a week",
  },
  title: "Shop Registration in Uttar Pradesh 2026: Fee, Hours",
  description:
    "UP shop registration: the Act applies from 20 employees, who register online within six months for a one-time fee of ₹6,000 to ₹30,000. No renewal; 9-hour day.",
  heading: "Shop and establishment registration in Uttar Pradesh.",
  lede: "A shop or commercial establishment in Uttar Pradesh with 20 or more employees registers online within six months of starting and pays a one-time fee. Below 20 employees the Act does not apply.",
  glance: [
    { label: "Register from", note: "employees", value: "20", key: true },
    { label: "Fee", note: "one-time", value: "₹6,000 to ₹30,000" },
    { label: "Renewal", value: "None" },
    { label: "Hours", note: "a day", value: "9" },
  ],
  updatedFrom: "Uttar Pradesh's Dookan Aur Vanijya Adhishthan Adhiniyam, its 2026 amendment, the 1963 Rules and the 2022 fee rules",
  figure: {
    heading: "9 hours a day, 48 a week.",
    intro: "Half an hour's rest after five hours, within a spread-over of 12 hours; with overtime, no more than 11 hours a day.",
  },
  calculatorNote:
    "Apply on the Labour Department's web-portal through the Nivesh Mitra single window. A complete application is registered automatically and the certificate is sent by e-mail.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "20 or more employees", text: "Apply on the departmental web-portal within six months of starting business, with the documents and fee the portal sets. A complete application is registered automatically and the certificate is e-mailed." },
        { label: "Fewer than 20", text: "Since 19 November 2025 the Act does not apply to a shop or commercial establishment with fewer than 20 employees." },
        { label: "Who counts", text: "Employees include contract and piece-rate workers, apprentices and, since 2025, people engaged through an outsourcing agency." },
        { label: "Regulated businesses", text: "A business that another department regulates also files an affidavit that it follows that department's rules." },
        { label: "Fee", text: "A one-time fee by the most employees in the financial year: ₹6,000 for a shop or ₹15,000 for a commercial establishment with up to 25 employees, and ₹7,500 or ₹30,000 above 25." },
        { label: "Category fees", text: "Theatres, cinemas, guest houses and marriage halls ₹15,000; hotels up to three stars and NBFCs ₹30,000; four and five-star hotels ₹75,000; shops of a registered company ₹15,000 up to 25 employees and ₹30,000 above." },
        { label: "Late fee", text: "1% of the fee for each month of delay." },
        { label: "Validity", text: "The certificate stays valid while the business lasts. Renewal was removed in 2022." },
        { label: "Changes and closure", text: "Report a change in Form N within 15 days, and a closure within 15 days." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "No more than nine hours a day and 48 hours a week; six hours for a young person." },
        { label: "Overtime", text: "Overtime is paid at twice the ordinary rate. With overtime, no more than 11 hours a day, except on days of stock-taking or accounts, and no more than 144 hours in a quarter." },
        { label: "Rest", text: "Half an hour's rest after no more than five hours of continuous work." },
        { label: "Spread-over", text: "Work and rest together within 12 hours a day." },
        { label: "Close day", text: "The shop closes one day a week and on the public holidays the Rules set, unless it is listed in Schedule II. Each employee gets one whole day off a week." },
        { label: "Opening hours", text: "A shop opens and closes within the hours the Rules prescribe for its class of business." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Earned leave", text: "At least 15 days for every 12 months of continuous service. Unused leave carries forward up to 45 days; refused leave above that is paid." },
        { label: "Sickness leave", text: "At least 15 days in a calendar year." },
        { label: "Casual leave", text: "At least 10 days in a calendar year." },
        { label: "Holidays", text: "Eight public holidays a year under rule 5 of the 1963 Rules, on which the shop closes and employees are given the day off." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "Hours", text: "An employer may let women work between 7 p.m. and 6 a.m. with their consent." },
        { label: "Conditions", text: "Shelter, a food canteen, a rest room, a night crèche, women's toilets, adequate safety and transport from the workplace to their homes." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Registers", text: "Up to 10 employees, one register in Form CC; above 10, registers of attendance and wages in Form G and leave in Form H." },
        { label: "Registration number", text: "Display the registration number on a plate at the shop." },
        { label: "Appointment letter", text: "Give every employee an appointment letter with their name, post, wages and other details." },
        { label: "Seating", text: "Provide seats for employees who work standing." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Fine", text: "Up to ₹2,000 for a first offence and up to ₹10,000 for each later offence." },
        { label: "Improvement notice", text: "Before prosecution the inspector gives 15 days' written notice to comply. A repeat of the same violation within five years gets no notice." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop registration required in UP for fewer than 20 employees?",
      answer: "No. Since the 2025 amendment, the Uttar Pradesh Act does not apply to shops and commercial establishments with fewer than 20 employees. From 20 employees, register within six months of starting.",
    },
    {
      question: "What is the shop registration fee in Uttar Pradesh?",
      answer: "A one-time fee: ₹6,000 for a shop or ₹15,000 for a commercial establishment with up to 25 employees, and ₹7,500 or ₹30,000 above 25. Hotels, cinemas, NBFCs and company-owned shops pay category fees.",
    },
    {
      question: "Do contract and outsourced workers count towards the 20 employees in UP?",
      answer: "Yes. The Act's definition of employee includes contract workers, piece-rate workers and apprentices, and since 2025 people engaged through an outsourcing agency.",
    },
  ],
  sourceIds: [
    "up-se-act-prs",
    "up-se-amendment-2019",
    "up-hol-shops-rules-1963",
    "up-se-rules-2022",
    "up-se-fees",
  ],
  sources: [
    {
      id: "up-se-act-prs",
      title: "U.P. Dookan Aur Vanijya Adhishthan Adhiniyam, 1962, with U.P. Act 12 of 2026 appended (sections 2, 3, 4-B, 5 to 11, 22, 28-A, 33 and 35; Act 12 of 2026 in force from 19 November 2025)",
      number: "U.P. Act No. 26 of 1962",
      date: "1962-12-26",
      authority: "PRS Legislative Research",
      url: "https://prsindia.org/files/bills_acts/acts_states/uttar-pradesh/1962/1962UP26.pdf",
    },
    {
      id: "up-se-amendment-2019",
      title: "Uttar Pradesh Dookan Aur Vanijya Adhishthan (Sanshodhan) Adhiniyam, 2019 (section 4-C: the registration certificate is valid while the shop or establishment exists)",
      number: "U.P. Act No. 18 of 2019",
      date: "2019-12-24",
      authority: "Labour Department, Government of Uttar Pradesh",
      url: "https://uplabour.gov.in/Lc/MediaGallery/GO/LCGO_24.pdf",
    },
    {
      id: "up-se-rules-2022",
      title: "Uttar Pradesh Dookan Aur Vanijya Adhishthan Navam Sanshodhan Niyamavali, 2022 (one-time registration fee by employees and category, late fee of 1% a month, renewal omitted)",
      number: "No. 1106/XXXVI-03-2022-14(Sa.)/2019",
      date: "2022-08-02",
      authority: "Labour Department, Government of Uttar Pradesh",
      url: "https://uplabour.gov.in/Lc/MediaGallery/GO/LCGO_3.pdf",
    },
    {
      id: "up-se-fees",
      title: "U.P. Dookan Aur Vanijya Adhishthan Adhiniyam, 1962: one-time fee for registration (Labour Department page)",
      number: "Web page",
      date: "2026-12-10",
      authority: "Labour Department, Government of Uttar Pradesh",
      url: "https://uplabour.gov.in/Lc/Pages/UPDAct1962.aspx",
    },
  ],
  hub: { register: "20 or more employees", fee: "₹6,000 to ₹30,000 one-time", validity: "No renewal" },
  checked: "2026-12-10",
};
