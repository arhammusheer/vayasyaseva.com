import type { HolidayStateDetail } from "../types";

/**
 * Madhya Pradesh, read on 2 Dec 2026 against the M.P. Industrial Employment
 * (Standing Orders) Act, 1961 (s.2(1)(a): undertakings with more than 50
 * employees; s.5: standard standing orders; Schedule item VI: holidays), in
 * the MP Code copy, as amended by the Amendment Act, 2014 (Act 22 of 2014,
 * M.P. Gazette Extraordinary of 30 Dec 2014: "more than twenty" becomes
 * "more than fifty", micro industries excluded), and the M.P. Industrial
 * Employment (Standing Orders) Rules, 1963 (standard standing orders 8-A,
 * inserted in 1975: three national and five festival holidays with full
 * wages; 8-B, inserted in 1981: wages for the holiday, for the work done and
 * one day's additional wages for working one), both in the Labour
 * Department's document copies (scans, read by OCR). The M.P. Shops and
 * Establishments Act, 1958 (MP Code copy) gives weekly holidays only
 * (ss.13, 18, 23).
 *
 * workRule is "none" only because HolidayWorkRule has no value for
 * standing order 8-B (three days' wages in all: the holiday's, the work's
 * and one more day's); "double" would understate it. The rule is stated in
 * full under Pay.
 *
 * No list is carried: the 2027 list had not been notified on 2 Dec 2026, and
 * the government's copies of the 2026 list (General Administration
 * Department and M.P. Gazette sites) did not respond from outside India on
 * 2 Dec 2026. The 2026 list's December 2025 date is from news reports.
 *
 * Left out: the draft M.P. Industrial Relations Rules, 2026 (Labour
 * Department, 5 Jan 2026), which would replace the 1963 Rules; not final.
 */
export const holidayState: HolidayStateDetail = {
  slug: "madhya-pradesh",
  name: "Madhya Pradesh",
  lists: {},
  expected: {
    lastNotified: "December 2025",
    note: "Madhya Pradesh notified its 2026 list in December 2025. The 2027 list had not been notified on 2 December 2026.",
  },
  factory: {
    act: "Madhya Pradesh Industrial Employment (Standing Orders) Act, 1961",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "none",
  },
  title: "Madhya Pradesh Holidays 2027: Factory and Shop Rules",
  description:
    "Madhya Pradesh units with over 50 employees give 8 paid holidays: 26 Jan, 15 Aug, 2 Oct and 5 festivals. Working one earns three days' wages for the day.",
  heading: "Holidays in Madhya Pradesh, 2027.",
  lede: "Undertakings with more than 50 employees give eight paid holidays a year under the state's standard standing orders: 26 January, 15 August, 2 October and five festivals the employer fixes with the workers' representatives. The state's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Paid holidays", note: "a year, more than 50 employees", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 15 Aug, 2 Oct", value: "3" },
    { label: "Festivals", note: "fixed with the workers' representatives", value: "5" },
    { label: "Working one", note: "the holiday's, the work's and one more", value: "3 days' wages" },
  ],
  updatedFrom: "Madhya Pradesh's Standing Orders Act, 1961 and Rules, 1963",
  rules: [
    {
      heading: "Factories and other undertakings",
      rows: [
        { label: "How many", text: "Three national holidays, Republic Day, Independence Day and Gandhi Jayanti, and five festival holidays a year, all with full wages, under standard standing order 8-A." },
        { label: "Who picks the festivals", text: "The employer fixes the five festivals in consultation with the employees' representatives and pastes a notice of the days on the notice board." },
        { label: "Who is covered", text: "Undertakings with more than 50 employees, since 30 December 2014 (more than 20 before), other than micro industries, Central Government and railway undertakings, mines and oilfields." },
        { label: "Better terms", text: "A contract, agreement, settlement or award that gives more is not affected." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Weekly holidays only", text: "The M.P. Shops and Establishments Act, 1958 gives a weekly holiday but no national or festival holidays. A shop or establishment gets the eight holidays only where the 1961 Act and its standing orders apply to it." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Who is paid", text: "Only employees who work on the day before or the day after a holiday are entitled to it." },
        { label: "Working a holiday", text: "An employee required to work on a national or festival holiday gets the holiday's wages, wages for the work done and one day's additional wages." },
        { label: "Monthly-rated staff", text: "Where the holiday is substituted under the factories law, or falls on the employee's weekly rest day, a monthly-rated employee gets an extra day's wages at the ordinary rate." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Madhya Pradesh's 1961 Act and its standing orders still apply; draft rules under the Industrial Relations Code would replace the 1963 Rules." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Madhya Pradesh?",
      answer: "Eight paid holidays a year where the undertaking has more than 50 employees: Republic Day, Independence Day, Gandhi Jayanti and five festivals the employer fixes with the workers' representatives.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "The worker gets the holiday's wages, wages for the work done and one day's additional wages: three days' wages for the day.",
    },
    {
      question: "Is Madhya Pradesh's 2027 holiday list out?",
      answer: "Not on 2 December 2026. The 2026 list came in December 2025. The eight standing-order holidays do not wait for it: the employer fixes the five festivals and puts them on the notice board.",
    },
  ],
  sourceIds: ["mp-hol-so-act-1961", "mp-hol-so-amend-2014", "mp-hol-so-rules-1963", "mp-hol-shops-act-1958", "osh-code-2020"],
  sources: [
    {
      id: "mp-hol-so-act-1961",
      title: "M.P. Industrial Employment (Standing Orders) Act, 1961 (section 2: application; section 5: standard standing orders; Schedule item VI: holidays)",
      number: "M.P. Act 26 of 1961",
      date: "1961-11-23",
      authority: "Government of Madhya Pradesh (MP Code)",
      url: "https://code.mp.gov.in/WriteReadData/Pdf/Act_1961_0026_Pdf_F596_English.pdf",
    },
    {
      id: "mp-hol-so-amend-2014",
      title: "M.P. Industrial Employment (Standing Orders) Amendment Act, 2014 (the Act for undertakings with more than 50 employees; micro industries excluded)",
      number: "M.P. Act 22 of 2014",
      date: "2014-12-30",
      authority: "Labour Department, Government of Madhya Pradesh",
      url: "https://labour.mponline.gov.in/portal/services/ImageShow.aspx?src=L1FMX1NocmFtL0RNUy9OSUMvQWN0cyAmIFJ1bGVzMjAzLnBkZg==",
    },
    {
      id: "mp-hol-so-rules-1963",
      title: "M.P. Industrial Employment (Standing Orders) Rules, 1963 (standard standing order 8-A: three national and five festival holidays; 8-B: pay for working one)",
      number: "Notification No. 9556-9727-XVI",
      date: "1962-12-26",
      authority: "Labour Department, Government of Madhya Pradesh",
      url: "https://labour.mponline.gov.in/portal/services/ImageShow.aspx?src=L1FMX1NocmFtL0RNUy9OSUMvQWN0cyAmIFJ1bGVzMTE0LnBkZg==",
    },
    {
      id: "mp-hol-shops-act-1958",
      title: "M.P. Shops and Establishments Act, 1958 (sections 13, 18 and 23: weekly holidays; no national or festival holidays)",
      number: "M.P. Act 25 of 1958",
      date: "1958-09-20",
      authority: "Government of Madhya Pradesh (MP Code)",
      url: "https://code.mp.gov.in/WriteReadData/Pdf/Act_1958_0025_Pdf_F119_English.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "8 a year: 3 national, 5 festival" },
  checked: "2026-12-09",
};
