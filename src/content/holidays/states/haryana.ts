import type { HolidayStateDetail } from "../types";

/**
 * Haryana, read on 1 Dec 2026. Factories: the Punjab Industrial
 * Establishments (National and Festival Holidays and Casual and Sick Leave)
 * Act, 1965 as it applies in Haryana (five festival holidays; the Labour
 * Department's summary) and the Rules of 1966 with Haryana's 1973 change to
 * rule 3, read in the Punjab Labour Department's compilation, which marks
 * the Haryana text (Act ss.3, 5; Rules rr.3, 4, 7; the sources on the Punjab
 * page). The compilation gives 21 December for the copy to the Inspector and
 * 31 December for Form A, so the page says "in December". Shops: s.12 of the
 * Punjab Shops and Commercial Establishments Act, 1958 as applicable in
 * Haryana (five festival holidays, declared by Notification No. 9046-3
 * Lab-70 of 23 Nov 1970), in the Labour Department's copy.
 *
 * No 2027 list had been notified on 1 Dec 2026; the 2026 list is No.
 * 28/67/2008-1HR-I of 16 Dec 2025. Left out: casual and sick leave (the
 * department's summary and the Act's text differ on sick leave), and the
 * 20-worker threshold for shops (seen only in the 2025 Bill).
 */
export const holidayState: HolidayStateDetail = {
  slug: "haryana",
  name: "Haryana",
  expected: {
    lastYear: 2026,
    lastNotified: "16 December 2025",
    note: "Haryana notified its 2026 list on 16 December 2025; the 2027 list is likely in December.",
  },
  factory: {
    act: "Punjab Industrial Establishments Act, 1965, as in Haryana",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Haryana Holidays 2027: Factory and Shop Rules",
  description:
    "Haryana factories and shops give 8 paid holidays a year: 26 Jan, 15 Aug, 2 Oct and 5 festivals. Who picks the festivals, by when, and the pay for working one.",
  heading: "Holidays in Haryana, 2027.",
  lede: "Factories give eight paid holidays a year: 26 January, 15 August, 2 October and five festivals the employer settles with the workers before 30 November. Shops give eight as well. Haryana's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Fixed days", note: "and 5 festivals", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Festivals fixed by", note: "with the workers' representatives", value: "30 Nov" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "the Punjab Holidays Act and Shops Act as they apply in Haryana",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: three national holidays on 26 January, 15 August and 2 October, and five festival holidays from the Act's Schedule. Haryana raised the festivals from the Punjab Act's four to five." },
        { label: "Who picks the festivals", text: "The employer settles them with the workers' representatives before 30 November for the next year: the Works Committee, or representatives the workers elect in October where there is none." },
        { label: "Notice", text: "Put the list on a notice board where most workers enter, and send it to the area Inspector in Form A, in December." },
        { label: "No agreement", text: "The employer refers the matter to the area Conciliation Officer by 1 December. If there is no settlement in 15 days, the Labour Commissioner decides before 31 December, and that decision is final." },
        { label: "Half days", text: "If at least 10% of the workers ask in writing by 31 October, they can take two half-day holidays on festivals of their choice in place of a festival holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Eight holidays", text: "The Shops Act gives every employee paid holidays on Independence Day, Republic Day and Gandhi Jayanti, and on five festivals the State declares." },
        { label: "Working one", text: "An employee who works on one of these holidays is paid double the normal hourly rate." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each factory holiday is paid at the worker's average daily wage: full-time wages over the last three calendar months, without overtime. For workers paid by the day or by the piece, the wages for the days worked in the month before." },
        { label: "Service needed", text: "Festival holidays are paid only to workers on the rolls for the whole month before. National holidays are paid from the first day." },
        { label: "Working a holiday", text: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. The 1965 Act still applies in Haryana." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Haryana?",
      answer: "Eight paid holidays a year: 26 January, 15 August, 2 October and five festival holidays the employer settles with the workers' representatives before 30 November. Shops give eight too.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days. In a shop the employee is paid double the normal hourly rate.",
    },
    {
      question: "Is Haryana's 2027 holiday list out?",
      answer: "Not on 1 December 2026. The 2026 list came on 16 December 2025. Factory holidays do not wait for it: the employer fixes the festivals with the workers by 30 November.",
    },
  ],
  sourceIds: ["hr-hol-act-1965", "pb-hol-act-1965", "pb-hol-rules-1966", "hr-hol-shops-act", "hr-hol-2026", "osh-code-2020"],
  sources: [
    {
      id: "hr-hol-act-1965",
      title: "The Punjab Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Act, 1965 in Haryana: three national holidays and five festival holidays a year, for factories",
      number: "Punjab Act 14 of 1965",
      date: "1965-06-22",
      authority: "Labour Department, Government of Haryana",
      url: "https://hrylabour.gov.in/staticdocs/labourActpdfdocs/THE%20PUNJAB%20INDUSTRIAL%20ESTABLISHMENTS.pdf",
    },
    {
      id: "hr-hol-shops-act",
      title: "Punjab Shops and Commercial Establishments Act, 1958 and Rules, as applicable in Haryana (section 12: three national and five festival holidays; Notification No. 9046-3 Lab-70 of 23 November 1970: the festivals)",
      number: "Punjab Act 15 of 1958",
      date: "1958-05-01",
      authority: "Labour Department, Government of Haryana",
      url: "https://hrylabour.gov.in/staticdocs/labourActpdfdocs/The_Punjab_Shops_and_Commercial_Establishments_Act_and_Rules.doc",
    },
    {
      id: "hr-hol-2026",
      title: "Public holidays in Haryana Government offices during 2026 (Schedule I: gazetted; II: restricted; III: Negotiable Instruments Act)",
      number: "No. 28/67/2008-1HR-I",
      date: "2025-12-16",
      authority: "Human Resources Department, Government of Haryana",
      url: "https://csharyana.gov.in/WriteReadData/Notifications-%26-Orders/Human-Resources-I/15669.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "8 a year: 3 national, 5 festival" },
  checked: "2026-12-01",
};
