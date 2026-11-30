import type { HolidayStateDetail } from "../types";

/**
 * Punjab, read on 1 Dec 2026 against the Punjab Industrial Establishments
 * (National and Festival Holidays and Casual and Sick Leave) Act, 1965
 * (ss.3, 4, 5, 9, 13 and the Schedule) and its Rules of 1966 (rr.3, 4, 7),
 * in the Labour Department's compilation, and s.12 of the Punjab Shops and
 * Commercial Establishments Act, 1958. Rule 3 gives 21 December for the copy
 * to the Inspector and rule 7 gives 31 December for Form A, so the page says
 * "in December".
 *
 * No 2027 list had been notified on 1 Dec 2026; the 2026 list is No.
 * 06/01/2025-2PP3/781 of 26 Nov 2025 (Punjabi). Left out: the 2025 Shops Act
 * amendment (20 or more workers), whose text was not read, and the exemption
 * of continuous-process industries from the 1965 Act, seen only in
 * secondary sources.
 */
export const holidayState: HolidayStateDetail = {
  slug: "punjab",
  name: "Punjab",
  expected: {
    lastYear: 2026,
    lastNotified: "26 November 2025",
    note: "Punjab notified its 2026 list on 26 November 2025; the 2027 list is likely in December.",
  },
  factory: {
    act: "Punjab Industrial Establishments Act, 1965",
    national: 3,
    festival: 4,
    total: 7,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Punjab Holidays 2027: Factory and Shop Rules",
  description:
    "Punjab factories give 7 paid holidays a year: 26 Jan, 15 Aug, 2 Oct and 4 festivals fixed with the workers by 30 November. Shops give 6. Pay for working one.",
  heading: "Holidays in Punjab, 2027.",
  lede: "Factories give seven paid holidays a year: 26 January, 15 August, 2 October and four festivals the employer settles with the workers before 30 November. Shops give six. Punjab's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "7", key: true },
    { label: "Fixed days", note: "and 4 festivals", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Shop holidays", note: "3 national, 3 festival", value: "6" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Punjab's Holidays Act and Rules and its Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Seven paid holidays a calendar year: three national holidays on 26 January, 15 August and 2 October, and four festival holidays from the Act's Schedule, which runs from Baisakhi and Diwali to Guru Nanak's birthday, Id-ul-Fitr and May Day." },
        { label: "Who picks the festivals", text: "The employer settles them with the workers' representatives before 30 November for the next year: the Works Committee, or representatives the workers elect in October where there is none." },
        { label: "Notice", text: "Put the list on a notice board where most workers enter before 31 December, and send it to the area Inspector in Form A, in December." },
        { label: "No agreement", text: "The employer refers the matter to the area Conciliation Officer by 1 December. If there is no settlement in 15 days, the Labour Commissioner, Punjab decides before 31 December, and that decision is final." },
        { label: "Half days", text: "If at least 10% of the workers ask in writing by 31 October, they can take two half-day holidays on festivals of their choice in place of a festival holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Six holidays", text: "The Punjab Shops and Commercial Establishments Act, 1958 gives every employee paid holidays on Independence Day, Republic Day and Gandhi Jayanti, and on three festivals the government notifies." },
        { label: "Working one", text: "An employee who works on one of these holidays is paid double the normal hourly rate." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each factory holiday is paid at the worker's average daily wage: full-time wages over the last three calendar months, without overtime. For workers paid by the day or by the piece, the wages for the days worked in the month before." },
        { label: "Service needed", text: "Festival holidays are paid only to workers on the rolls for the whole month before. National holidays are paid from the first day." },
        { label: "Working a holiday", text: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days." },
        { label: "Leave", text: "The same Act gives seven days' casual leave and 14 days' sick leave at half pay a year. Workers who get sickness benefit under ESI are not paid for sick leave under it." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Punjab's 1965 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Punjab?",
      answer: "Seven paid holidays a year: 26 January, 15 August, 2 October and four festival holidays the employer settles with the workers' representatives before 30 November. Shops give six.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days. In a shop the employee is paid double the normal hourly rate.",
    },
    {
      question: "Is Punjab's 2027 holiday list out?",
      answer: "Not on 1 December 2026. The 2026 list came on 26 November 2025. Factory holidays do not wait for it: the employer fixes the festivals with the workers by 30 November.",
    },
  ],
  sourceIds: ["pb-hol-act-1965", "pb-hol-rules-1966", "pb-hol-shops-act-1958", "pb-hol-2026", "osh-code-2020"],
  sources: [
    {
      id: "pb-hol-act-1965",
      title: "Punjab Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Act, 1965 (section 3: three national and four festival holidays; section 5: wages, and twice the wage or a substitute holiday for working one; Schedule: festivals)",
      number: "Punjab Act 14 of 1965",
      date: "1965-06-22",
      authority: "Labour Department, Government of Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/eb9fedcd-f805-43d6-ae94-efda9694cf61_punjab_industrial_establishments_national_and_festival_holiday.pdf",
    },
    {
      id: "pb-hol-rules-1966",
      title: "Punjab Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Rules, 1966 (rule 3: festivals fixed before 30 November and displayed; rule 4: workers' representatives; rule 7: Form A to the Inspector)",
      number: "G.S.R. 72/P.A.-14/65/S.15/66",
      date: "1966-04-05",
      authority: "Labour Department, Government of Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/730f1aff-e0b1-4604-8cc2-7388a0937d1d_punjab_industrial_establishments_national_and_festival_hol_1.pdf",
    },
    {
      id: "pb-hol-shops-act-1958",
      title: "Punjab Shops and Commercial Establishments Act, 1958 (section 12: three national and three festival holidays, double pay for working one)",
      number: "Punjab Act 15 of 1958",
      date: "1958-05-01",
      authority: "Labour Department, Government of Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/c1399003-2f18-47f7-aa68-40816537d97c_punjab_shops_and_commercial_establishments_act_1958.pdf",
    },
    {
      id: "pb-hol-2026",
      title: "Holidays for the calendar year 2026 (Punjabi)",
      number: "No. 06/01/2025-2PP3/781",
      date: "2025-11-26",
      authority: "Department of Personnel, Government of Punjab",
      url: "https://punjab.gov.in/wp-content/uploads/2025/12/Calender-2026.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "7 a year: 3 national, 4 festival" },
  checked: "2026-12-01",
};
