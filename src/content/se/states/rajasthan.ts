import type { SeStateDetail } from "../types";

/**
 * Rajasthan, read on 10 Dec 2026 against the Rajasthan Shops and Commercial
 * Establishments Act, 1958 (Act 31 of 1958; PRS copy with Rajasthan Act 6
 * of 1983 and Act 5 of 2026 appended, checked against the consolidated
 * copy on the Labour Department's Acts and Rules page): s.1(4) and (5)
 * notified areas, s.3 exemptions, ss.4 to 6 registration, changes and
 * closure, s.7 hours and overtime limits, s.8 overtime wages, s.9 rest,
 * s.10 spread-over, s.11 opening hours, s.12 weekly holiday, s.14 annual
 * leave, s.22 women and children at night, s.33 penalties, s.35
 * limitation, s.36 registers and notices. Rajasthan Act 5 of 2026 (assent
 * 24 Mar 2026, Gazette 27 Mar 2026, in force from 17 Dec 2025; it repeals
 * Ordinance 3 of 2025): ten hours a day, rest after six hours, overtime up
 * to 144 hours a quarter, children 14 to 18. Rules read: the Rajasthan
 * Shops and Commercial Establishment Rules, 1959 (department's consolidated
 * copy to 2010: rules 4, 5, 12 to 14, 20) and the Amendment Rules, 2019
 * (G.S.R. 43, 26 Nov 2019: rule 3 one-time fee by employees, renewal rule
 * 6 and Form 5 deleted, late statement at double the fee). Notifications
 * read (Labour Department's Notifications page): 19 Aug 2025 (no
 * registration for 0 to 10 workers), 4 Jul 2025 (women at night, published
 * 8 Jul 2025) and S.O. 20 of 19 Jun 2026 (no fixed opening hours or close
 * day for registered shops, on conditions).
 *
 * Left out: section 8 still pays overtime for work beyond nine hours a day
 * or 48 a week, and the first proviso to section 7 still caps the day with
 * overtime at ten hours. Act 5 of 2026 changed the ordinary day to ten but
 * neither of these, so the page states both as written and does not
 * reconcile them. Also left out: the list of notified areas (by local
 * body, notified since 1959), the ₹5,000 fee band for 0 to 10 employees,
 * and the women's night exemption of 7 Mar 2024 (three years), which the
 * 2025 notification overlaps.
 */
