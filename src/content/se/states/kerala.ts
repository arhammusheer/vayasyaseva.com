import type { SeStateDetail } from "../types";

/**
 * Kerala, read on 10 Dec 2026 against the Kerala Shops and Commercial
 * Establishments Act, 1960 (Kerala Act 34 of 1960) in the Labour
 * Commissionerate's consolidated copy (s.2 definitions, the year from
 * 1 January; s.3 exemptions; s.5A registration within sixty days, valid
 * for the year it is granted; s.5C display, changes within seven days,
 * closure within ten; s.6 hours and overtime; s.7 overtime pay; s.8 rest;
 * s.9 spread-over; s.13 leave; s.18 notice). The Kerala Shops and
 * Commercial Establishments (Amendment) Bill, 2018 as passed by the
 * Assembly (Niyamasabha copy; deemed in force from 4 Oct 2018, replacing
 * Ordinance 50 of 2018): s.11 substituted (weekly holiday, no closing
 * day); s.20 women and persons under 17 barred 9 p.m. to 6 a.m., with the
 * proviso for women at night; s.21B seating; s.29 fines raised; s.30
 * electronic registers. Ordinance 75 of 2020 (Labour Commissionerate copy)
 * and Act 20 of 2021, as the 2023 Rules (G.O.(P) No. 104/2023) record
 * (Bill 65 of 2021 read in the PRS copy): applications through the
 * Labour Commissionerate Automation System, renewal automatic on applying
 * with the fee 30 days before expiry. The consolidated copy was last
 * revised in 2012; the 2018 changes are applied to it here. Fees from the Kerala Shops and Commercial Establishments
 * (Amendment) Rules, 2025 (G.O.(P) No. 12/2026/LBR, SRO 161/2026, Gazette
 * of 5 Feb 2026), rule 2G(1). Holidays from the Kerala Industrial
 * Establishments (National and Festival Holidays) Act, 1958.
 *
 * Left out: the fine for breaking the registration sections (s.29(1)); the
 * consolidated copy shows ₹250 plus ₹10 a day, but the 2018 Act's wording
 * shows the section was amended between that copy and 2018, and no copy of
 * that amendment was found. The 2022 Rules (G.O.(P) No. 78/2022) that drop
 * the paper registration forms, and orders exempting single employers
 * (Vizhinjam port, Instakart), are not on the page. The Act number of the
 * 2018 amendment (34 of 2018) is from secondaries only and is not used.
 */
