import type { HolidayStateDetail } from "../types";

/**
 * Karnataka, read on 1 Dec 2026 against the Karnataka Industrial
 * Establishments (National and Festival Holidays) Act, 1963 as amended by
 * Act 28 of 1997 (ss.2(4), 3, 3-A, 4, 5 and the Schedule; Labour
 * Department copy) and the Rules, 1964 as amended by GSR 8 of 17 Jan 1998
 * (rr.4, 5, 6, 9; forms and returns omitted). No 2027 list had been
 * notified on 1 Dec 2026; the 2026 list's date (17 Nov 2025) is from news
 * reports, its notification number left out.
 */
export const holidayState: HolidayStateDetail = {
  slug: "karnataka",
  name: "Karnataka",
  expected: {
    lastYear: 2026,
    lastNotified: "November 2025",
    note: "Karnataka notified its 2026 list in November 2025. The 2027 list had not been notified on 1 December 2026.",
  },
  factory: {
    act: "Karnataka Industrial Establishments (National and Festival Holidays) Act, 1963",
    national: 5,
    festival: 5,
    total: 10,
    compulsory: ["26 January", "1 May", "15 August", "2 October", "1 November"],
    workRule: "double-or-substitute",
  },
  title: "Karnataka Holidays 2027: Factory and Shop Rules",
  description:
    "Karnataka factories and shops give 10 paid holidays a year: 26 Jan, 1 May, 15 Aug, 2 Oct, 1 Nov and 5 festivals, shown in Kannada and English by 31 December.",
  heading: "Holidays in Karnataka, 2027.",
  lede: "Factories and shops give 10 paid holidays a year: five fixed days, 1 November among them, and five festivals the employer picks from the Act's list. The state's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Factory and shop holidays", note: "a year, with wages", value: "10", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct, 1 Nov", value: "5" },
    { label: "List displayed", note: "in Kannada and English", value: "By 31 Dec" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Karnataka's Holidays Act and Rules",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Ten paid holidays a calendar year: 26 January, 1 May, 15 August, 2 October and 1 November, and five festivals. Establishments owned or controlled by the Government of India give eight." },
        { label: "Who picks the festivals", text: "The employer picks five from the festivals in the Act's Schedule. It sends a tentative list to the union, or to the workers where there is none, who have 15 days to object. If they disagree, the Inspector decides, and that decision is final." },
        { label: "Display", text: "Put the year's holidays on the notice board in Kannada and English before 31 December, or within 30 days of starting work. Since 1998 the rules have no form or annual return for these holidays." },
        { label: "Polling day", text: "A worker on the electoral roll gets a paid holiday on polling day for Lok Sabha and Assembly elections, including by-elections." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Same Act", text: "The 1963 Act covers shops and commercial establishments under the Karnataka Shops and Commercial Establishments Act, 1961 as well as factories, so shops give the same 10 holidays." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every one of the holidays is paid. Workers paid by the day or by the piece get the daily average of their full-time wages over the 30 days before the holiday." },
        { label: "Service needed", text: "For holidays other than 26 January, 15 August, 2 October and polling day, a worker needs 30 days' service in the 90 days before the holiday. Weekly offs and leave count towards the 30." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a substitute paid holiday on another day." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Karnataka's 1963 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Karnataka?",
      answer: "Ten a year, all paid: 26 January, 1 May, 15 August, 2 October, 1 November and five festivals the employer picks from the Act's Schedule after consulting the workers. Shops and commercial establishments give the same ten.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a substitute paid holiday on another day.",
    },
    {
      question: "Is Karnataka's 2027 holiday list out?",
      answer: "Not on 1 December 2026. The 2026 list came in November 2025. The factory and shop holidays do not wait for it: the employer fixes them and displays them before 31 December.",
    },
  ],
  sourceIds: ["ka-hol-act-1963", "ka-hol-rules-1964", "osh-code-2020"],
  sources: [
    {
      id: "ka-hol-act-1963",
      title: "Karnataka Industrial Establishments (National and Festival Holidays) Act, 1963, as amended up to Act 28 of 1997 (section 3: ten holidays; section 3-A: polling day; section 5: wages; Schedule: list of festivals)",
      number: "Karnataka Act 24 of 1963",
      date: "1963-07-11",
      authority: "Labour Department, Government of Karnataka",
      url: "https://karmikaspandana.karnataka.gov.in/storage/pdf-files/circulars/festivalact.pdf",
    },
    {
      id: "ka-hol-rules-1964",
      title: "Karnataka Industrial Establishments (National and Festival Holidays) Rules, 1964, as amended by GSR 8 of 1998 (rule 4: consultation; rule 5: display in Kannada and English; rule 9: daily average wage)",
      number: "GSR 8",
      date: "1998-01-17",
      authority: "Labour Department, Government of Karnataka",
      url: "https://karmikaspandana.karnataka.gov.in/storage/pdf-files/circulars/festivalrules.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "10 a year: 5 fixed, 5 festival" },
  checked: "2026-12-01",
};
