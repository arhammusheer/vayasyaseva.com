import type { HolidayStateDetail } from "../types";

/**
 * Maharashtra, read on 1 Dec 2026 against the Maharashtra Shops and
 * Establishments (Regulation of Employment and Conditions of Service) Act,
 * 2017 (Gazette English translation; ss.1(3), 2(4) and 18(7)). Maharashtra
 * has no festival holidays Act for factories, and s.2(4) leaves out
 * establishments the Factories Act, 1948 applies to, so `factory` describes
 * the Shops Act. Left out: Bill 89 of 2025 raising the Act's threshold to
 * 20 workers (enactment not confirmed), standing orders for factories
 * (secondary copy only), and the 2026 list's exact date and number (news
 * reports only).
 */
export const holidayState: HolidayStateDetail = {
  slug: "maharashtra",
  name: "Maharashtra",
  expected: {
    lastYear: 2026,
    lastNotified: "December 2025",
    note: "Maharashtra issued its 2026 list in December 2025; the 2027 list is likely in December.",
  },
  factory: {
    act: "Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-and-substitute",
  },
  title: "Maharashtra Holidays 2027: Shop and Office Rules",
  description:
    "Maharashtra shops and establishments give 8 paid holidays a year: 26 Jan, 1 May, 15 Aug, 2 Oct and 4 agreed ones. Working one earns double pay and a day off.",
  heading: "Holidays in Maharashtra, 2027.",
  lede: "Shops, offices and other establishments with 10 or more workers give 8 paid festival holidays a year: 4 fixed days and 4 agreed with the workers before the year starts. The state's 2027 list for its offices is not out yet.",
  glance: [
    { label: "Paid festival holidays", note: "a year, Shops Act", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Agreed with workers", note: "before the year starts", value: "4" },
    { label: "Working one", note: "and another day off", value: "Double pay" },
  ],
  updatedFrom: "Maharashtra's Shops and Establishments Act",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "How many", text: "Eight paid festival holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and four more agreed between the employer and the workers to suit the business, before the year begins." },
        { label: "Who it covers", text: "Shops, offices, warehouses, hotels, restaurants and other establishments with 10 or more workers. Central and state government offices, local authorities, the Reserve Bank of India and the other bodies the Act lists are outside it." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "No separate Act", text: "Maharashtra has no separate festival holidays Act for factories. The Shops Act leaves out establishments to which the Factories Act, 1948 applies, so its eight holidays are for shops and other establishments." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each of the eight holidays is paid at the daily average of the worker's wages, without overtime, for the month the holiday falls in." },
        { label: "Working a holiday", text: "The employer may ask workers to work on any of the eight days. They then get double the daily average wage and also another day off." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Maharashtra's Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a shop or office give in Maharashtra?",
      answer: "Eight paid festival holidays a year, where it has 10 or more workers: 26 January, 1 May, 15 August, 2 October and four more agreed with the workers before the year starts.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker gets double the daily average wage for the day and another day off as well. Both, not one or the other.",
    },
    {
      question: "Is Maharashtra's 2027 holiday list out?",
      answer: "Not on 1 December 2026. The government's list is for its own offices; shops and establishments fix their four agreed holidays themselves before the year starts.",
    },
  ],
  sourceIds: ["mh-hol-se-act-2017", "osh-code-2020"],
  sources: [
    {
      id: "mh-hol-se-act-2017",
      title: "Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017 (section 1(3): 10 or more workers; section 2(4): establishment; section 18(7): eight paid festival holidays) (English translation, Maharashtra Government Gazette)",
      number: "Mah. Act No. LXI of 2017",
      date: "2017-09-07",
      authority: "Law and Judiciary Department, Government of Maharashtra",
      url: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2025/02/202502111130271647.pdf",
    },
  ],
  hub: { list: "Expected December", factory: "Shops: 8 a year, 4 fixed, 4 agreed" },
  checked: "2026-12-01",
};