export const seState: SeStateDetail = {
  slug: "kerala",
  name: "Kerala",
  act: "Kerala Shops and Commercial Establishments Act, 1960",
  registration: {
    tiers: [
      { from: 0, to: 0, action: "register", fee: "₹70 a year", feeAmount: 70 },
      { from: 1, to: 5, action: "register", fee: "₹135 a year", feeAmount: 135 },
      { from: 6, to: 10, action: "register", fee: "₹265 a year", feeAmount: 265 },
      { from: 11, to: 20, action: "register", fee: "₹525 a year", feeAmount: 525 },
      { from: 21, to: 30, action: "register", fee: "₹790 a year", feeAmount: 790 },
      { from: 31, to: 50, action: "register", fee: "₹1,315 a year", feeAmount: 1315 },
      { from: 51, to: 100, action: "register", fee: "₹2,625 a year", feeAmount: 2625 },
      { from: 101, action: "register", fee: "₹5,250 a year", feeAmount: 5250 },
    ],
    counts: "employees, apprentices included, proposed to be employed on any day of the year",
    within: "Within 60 days of starting work",
    validity: "The calendar year; renewed automatically on applying with the fee at least 30 days before it ends",
    portal: { name: "Labour Commissionerate Automation System (LCAS)", url: "https://lcas.lc.kerala.gov.in/office/onlinehome.php" },
  },
  day: {
    dailyHours: 8,
    weeklyHours: 48,
    restAfterHours: 4,
    restMinutes: 60,
    spreadOverHours: 10.5,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "50 hours a quarter; 10 hours a day in all",
    weeklyHoliday: "One whole day a week, with wages",
  },
  title: "Kerala Shops Act Registration 2026: Fee, Renewal",
  description:
    "Kerala shops and commercial establishments register on LCAS within 60 days: ₹70 to ₹5,250 a year by headcount, renewed each year at least 30 days before expiry.",
  heading: "Shop and establishment registration in Kerala.",
  lede: "Every shop and commercial establishment in Kerala registers on the Labour Commissionerate's LCAS portal within 60 days of starting work, even with no employees. The certificate runs for the calendar year and is renewed automatically when the fee of ₹70 to ₹5,250 is paid at least 30 days before it ends.",
  glance: [
    { label: "Register within", note: "of starting work", value: "60 days" },
    { label: "Fee", note: "1 to 5 employees, a year", value: "₹135" },
    { label: "Valid", note: "renew 30 days before it ends", value: "1 calendar year", key: true },
    { label: "Working day", note: "48 hours a week", value: "8 hours" },
  ],
  updatedFrom: "Kerala's Shops and Commercial Establishments Act, its amending Acts, the fee rules of 2026 and the Labour Commissionerate's orders",
  figure: {
    heading: "8 hours a day, 48 a week.",
    intro: "The Act's day for an adult: no more than four hours before an hour's rest, and the whole day within 10½ hours.",
  },
  calculatorNote:
    "Apply on LCAS, the Labour Commissionerate Automation System, with the fee for the number of employees you expect in the year. Renew on LCAS with the fee at least 30 days before the year ends; the renewal is automatic.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "The employer of every shop and commercial establishment, with or without employees. Government and local authority establishments, the Reserve Bank, mines and oil fields, and fairs of up to 15 days are outside the Act, as are managers and travelling staff." },
        { label: "When", text: "Within 60 days of starting work, through LCAS, with the fee." },
        { label: "Fee", text: "By the number of employees expected on any day of the year: ₹70 with none, ₹135 up to 5, ₹265 for 6 to 10, ₹525 for 11 to 20, ₹790 for 21 to 30, ₹1,315 for 31 to 50, ₹2,625 for 51 to 100 and ₹5,250 above 100, from 5 February 2026. The same fee applies to renewal." },
        { label: "Validity", text: "A certificate is valid for the calendar year it is granted in. Apply for renewal with the fee at least 30 days before it expires, and it is renewed automatically." },
        { label: "Changes and closure", text: "Report a change in the particulars within 7 days, with the fee, and give notice within 10 days of closing." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "8 hours a day and 48 a week. No more than four hours before a rest of at least an hour; the day, rest included, ends within 10½ hours." },
        { label: "Overtime", text: "Twice the ordinary rate of wages. No more than 10 hours a day in all, except on days of stock-taking and accounts, and no more than 50 hours of overtime a quarter." },
        { label: "Weekly holiday", text: "Every employee gets one whole day off a week, with no cut in wages. Since 4 October 2018 the Act no longer makes a shop close on a fixed day, so the day off can rotate." },
        { label: "Opening hours", text: "Set by government order for an area or a class of establishment; a customer being served at closing time may be served for another 15 minutes." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Annual leave", text: "12 days with wages after 12 months' continuous service, accumulated up to 24 days. Leave due is paid if the employee is discharged." },
        { label: "Sick and casual", text: "12 days of sick leave and 12 days of casual leave with wages each year." },
        { label: "Holidays", text: "Thirteen paid holidays a year for establishments with 20 or more workers, under the Kerala Industrial Establishments (National and Festival Holidays) Act, 1958: 26 January, 1 May, 15 August, 2 October and nine festivals." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "The rule", text: "No woman, and no person under 17, works between 9 p.m. and 6 a.m. The limit was 7 p.m. until 4 October 2018." },
        { label: "Night work", text: "An employer may employ women between 9 p.m. and 6 a.m. with their consent, in groups of at least five employees with at least two women, with protection of their dignity, honour and safety, protection from sexual harassment, and transport from the establishment to their door." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Certificate", text: "Display the registration certificate prominently in the establishment." },
        { label: "Registers", text: "Keep the registers and records the Rules prescribe. Since 2018 they may be kept electronically, with a signed hard copy for the Inspector on demand." },
        { label: "Seating", text: "Since 2018 every shop and establishment provides seating for all employees, so no one is kept on their feet through the shift." },
        { label: "Notice", text: "An employee with six months' continuous service gets a month's notice or a month's wages in place of it, unless dismissed for proven misconduct." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Hours, leave, seating", text: "Up to ₹1 lakh for a first offence and ₹2 lakh after, but no more than ₹2,500 for each employee employed." },
        { label: "Overtime pay, women, records", text: "Up to ₹50,000, but no more than ₹2,000 for each employee employed." },
        { label: "Obstruction", text: "Up to ₹1 lakh for obstructing an Inspector. Breaking the registration sections carries a fine and a daily fine while it continues." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the fee for shop and establishment registration in Kerala?",
      answer: "From 5 February 2026 the fee goes by the number of employees: ₹70 with none, ₹135 up to 5, ₹265 for 6 to 10, rising to ₹5,250 above 100. The same fee is paid each year to renew.",
    },
    {
      question: "When should I renew my Kerala shops and commercial establishments registration?",
      answer: "Each year. A certificate is valid for the calendar year it is granted in; apply on LCAS with the fee at least 30 days before it expires, and the renewal is automatic.",
    },
    {
      question: "Can women work night shifts in shops in Kerala?",
      answer: "Yes, between 9 p.m. and 6 a.m., with their consent, in groups of at least five with at least two women, and with safety, protection from sexual harassment and transport to their door.",
    },
  ],
  sourceIds: ["kl-se-act-1960", "kl-se-amendment-2018", "kl-se-auto-renewal-2020", "kl-se-rules-2023", "kl-se-fees-2026", "kl-hol-act-1958"],
  sources: [
    {
      id: "kl-se-act-1960",
      title: "Kerala Shops and Commercial Establishments Act, 1960, consolidated copy last revised in 2012, before the 2018 and 2021 amendments (section 2: definitions; section 3: exemptions; section 5A: registration; section 5C: display, changes and closure; sections 6 to 9: hours, overtime, rest, spread-over; section 13: leave; section 18: notice) (Labour Commissionerate copy)",
      number: "Kerala Act 34 of 1960",
      date: "2012-07-20",
      authority: "Labour Commissionerate, Government of Kerala",
      url: "https://lc.kerala.gov.in/sites/default/files/inline-files/ksce%20%283%29.pdf",
    },
    {
      id: "kl-se-amendment-2018",
      title: "Kerala Shops and Commercial Establishments (Amendment) Bill, 2018, as passed by the Assembly, deemed in force from 4 October 2018 (clause 3: section 11, weekly holiday; clause 4: section 20, women at night; clause 5: section 21B, seating; clause 6: section 29, fines; clause 7: section 30, electronic registers)",
      number: "Bill No. 88 of 2018, as passed",
      date: "2018-12-24",
      authority: "Kerala Legislative Assembly",
      url: "https://www.niyamasabha.org/codes/14kla/bills/as%20passed/The%20Kerala%20Shops%20and%20Commercial%20Establi%20(Amdt)Bill,%202018.pdf",
    },
    {
      id: "kl-se-auto-renewal-2020",
      title: "Kerala Shops and Commercial Establishments (Amendment) Ordinance, 2020 (section 5A: applications through the Labour Commissionerate Automation System; renewal automatic on applying with the fee 30 days before expiry) (Kerala Gazette Extraordinary)",
      number: "Ordinance No. 75 of 2020",
      date: "2020-11-09",
      authority: "Labour and Skills Department, Government of Kerala",
      url: "https://lc.kerala.gov.in/sites/default/files/inline-files/shops-ordinance.pdf",
    },
    {
      id: "kl-se-rules-2023",
      title: "Kerala Shops and Commercial Establishments (Amendment) Rules, 2023, made after the Kerala Shops and Commercial Establishments (Amendment) Act, 2021 (Act 20 of 2021: automatic renewal through the Labour Commissionerate Automation System), as its explanatory note records (Kerala Gazette Extraordinary, 16 December 2023)",
      number: "G.O.(P) No. 104/2023/LBR; SRO No. 1359/2023",
      date: "2023-12-13",
      authority: "Labour and Skills Department, Government of Kerala",
      url: "https://lc.kerala.gov.in/sites/default/files/inline-files/f1a0c003-b998-4cb4-b039-dc78f2dea142-2-3.pdf",
    },
    {
      id: "kl-se-fees-2026",
      title: "Kerala Shops and Commercial Establishments (Amendment) Rules, 2025 (rule 2G(1): registration and renewal fees by the number of employees, ₹70 to ₹5,250) (Kerala Gazette Extraordinary No. 481, 5 February 2026)",
      number: "G.O.(P) No. 12/2026/LBR; SRO No. 161/2026",
      date: "2026-02-04",
      authority: "Labour and Skills Department, Government of Kerala",
      url: "https://lc.kerala.gov.in/sites/default/files/inline-files/G.O%28P%2912-2026.pdf",
    },
  ],
  hub: { register: "Every shop and establishment", fee: "₹70 to ₹5,250 a year by headcount", validity: "Calendar year; renewed with the fee" },
  checked: "2026-12-10",
};
