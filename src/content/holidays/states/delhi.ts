import type { HolidayStateDetail } from "../types";

/**
 * Delhi, read on 1 Dec 2026. Factories: the Punjab Industrial Establishments
 * (National and Festival Holidays and Casual and Sick Leave) Act, 1965 and
 * its Rules of 1966, in force in Delhi from 1 Jan 1974 (Labour Department
 * page: three national and at least four festival holidays), read in the
 * Punjab Labour Department's copies (Act ss.3, 4, 5; Rules rr.3, 4, 7; the
 * sources on the Punjab page). Shops: the Delhi Shops and Establishments
 * Act, 1954, s.16(2), and the exemption of 24 Nov 2025 (Delhi Gazette
 * Extraordinary No. 359) from ss.15 and 16 for all shops and establishments
 * except liquor shops.
 *
 * No 2027 list had been notified on 1 Dec 2026; the 2026 list is the GAD
 * notification of 4 Dec 2025, in the Directorate of Education's copy.
 * Left out: the notification extending the 1965 Act to Delhi (not found),
 * the notification naming the three national holidays under s.16(2), and
 * who decides festival-holiday disputes in Delhi (the Rules name Punjab's
 * Labour Commissioner).
 */
export const holidayState: HolidayStateDetail = {
  slug: "delhi",
  name: "Delhi",
  expected: {
    lastYear: 2026,
    lastNotified: "4 December 2025",
    note: "Delhi notified its 2026 list on 4 December 2025; the 2027 list is likely in December.",
  },
  factory: {
    act: "Punjab Industrial Establishments Act, 1965, as in force in Delhi",
    national: 3,
    festival: 4,
    total: 7,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Delhi Holidays 2027: Factory and Shop Rules",
  description:
    "Delhi factories give 7 paid holidays a year: 26 Jan, 15 Aug, 2 Oct and 4 festivals fixed with the workers by 30 November, and twice the wages for working one.",
  heading: "Holidays in Delhi, 2027.",
  lede: "Factories give seven paid holidays a year: 26 January, 15 August, 2 October and four festivals the employer settles with the workers. Delhi's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "7", key: true },
    { label: "Fixed days", note: "and at least 4 festivals", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Festivals fixed by", note: "with the workers' representatives", value: "30 Nov" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "the Punjab Holidays Act as in force in Delhi, and Delhi's Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Seven paid holidays a calendar year: three national holidays on 26 January, 15 August and 2 October, and at least four festival holidays from the Act's Schedule. The Act and its Rules have applied to Delhi's factories since 1 January 1974." },
        { label: "Who picks the festivals", text: "The employer settles them with the workers' representatives before 30 November for the next year: the Works Committee, or representatives the workers elect in October where there is none." },
        { label: "Notice", text: "Put the list on a notice board where most workers enter, and send it to the area Inspector in Form A, in December." },
        { label: "Half days", text: "If at least 10% of the workers ask in writing by 31 October, they can take two half-day holidays on festivals of their choice in place of a festival holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "National holidays", text: "The Delhi Shops and Establishments Act, 1954 closes shops and commercial establishments on three national holidays a year that the government notifies." },
        { label: "Since 24 November 2025", text: "Every shop and commercial establishment except liquor shops is exempt from that closing rule and from the opening hours rule." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each holiday is paid at the worker's average daily wage: full-time wages over the last three calendar months, without overtime. For workers paid by the day or by the piece, the wages for the days worked in the month before." },
        { label: "Service needed", text: "Festival holidays are paid only to workers on the rolls for the whole month before. National holidays are paid from the first day." },
        { label: "Working a holiday", text: "The worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days." },
        { label: "Leave", text: "The same Act gives seven days' casual leave and 14 days' sick leave at half pay a year. Workers who get sickness benefit under ESI are not paid for sick leave under it." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. The 1965 Act still applies in Delhi." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Delhi?",
      answer: "Seven paid holidays a year: 26 January, 15 August, 2 October and at least four festival holidays the employer settles with the workers' representatives before 30 November.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "The worker chooses: twice the average daily wage, or that wage and a paid substitute holiday within 90 days.",
    },
    {
      question: "Is Delhi's 2027 holiday list out?",
      answer: "Not on 1 December 2026. The 2026 list came on 4 December 2025. Factory holidays do not wait for it: the employer fixes the festivals with the workers by 30 November.",
    },
  ],
  sourceIds: ["dl-hol-act-1965", "pb-hol-act-1965", "pb-hol-rules-1966", "dl-hol-shops-act-1954", "dl-hol-shops-exemption-2025", "dl-hol-2026", "osh-code-2020"],
  sources: [
    {
      id: "dl-hol-act-1965",
      title: "The Punjab Industrial Establishments Act, 1965 in Delhi: in force with its Rules from 1 January 1974, for factories; three national and at least four festival holidays",
      number: "Punjab Act 14 of 1965",
      date: "1974-01-01",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://labour.delhi.gov.in/labour/punjab-industrial-establishment-act-1965-0",
    },
    {
      id: "dl-hol-shops-act-1954",
      title: "Delhi Shops and Establishments Act, 1954 (section 16(2): closed on three national holidays a year)",
      number: "Delhi Act 7 of 1954",
      date: "1954-06-19",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://labour.delhi.gov.in/labour/delhi-shops-act-1954",
    },
    {
      id: "dl-hol-shops-exemption-2025",
      title: "Exemption of all shops and commercial establishments except liquor shops from sections 15 and 16 of the Delhi Shops and Establishments Act, 1954 (Delhi Gazette Extraordinary No. 359)",
      number: "F.No.28/Addl.LC/Exemp./S&E,Act/2021/4304-4310",
      date: "2025-11-24",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://egazette.gov.in/WriteReadData/2025/268064.pdf",
    },
    {
      id: "dl-hol-2026",
      title: "Declaration of holidays in the National Capital Territory of Delhi during 2026 (the General Administration Department's notification, forwarded by the Directorate of Education)",
      number: "F.53/812/GAD/CN/2025/4540-4576",
      date: "2025-12-04",
      authority: "General Administration Department, Government of NCT of Delhi",
      url: "https://edudel.nic.in/upload/upload_2025_26/344_349_dt_10122025.PDF",
    },
  ],
  hub: { list: "Expected December", factory: "7 a year: 3 national, 4 festival" },
  checked: "2026-12-01",
};
