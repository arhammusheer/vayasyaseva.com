import type { HolidayStateDetail } from "../types";

/**
 * Maharashtra, read on 1 Dec 2026 against the Maharashtra Shops and
 * Establishments (Regulation of Employment and Conditions of Service) Act,
 * 2017 (Gazette English translation; ss.1(3), 2(4) and 18(7)). Maharashtra
 * has no festival holidays Act for factories, and s.2(4) leaves out
 * establishments the Factories Act, 1948 applies to, so `factory` describes
 * the Shops Act. Left out: Bill 89 of 2025 raising the Act's threshold to
 * 20 workers (enactment not confirmed) and standing orders for factories
 * (secondary copy only).
 *
 * The 2026 list (2 Dec 2026) is read from the General Administration
 * Department's notification No. PHD-1125/C.R.199/Japuk (29) of 5 Dec 2025
 * in the Maharashtra Government Gazette, Extraordinary, Part I Central
 * Sub-division, No. 184 of 8 Dec 2025: the English text in the e-Gazette's
 * text copy (served only through a search form), checked against the full
 * scan of the same issue on the Raigad Collector's site, which is cited.
 * 24 public holidays, 1 April for banks only, and Bhaubeej (11 November),
 * added by a second notification of the same number and date. No change
 * to the list was found in the e-Gazette up to 31 Oct 2026. Left out: the
 * NI Act holiday of 15 Jan 2026 in the 29 municipal corporation areas then
 * voting (Sarvasu-1125/P.No.229/JPUK (29), 6 Jan 2026, as TeamLease
 * reports it), a local holiday. Every date
 * agrees with Keka and Angel One. Left out: district local holidays (each Collector's own list).
 *
 * The 2027 list (22 Dec 2026) is read from the General Administration
 * Department's notification No. Sarvasu-1126/C.R.146/Japuk (29) of
 * 21 Dec 2026 in the Maharashtra Government Gazette, Extraordinary, Part I
 * Central Sub-division, No. 189 of 21 Dec 2026, in the Raigad Collector's
 * copy (a text PDF; the English text read, every date checked against its
 * printed weekday): 24 public holidays and 1 April for banks only. A second
 * notification of the same number and date adds Bhaubeej, 31 October, for
 * state offices, undertakings and local bodies; it cites the main one as
 * "dated 16th December, 2027", a slip for 21 December 2026. Every date
 * agrees with Pune Prime News and Pudhari (both 21 Dec 2026). The
 * notification was not on the GR portal on 22 Dec 2026.
 */
