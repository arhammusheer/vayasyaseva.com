import type { HolidayStateDetail } from "../types";

/**
 * Telangana, read on 1 Dec 2026 against the Telangana Factories and
 * Establishments (National, Festival and Other Holidays) Act, 1974 (Act 32
 * of 1974, adapted by G.O.Ms.No.8 of 1 Feb 2016; ss.3, 4, 5), the Rules,
 * 1974 (rr.3 to 6-A) and the Labour Commissioner's letter H2/4860/2020
 * with the zones' 2021 shop holiday orders under s.31(1) of the Shops Act.
 * Rule 3 still speaks of five festival holidays with 1 May optional; the
 * Act, as amended by Act 21 of 1980, fixes 1 May and four festivals, which
 * is what this page states. Left out: the 2026 list's G.O. number and exact
 * date (news reports only) and 2027 zone orders (none found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "telangana",
  name: "Telangana",
  expected: {
    lastYear: 2026,
    lastNotified: "early December 2025",
    note: "Telangana issued its 2026 list in early December 2025; the 2027 list is likely in December.",
  },
  factory: {
    act: "Telangana Factories and Establishments (National, Festival and Other Holidays) Act, 1974",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Telangana Holidays 2027: Factory and Shop Rules",
  description:
    "Telangana factories give 8 paid holidays a year: 26 Jan, 1 May, 15 Aug, 2 Oct and 4 festivals the Labour Department notifies by 10 December. Shop rules and pay.",
  heading: "Holidays in Telangana, 2027.",
  lede: "Factories give 8 paid holidays a year: the 4 national days and 4 festivals the Joint Commissioner of Labour notifies for each zone by 10 December. The state's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Festivals notified", note: "by the Joint Commissioner of Labour", value: "By 10 Dec" },
    { label: "Working one", note: "or wages and a day off within 3 days", value: "Twice the wages" },
  ],
  updatedFrom: "Telangana's Holidays Act and Rules",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and four festivals." },
        { label: "Who picks the festivals", text: "The Joint Commissioner of Labour for each zone notifies them by 10 December for the next year, after consulting employers' and workers' organisations. An employer may swap a festival holiday for another day with the workers' consent, informing the government." },
        { label: "Statement", text: "Other establishments send the Inspector a Form I statement of the year's holidays by registered post before the year starts, display it, and keep a Form III register. These rules do not apply to factories and manufacturing establishments." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Shops Act", text: "Under section 31(1) of the Telangana Shops and Establishments Act, 1988, the Joint Commissioner of Labour for each zone notifies the paid national and festival holidays for shops and establishments every year. For 2021 the zones notified nine." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every holiday is paid, if the worker has worked at least 30 days in the 90 days before it. A worker already on paid leave gets no separate holiday wage." },
        { label: "Working a holiday", text: "The employer serves notice on the worker at least 24 hours ahead and sends a copy to the Inspector. The worker chooses twice the wages, or the day's wages and a substitute paid holiday on one of the three days before or after." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Telangana's 1974 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Telangana?",
      answer: "Eight a year, all paid: 26 January, 1 May, 15 August, 2 October and four festivals notified for the zone by the Joint Commissioner of Labour. Shops follow their own zone notification under the Shops Act.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "With 24 hours' notice the employer can ask them to work. The worker then chooses twice the day's wages, or the day's wages and a substitute paid holiday within three days either side.",
    },
    {
      question: "Is Telangana's 2027 holiday list out?",
      answer: "Not on 1 December 2026. The 2026 list for government offices came in early December 2025, and the festival holidays for factories are due from each zone by 10 December.",
    },
  ],
  sourceIds: ["tg-hol-act-1974", "tg-hol-rules-1974", "tg-hol-shops-2021", "osh-code-2020"],
  sources: [
    {
      id: "tg-hol-act-1974",
      title: "Telangana Factories and Establishments (National, Festival and Other Holidays) Act, 1974, adapted by G.O.Ms.No.8 of 2016 (section 3: holidays; section 4: statement; section 5: wages and work on a holiday)",
      number: "Act No. 32 of 1974",
      date: "1974-08-28",
      authority: "Labour Department, Government of Telangana",
      url: "https://labour.telangana.gov.in/content/ActsRules/Act_32_of_1974.pdf",
    },
    {
      id: "tg-hol-rules-1974",
      title: "Telangana Factories and Establishments (National, Festival and Other Holidays) Rules, 1974 (rule 3: festivals notified by 10 December; rules 4 to 6: statement, notice, register; rule 6-A: factories)",
      number: "G.O.Ms.No. 966, Employment and Social Welfare",
      date: "1974-12-16",
      authority: "Labour Department, Government of Telangana",
      url: "https://labour.telangana.gov.in/content/ActsRules/TS_National_Festivals_other_holidays_rules_1974.pdf",
    },
    {
      id: "tg-hol-shops-2021",
      title: "Telangana Shops and Establishments Act, 1988, section 31: national, festival and other holidays notified by the Joint Commissioners of Labour for 2021",
      number: "Lr. No. H2/4860/2020",
      date: "2020-12-16",
      authority: "Commissioner of Labour, Telangana",
      url: "https://labour.telangana.gov.in/content/cos/CamScanner%2012-17-2020%2013.41.30.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "8 a year: 4 national, 4 festival" },
  checked: "2026-12-01",
};