export const seState: SeStateDetail = {
  slug: "rajasthan",
  name: "Rajasthan",
  act: "Rajasthan Shops and Commercial Establishments Act, 1958",
  registration: {
    tiers: [
      {
        from: 0,
        to: 10,
        action: "none",
        fee: "Nil",
        feeAmount: 0,
        note: "Exempt from registration since 19 August 2025; the Act's hours, leave and other rules still apply.",
      },
      { from: 11, to: 50, action: "register", fee: "₹20,000", feeAmount: 20000 },
      { from: 51, to: 100, action: "register", fee: "₹50,000", feeAmount: 50000 },
      { from: 101, action: "register", fee: "₹1,50,000", feeAmount: 150000 },
    ],
    counts: "the most employees employed on any day in the year, in the areas where the Act applies",
    within: "Within 30 days of starting work",
    validity: "One-time fee; no renewal",
    portal: { name: "Labour Department Management System (LDMS), through Rajasthan SSO", url: "https://ldms.rajasthan.gov.in/" },
  },
  day: {
    dailyHours: 10,
    weeklyHours: 48,
    restAfterHours: 6,
    restMinutes: 30,
    spreadOverHours: 12,
    overtime: "One and a half times the ordinary rate of wages",
    overtimeCap: "144 hours in a quarter",
    weeklyHoliday: "One whole day a week, with wages",
  },
  title: "Shop Act Licence in Rajasthan 2026: Fee, Validity",
  description:
    "Rajasthan shop registration: 11 or more employees register within 30 days for a one-time fee of ₹20,000 to ₹1,50,000. Up to 10 are exempt. 10 hours a day.",
  heading: "Shops and Establishments in Rajasthan.",
  lede: "A shop or commercial establishment in Rajasthan with 11 or more employees registers within 30 days of starting and pays a one-time fee by headcount. Up to 10 employees, registration is not needed, but the rest of the Act applies.",
  glance: [
    { label: "Register from", note: "employees", value: "11", key: true },
    { label: "Fee", note: "one-time", value: "₹20,000 to ₹1,50,000" },
    { label: "Renewal", value: "None" },
    { label: "Hours", note: "a day", value: "10" },
  ],
  updatedFrom: "Rajasthan's Shops and Commercial Establishments Act, 1958, its 2026 amendment, the 1959 Rules and the Labour Department's notifications",
  figure: {
    heading: "10 hours a day, 48 a week.",
    intro: "Half an hour's rest after six hours, within a spread-over of 12 hours.",
  },
  calculatorNote:
    "Apply online on the Labour Department's LDMS portal, signing in through Rajasthan SSO, with the documents on the department's checklist. The certificate is downloaded online after the fee is paid.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Where the Act applies", text: "In the cities and towns the government has notified under section 1. Government offices, the Reserve Bank and care establishments are exempt." },
        { label: "11 or more employees", text: "Send the statement in Form 1 with proof of the one-time fee within 30 days of starting work. The certificate is displayed at the establishment." },
        { label: "Up to 10 employees", text: "Exempt from registration since 19 August 2025. The Act's hours, leave and other rules still apply." },
        { label: "Fee", text: "One-time, by the most employees on any day in the year: ₹20,000 for 11 to 50, ₹50,000 for 51 to 100 and ₹1,50,000 for 101 or more." },
        { label: "Late", text: "A statement sent after the due date is charged double the fee." },
        { label: "Validity", text: "No renewal since 2019. A certificate issued earlier stays valid to its expiry date and can be made permanent by paying the one-time fee." },
        { label: "Changes", text: "Report any change within seven days. A higher headcount band pays the difference in fee." },
        { label: "Closure", text: "Inform the inspector in writing within ten days of closing." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "No more than 10 hours a day and 48 hours a week, since 17 December 2025." },
        { label: "Rest", text: "No more than six hours of work before a rest interval of at least half an hour." },
        { label: "Spread-over", text: "Work and rest together within 12 hours a day." },
        { label: "Overtime", text: "Section 8 pays work beyond nine hours a day or 48 a week at one and a half times the ordinary rate. Overtime is capped at 144 hours a quarter, and section 7 caps the day with overtime at 10 hours except on days of stock-taking and accounts." },
        { label: "Close day", text: "A shop closes one day a week, fixed at the start of the year and shown on a notice. Each employee gets one whole day off a week, with wages." },
        { label: "Opening hours", text: "Since 19 June 2026 a registered shop is exempt from fixed opening hours and the close day, if it gives a paid weekly day off in rotation, keeps to 10 hours a day and 48 a week, records extra hours, pays overtime and sends a copy of each appointment letter to the inspector." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Annual leave", text: "After 240 days of work in a calendar year, one day for every 12 days worked, taken the next year. Unused leave carries forward up to 30 days." },
        { label: "Holidays", text: "The Act sets no national or festival holidays, only the paid weekly holiday." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "The Act", text: "Section 22 bars women from work at night." },
        { label: "Exemption", text: "Since 8 July 2025 a registered shop or establishment may employ women at night with their consent, if it gives each an appointment letter and photo identity card, provides safe transport from home and back, a separate rest room and lockers, and measures against sexual harassment." },
        { label: "Pregnancy", text: "No night work for three months before the expected delivery and three months after." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Certificate", text: "Display the registration certificate prominently at the establishment." },
        { label: "Weekly holiday notice", text: "Display the close day in Form 7 and tell the inspector." },
        { label: "Leave register", text: "Keep a leave with wages register in Form 8 for three years after the last entry, and display each employee's earned leave in January." },
        { label: "Appointment letter", text: "A shop using the June 2026 exemption gives every employee an appointment letter, sends a copy to the inspector and keeps the acknowledgement." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Main provisions", text: "Up to ₹250 for a first offence and ₹500 for a later one, for breaches of registration, hours, rest, holidays and leave." },
        { label: "Other provisions", text: "Up to ₹50, including for overtime wages, night work and registers." },
        { label: "Time limit", text: "A complaint must be made within six months of the offence." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop registration required in Rajasthan for 10 or fewer employees?",
      answer: "No. Since 19 August 2025 establishments with up to 10 workers are exempt from registration. The rest of the Act, including hours, holidays and leave, still applies to them.",
    },
    {
      question: "What is the shop act licence fee in Rajasthan?",
      answer: "A one-time fee by headcount: ₹20,000 for 11 to 50 employees, ₹50,000 for 51 to 100 and ₹1,50,000 for 101 or more. There is no renewal fee.",
    },
    {
      question: "Can a shop stay open all week in Rajasthan?",
      answer: "Yes, if registered. Since 19 June 2026 a registered shop is exempt from the weekly close day and fixed hours, if each employee gets a paid day off in rotation and works no more than 10 hours a day.",
    },
  ],
  sourceIds: [
    "rj-se-act-prs",
    "rj-hol-shops-act-1958",
    "rj-se-rules-2019",
    "rj-se-exemption-2025",
    "rj-se-night-2025",
    "rj-se-fees",
  ],
  sources: [
    {
      id: "rj-se-act-prs",
      title: "Rajasthan Shops and Commercial Establishments Act, 1958, with Rajasthan Act 5 of 2026 appended (sections 4 to 12, 14, 22, 33 and 36; Act 5 of 2026 in force from 17 December 2025)",
      number: "Rajasthan Act No. 31 of 1958",
      date: "1958-07-24",
      authority: "PRS Legislative Research",
      url: "https://prsindia.org/files/bills_acts/acts_states/rajasthan/1958/Act31of1958RJ.pdf",
    },
    {
      id: "rj-se-rules-2019",
      title: "Rajasthan Shops and Commercial Establishment (Amendment) Rules, 2019 (rule 3: one-time fee by employees; rule 6 and Form 5 on renewal deleted), on the Labour Department's Notifications page",
      number: "G.S.R. 43, No. F14(11)(2)Shram/Vidhi/2019",
      date: "2019-11-26",
      authority: "Labour Department, Government of Rajasthan",
      url: "https://labour.rajasthan.gov.in/Notification.aspx",
    },
    {
      id: "rj-se-exemption-2025",
      title: "Exemption from registration under section 4 and rule 3 for establishments employing 0 to 10 workers, under section 3(2), on the Labour Department's Notifications page",
      number: "No. F.14(11)(3)/Registration Exemption/Shram/Vidhi/2025/Part/002067",
      date: "2025-08-19",
      authority: "Labour Department, Government of Rajasthan",
      url: "https://labour.rajasthan.gov.in/Notification.aspx",
    },
    {
      id: "rj-se-night-2025",
      title: "Exemption of registered shops and commercial establishments from section 22 for employing women at night, on conditions, on the Labour Department's Notifications page",
      number: "No. F.14(11)(1)Shram/Vidhi/2017/Part/00882",
      date: "2025-07-04",
      authority: "Labour Department, Government of Rajasthan",
      url: "https://labour.rajasthan.gov.in/Notification.aspx",
    },
    {
      id: "rj-se-fees",
      title: "Rajasthan Shops and Commercial Establishments Act, 1958: fee for registration and document checklist (Labour Department page)",
      number: "Web page",
      date: "2026-12-10",
      authority: "Labour Department, Government of Rajasthan",
      url: "https://labour.rajasthan.gov.in/FeeShop.aspx",
    },
  ],
  hub: { register: "11 or more employees", fee: "₹20,000 to ₹1,50,000 one-time", validity: "No renewal" },
  checked: "2026-12-10",
};