export const holidayState: HolidayStateDetail = {
  slug: "maharashtra",
  name: "Maharashtra",
  lists: {
    2027: {
      sourceId: "mh-hol-2027",
      notified: "General Administration Department notification No. Sarvasu-1126/C.R.146/Japuk (29), 21 December 2026",
      restrictedNote: "The state has no restricted holidays. A second notification of the same number and date adds Bhaubeej, 31 October, for state offices, state undertakings and local bodies. Each Collector also declares local holidays for the district.",
      holidays: [
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-19", name: "Chhatrapati Shivaji Maharaj Jayanti", kind: "public" },
        { date: "2027-03-06", name: "Mahashivratri", kind: "public" },
        { date: "2027-03-10", name: "Ramzan-Id (Id-ul-Fitr)", kind: "public" },
        { date: "2027-03-22", name: "Holi (second day)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-01", name: "Closing of bank accounts for the year", kind: "bank" },
        { date: "2027-04-07", name: "Gudhi Padwa", kind: "public" },
        { date: "2027-04-14", name: "Dr Babasaheb Ambedkar Jayanti", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Janmakalyanak", kind: "public" },
        { date: "2027-05-01", name: "Maharashtra Din", kind: "public" },
        { date: "2027-05-17", name: "Bakri Id (Id-uz-Zuha)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Pournima", kind: "public" },
        { date: "2027-06-16", name: "Moharum", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Parsi New Year (Shahenshahi)", kind: "public" },
        { date: "2027-08-15", name: "Id-e-Milad", kind: "public" },
        { date: "2027-09-04", name: "Ganesh Chaturthi", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2027-10-09", name: "Dasara", kind: "public" },
        { date: "2027-10-29", name: "Diwali Amavasya (Laxmi Pujan)", kind: "public" },
        { date: "2027-10-30", name: "Diwali (Bali Pratipada)", kind: "public" },
        { date: "2027-10-31", name: "Bhaubeej", kind: "public" },
        { date: "2027-11-14", name: "Guru Nanak Jayanti", kind: "public" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "Pune Prime News", url: "https://puneprimenews.com/pune/pune-district/maharashtra-public-holidays-2027-government-of-maharashtra-announces-public-holidays-for-2027-see-the-complete-list/", date: "2026-12-21", agrees: "all 24 public holidays and 1 April for banks" },
        { publisher: "Pudhari", url: "https://pudhari.news/maharashtra/marathwada/nanded/2027-public-holidays-calendar-announced-24-holidays-as80", date: "2026-12-21", agrees: "all 24 public holidays and 1 April for banks" },
      ],
    },
    2026: {
      sourceId: "mh-hol-2026",
      notified: "General Administration Department notification No. PHD-1125/C.R.199/Japuk (29), 5 December 2025",
      restrictedNote: "The state has no restricted holidays. A second notification of the same number and date adds Bhaubeej, 11 November, for state offices, state undertakings and local bodies. Each Collector also declares local holidays for the district.",
      holidays: [
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-15", name: "Mahashivratri", kind: "public" },
        { date: "2026-02-19", name: "Chhatrapati Shivaji Maharaj Jayanti", kind: "public" },
        { date: "2026-03-03", name: "Holi (second day)", kind: "public" },
        { date: "2026-03-19", name: "Gudhi Padwa", kind: "public" },
        { date: "2026-03-21", name: "Ramzan-Id (Id-ul-Fitr)", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Janmakalyanak", kind: "public" },
        { date: "2026-04-01", name: "Closing of bank accounts for the year", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-14", name: "Dr Babasaheb Ambedkar Jayanti", kind: "public" },
        { date: "2026-05-01", name: "Maharashtra Din", kind: "public" },
        { date: "2026-05-01", name: "Buddha Pournima", kind: "public" },
        { date: "2026-05-28", name: "Bakri Id (Id-uz-Zuha)", kind: "public" },
        { date: "2026-06-26", name: "Moharum", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-15", name: "Parsi New Year (Shahenshahi)", kind: "public" },
        { date: "2026-08-26", name: "Id-e-Milad", kind: "public" },
        { date: "2026-09-14", name: "Ganesh Chaturthi", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2026-10-20", name: "Dasara", kind: "public" },
        { date: "2026-11-08", name: "Diwali Amavasya (Laxmi Pujan)", kind: "public" },
        { date: "2026-11-10", name: "Diwali (Bali Pratipada)", kind: "public" },
        { date: "2026-11-11", name: "Bhaubeej", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak Jayanti", kind: "public" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/maharashtra", agrees: "all 24 public holidays, 1 April for banks, Bhaubeej and the notification number" },
        { publisher: "Angel One", url: "https://www.angelone.in/news/economy/maharashtra-government-announces-2026-public-holiday-calendar", date: "2025-12-12", agrees: "all 24 public holidays, Bhaubeej and 1 April for banks" },
      ],
    },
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
  lede: "Shops, offices and other establishments with 10 or more workers give 8 paid festival holidays a year: 4 fixed days and 4 agreed with the workers before the year starts. The state's 2027 list for its offices has 24 public holidays and Bhaubeej, notified on 21 December 2026.",
  glance: [
    { label: "Paid festival holidays", note: "a year, Shops Act", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Agreed with workers", note: "before the year starts", value: "4" },
    { label: "Working one", note: "and another day off", value: "Double pay" },
  ],
  updatedFrom: "Maharashtra's 2027 and 2026 notifications and its Shops and Establishments Act",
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
      answer: "Yes. The General Administration Department notified it on 21 December 2026: 24 public holidays, 1 April for banks only, and Bhaubeej on 31 October for state offices. The government's list is for its own offices; shops and establishments fix their four agreed holidays themselves before the year starts.",
    },
  ],
  sourceIds: ["mh-hol-se-act-2017", "mh-hol-2027", "mh-hol-2026", "osh-code-2020"],
  sources: [
    {
      id: "mh-hol-se-act-2017",
      title: "Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017 (section 1(3): 10 or more workers; section 2(4): establishment; section 18(7): eight paid festival holidays) (English translation, Maharashtra Government Gazette)",
      number: "Mah. Act No. LXI of 2017",
      date: "2017-09-07",
      authority: "Law and Judiciary Department, Government of Maharashtra",
      url: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2025/02/202502111130271647.pdf",
    },
    {
      id: "mh-hol-2027",
      title: "Public Holidays, 2027, under section 25 of the Negotiable Instruments Act, 1881, with the additional holiday for Bhaubeej (Maharashtra Government Gazette, Extraordinary, Part I Central Sub-division, No. 189, 21 December 2026; the Raigad Collector's copy)",
      number: "No. Sarvasu-1126/C.R.146/Japuk (29)",
      date: "2026-12-21",
      authority: "General Administration Department, Government of Maharashtra",
      url: "https://cdn.s3waas.gov.in/s344c4c17332cace2124a1a836d9fc4b6f/uploads/2026/12/17978479067077.pdf",
    },
    {
      id: "mh-hol-2026",
      title: "Public Holidays, 2026, under section 25 of the Negotiable Instruments Act, 1881, with the additional holiday for Bhaubeej (Maharashtra Government Gazette, Extraordinary, Part I Central Sub-division, No. 184, 8 December 2025; the Raigad Collector's copy)",
      number: "No. PHD-1125/C.R.199/Japuk (29)",
      date: "2025-12-05",
      authority: "General Administration Department, Government of Maharashtra",
      url: "https://cdn.s3waas.gov.in/s344c4c17332cace2124a1a836d9fc4b6f/uploads/2025/12/17671002949025.pdf",
    },
  ],
  hub: { list: "25 holidays, notified 21 Dec 2026", factory: "Shops: 8 a year, 4 fixed, 4 agreed" },
  checked: "2026-12-22",
};
