import type { HolidayStateDetail } from "../types";

/**
 * Gujarat, read on 2 Dec 2026 against the Gujarat Shops and Establishments
 * (Regulation of Employment and Conditions of Service) Act, 2019 (s.1(3):
 * the Act, except s.7, applies to shops and establishments with ten or more
 * workers; s.2: a shop does not include a factory; s.18(7): eight paid
 * festival holidays, three of them fixed; double wages and leave in lieu for
 * working one), in the Gujarat Government Gazette copy on the Labour
 * Commissioner's site, and the Amendment Act, 2026 (Gujarat Act 1 of 2026,
 * in force from 16 Dec 2025: "ten" becomes "twenty" in ss.1(3) and 7). Both
 * are already cited site-wide (gj-se-act-2019, gj-se-amendment-2026).
 *
 * No list is carried. The General Administration Department does not post
 * the yearly holiday notification on gad.gujarat.gov.in (its circulars and
 * notifications pages, read on 2 Dec 2026, carry no holiday list), and no
 * other government-hosted copy of the 2026 or 2027 list was found. The 2026
 * list's date (27 Nov 2025) is as payroll publishers report it; a 2027
 * notification (No. GS/34/2026/GAD/PBH/e-file/1/2026/4611/Protocol, 4 Nov
 * 2026) is reported by Keka (with 18 dated holidays), AscentHR and DCPSOL,
 * but no government copy was found on 9 Dec 2026, so it is not cited.
 *
 * Left out: any law giving factory workers national and festival holidays
 * (none found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "gujarat",
  name: "Gujarat",
  lists: {},
  expected: {
    lastNotified: "27 November 2025",
    note: "Gujarat's 2026 list was notified on 27 November 2025, as payroll publishers report it. No copy of a 2027 list hosted by the government had been found on 2 December 2026.",
  },
  factory: {
    act: "Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2019",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-and-substitute",
  },
  title: "Gujarat Holidays 2027: Factory and Shop Rules",
  description:
    "Gujarat shops with 20 or more workers give 8 paid holidays: 26 Jan, 15 Aug, 2 Oct and 5 festivals agreed before the year. Working one: double pay and a day off.",
  heading: "Holidays in Gujarat, 2027.",
  lede: "Shops and establishments with 20 or more workers give eight paid festival holidays a year: 26 January, 15 August, 2 October and five festivals agreed with the workers before the year begins. The state's 2027 list for its offices is not online.",
  glance: [
    { label: "Paid festival holidays", note: "a year, 20 or more workers", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 15 Aug, 2 Oct", value: "3" },
    { label: "Festivals agreed", note: "before the year begins", value: "5" },
    { label: "Working one", note: "and leave on another day", value: "Double wages" },
  ],
  updatedFrom: "Gujarat's Shops and Establishments Act, 2019 and its 2026 amendment",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "How many", text: "Eight paid festival holidays a calendar year: 26 January, 15 August and 2 October, and five other festival holidays agreed between the employer and the workers before the year begins." },
        { label: "Who is covered", text: "Shops and establishments with 20 or more workers, since 16 December 2025 (ten or more before). Smaller ones only file an intimation under section 7, and the holiday rule does not apply to them." },
        { label: "Not covered", text: "Establishments of the Central and State Governments and local authorities, Reserve Bank offices, workers whose work is inherently intermittent, and members of the employer's family." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "Outside the Act", text: "The 2019 Act's definition of a shop leaves out factories. No Gujarat law giving factory workers national and festival holidays was found; their holidays follow standing orders, settlements or contracts." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each of the eight days is paid at the worker's ordinary rate of wages, overtime left out." },
        { label: "Working a holiday", text: "The employer may require work on any of these days, but pays double the ordinary rate of wages and also gives leave on another day in lieu." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Gujarat's 2019 Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid holidays must a shop give in Gujarat?",
      answer: "Eight a year where the shop or establishment has 20 or more workers: 26 January, 15 August, 2 October and five festivals the employer and workers agree before the year begins.",
    },
    {
      question: "What if a worker works on one of these holidays?",
      answer: "The worker gets double the ordinary rate of wages for the day and leave on another day in lieu.",
    },
    {
      question: "Is Gujarat's 2027 holiday list out?",
      answer: "The General Administration Department does not post its yearly list online, and no copy the government hosts had been found on 2 December 2026. The 2026 list came on 27 November 2025. The eight shop holidays do not wait for it.",
    },
  ],
  sourceIds: ["gj-se-act-2019", "gj-se-amendment-2026", "osh-code-2020"],
  sources: [],
  hub: { list: "Not online", factory: "8 a year: 3 national, 5 festival" },
  checked: "2026-12-09",
};
