import type { HolidayStateDetail } from "../types";

/**
 * Andhra Pradesh, read on 1 Dec 2026 against the Labour Department's text of
 * the Andhra Pradesh Factories and Establishments (National, Festival and
 * Other Holidays) Act, 1974 (a summary, without section numbers), the
 * Rules, 1974 (G.O.Ms.No.966; rr.3 to 6) and the Guntur zone's orders of
 * 3 Dec 2024 for 2025 (factories under s.3(1) of the Act; shops under
 * s.31(1) of the Shops Act, 1988). Rule 3 still speaks of five festival
 * holidays with 1 May optional; its footnote says to read it with the Act
 * as amended in 1980, which fixes 1 May and four festivals. Left out: the
 * 2026 list's G.O. number and exact date (news reports only) and 2027 zone
 * orders (none found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "andhra-pradesh",
  name: "Andhra Pradesh",
  expected: {
    lastYear: 2026,
    lastNotified: "early December 2025",
    note: "Andhra Pradesh issued its 2026 list in early December 2025; the 2027 list is likely in December.",
  },
  factory: {
    act: "Andhra Pradesh Factories and Establishments (National, Festival and Other Holidays) Act, 1974",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Andhra Pradesh Holidays 2027: Factory and Shop Rules",
  description:
    "Andhra Pradesh factories give 8 paid holidays a year: 26 Jan, 1 May, 15 Aug, 2 Oct and 4 festivals notified for each zone. Shops give 9, with 1 November.",
  heading: "Holidays in Andhra Pradesh, 2027.",
  lede: "Factories give 8 paid holidays a year: the 4 national days and 4 festivals the Joint Commissioner of Labour notifies for each zone in December. Shops give 9. The state's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Shop holidays", note: "a year, Shops Act", value: "9" },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Working one", note: "or wages and a day off within 3 days", value: "Twice the wages" },
  ],
  updatedFrom: "Andhra Pradesh's Holidays Act and the Labour Department's orders",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and four festivals." },
        { label: "Who picks the festivals", text: "The Joint Commissioner of Labour for each zone meets employers' associations and unions and notifies the festivals for the next year; the rules set 10 December as the date. Guntur zone's order for 2025 came on 3 December 2024." },
        { label: "Swapping a festival", text: "An employer may give another day in place of a festival holiday, with the workers' consent and after informing the prescribed authority." },
        { label: "Statement", text: "Send the Inspector a Form I statement of the year's holidays by registered post before the year starts, and display a copy where workers can read it. Keep a Form III register in English and the local language, and keep each year's records for two more years." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Shops Act", text: "Section 31(1) of the Andhra Pradesh Shops and Establishments Act, 1988 gives 9 paid national and festival holidays. Each zone's order lists them; for 2025, Guntur zone gave five national days, AP Formation Day on 1 November among them, and four festivals." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "A worker with 30 days' service or more is paid for every holiday. Workers paid by the day or by the piece get their earnings over 12 worked days in the 30 days before the holiday, divided by 12." },
        { label: "Working a holiday", text: "The employer gives the worker notice in Form II at least 24 hours ahead. The worker chooses twice the wages, or the day's wages and a substitute paid holiday on one of the three days before or after." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Andhra Pradesh's 1974 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Andhra Pradesh?",
      answer: "Eight a year, all paid: 26 January, 1 May, 15 August, 2 October and four festivals notified for the zone by the Joint Commissioner of Labour. Shops and establishments give nine under the Shops Act.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "With 24 hours' notice the employer can ask them to work. The worker then chooses twice the day's wages, or the day's wages and a substitute paid holiday within three days either side.",
    },
    {
      question: "Is Andhra Pradesh's 2027 holiday list out?",
      answer: "Not on 1 December 2026. The 2026 list for government offices came in early December 2025, and each zone's factory and shop holidays are due in December.",
    },
  ],
  sourceIds: ["ap-hol-act-1974", "ap-hol-rules-1974", "ap-hol-factories-2025", "ap-hol-shops-2025", "osh-code-2020"],
  sources: [
    {
      id: "ap-hol-act-1974",
      title: "Andhra Pradesh Factories and Establishments (National, Festival and Other Holidays) Act, 1974: the Labour Department's text (holidays, wages, work on a holiday)",
      number: "Act No. 32 of 1974",
      date: "1974-08-28",
      authority: "Labour Department, Government of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755842434800_TheAndhraPradeshFactoriesAndEstablishmnets(National,FestivalAndOtherHolidays)Act.pdf",
    },
    {
      id: "ap-hol-rules-1974",
      title: "Andhra Pradesh Factories and Establishments (National, Festival and Other Holidays) Rules, 1974 (rule 3: festivals notified by 10 December; rules 4 to 6: statement, notice, register)",
      number: "G.O.Ms.No. 966, Employment and Social Welfare (Labour-II)",
      date: "1974-12-16",
      authority: "Labour Department, Government of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755842389577_THEANDHRAPRADESHFACTORIESANDESTABLISHMENTS(NATIONAL,FESTIVALANDOTHERHOLIDAYS)RULES1974.pdf",
    },
    {
      id: "ap-hol-factories-2025",
      title: "National and festival holidays for 2025 for factories in Guntur zone, under section 3(1) of the Act of 1974",
      number: "Rc. No. B/1877/2024",
      date: "2024-12-03",
      authority: "Joint Commissioner of Labour, Guntur Zone, Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1756998117186_FACTORIESHOLIDAYSLIST2025zone3.pdf",
    },
    {
      id: "ap-hol-shops-2025",
      title: "National and festival holidays for 2025 for shops and establishments in Guntur zone, under section 31(1) of the Andhra Pradesh Shops and Establishments Act, 1988",
      number: "Rc. No. B/1877/2024",
      date: "2024-12-03",
      authority: "Joint Commissioner of Labour, Guntur Zone, Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1756998134928_SHOPSHOLIDAYSLIST2025zone3.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "8 a year: 4 national, 4 festival" },
  checked: "2026-12-01",
};
