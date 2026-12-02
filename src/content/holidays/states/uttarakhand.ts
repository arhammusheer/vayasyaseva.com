import type { HolidayStateDetail } from "../types";

/**
 * Uttarakhand, read on 1 Dec 2026. Factories: the U.P. Industrial
 * Establishments (National Holidays) Act, 1961, which continues in
 * Uttarakhand, and its Rules of 1965 (the sources on the Uttar Pradesh page).
 * Shops: the Uttarakhand Shops and Establishments Act, 2017 (Act 3 of 2018),
 * s.11(6), read in the Hindi Gazette of 5 Jan 2018 (eight paid festival
 * holidays: the three national days and five agreed before the year) and in
 * the English copy, which names 1 May as well; both copies are PRS's.
 *
 * No 2027 list had been notified on 2 Dec 2026 (rechecked that day). The
 * 2026 list (General Administration Department, 24 Dec 2025) is left out:
 * searched again on 2 Dec 2026, its only copies online are on compliance
 * publishers' sites (comply360.in), none on a government host, and the two
 * reference numbers those sites give disagree. No government page that
 * lists the yearly notification was found, so there is no listing to watch.
 * Also left out: the shop threshold change in Act 6 of 2026, and any rule
 * for shop workers who work on a festival holiday (none found in s.11).
 */
export const holidayState: HolidayStateDetail = {
  slug: "uttarakhand",
  name: "Uttarakhand",
  lists: {},
  expected: {
    lastNotified: "24 December 2025",
    note: "Uttarakhand notified its 2026 list on 24 December 2025. The 2027 list had not been notified on 2 December 2026.",
  },
  factory: {
    act: "UP Industrial Establishments (National Holidays) Act, 1961",
    national: 3,
    festival: 0,
    total: 3,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Uttarakhand Holidays 2027: Factory and Shop Rules",
  description:
    "Uttarakhand factories give 3 paid national holidays, 26 Jan, 15 Aug and 2 Oct, under UP's 1961 Act; shops give 8 paid festival holidays. Pay for working one.",
  heading: "Holidays in Uttarakhand, 2027.",
  lede: "Factories give three paid national holidays a year: 26 January, 15 August and 2 October. Shops and establishments give eight paid festival holidays, five of them agreed with the workers. The state's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "3", key: true },
    { label: "Fixed days", note: "Republic Day, Independence Day, Gandhi Jayanti", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Shop festival holidays", note: "a year, with wages", value: "8" },
    { label: "Working one", note: "in a factory; or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "the UP National Holidays Act, as in force in Uttarakhand, and Uttarakhand's Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Three paid national holidays a year: 26 January, 15 August and 2 October. Uttarakhand's factories still follow Uttar Pradesh's Act of 1961, which adds no festival holidays." },
        { label: "Calling workers in", text: "Where work is needed on a national holiday, give the workers at least three days' notice, take each worker's choice of pay in writing and send the Inspector Form I. Keep a register in Form II." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Eight festival holidays", text: "Every worker gets eight paid festival holidays a calendar year: Independence Day, Republic Day, Gandhi Jayanti and five more agreed between the employer and the workers before the year begins." },
        { label: "1 May", text: "That is the Hindi text published in the Gazette. The English copy of the Act also names 1 May among the fixed days." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each national holiday in a factory is paid. A worker paid by the day gets the average of the 12 full working days before it; a piece-rated worker, the average of the six weeks before it." },
        { label: "Working a holiday", text: "In a factory the worker chooses twice the wages, or the day's wages and a paid substitute holiday." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. The 1961 Act and the Shops Act still apply." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Uttarakhand?",
      answer: "Three paid national holidays a year: 26 January, 15 August and 2 October, under Uttar Pradesh's 1961 Act, which still applies in Uttarakhand. Shops and establishments give eight paid festival holidays under the Shops Act.",
    },
    {
      question: "What if a factory worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a paid substitute holiday. The employer gives three days' notice and tells the Inspector in Form I.",
    },
    {
      question: "Is Uttarakhand's 2027 holiday list out?",
      answer: "Not on 2 December 2026. The 2026 list came on 24 December 2025. Factory and shop holidays do not wait for it: they come from the Acts.",
    },
  ],
  sourceIds: ["up-hol-act-1961", "up-hol-rules-1965", "uk-hol-shops-act-hi", "uk-hol-shops-act-en", "osh-code-2020"],
  sources: [
    {
      id: "uk-hol-shops-act-hi",
      title: "Uttarakhand Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017, Hindi text in the Uttarakhand Gazette (section 11(6): eight paid festival holidays), with Act 6 of 2026 (PRS Legislative Research's copy of the Gazette)",
      number: "Uttarakhand Act No. 03 of 2018",
      date: "2018-01-05",
      authority: "Legislative and Parliamentary Affairs Department, Government of Uttarakhand",
      url: "https://prsindia.org/files/bills_acts/acts_states/uttarakhand/2017/Act3of2017UK.pdf",
    },
    {
      id: "uk-hol-shops-act-en",
      title: "Uttarakhand Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017, English text (section 11(6): festival holidays) (PRS Legislative Research's copy)",
      number: "Uttarakhand Act No. 03 of 2018",
      date: "2018-01-05",
      authority: "Legislative and Parliamentary Affairs Department, Government of Uttarakhand",
      url: "https://prsindia.org/files/bills_acts/acts_states/uttarakhand/2018/Act%203%20of%202018%20UKD.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "3 a year: national days only" },
  checked: "2026-12-02",
};
