import type { HolidayStateDetail } from "../types";

/**
 * Manipur, read on 2 Dec 2026 against the Manipur Shops and Establishments
 * (Regulation of Employment and Conditions of Service) Act, 2021 (Manipur
 * Act 9 of 2023; ss.1(2), 2(d), 10(5), 11 and 33), in the Manipur Gazette
 * Extraordinary No. 167 of 6 Nov 2023 as the state portal hosts it. The Act
 * repealed the Shops and Establishments Act, 1972. Manipur has no Act on
 * national and festival holidays in factories, and the 2021 Act leaves
 * factory premises out. Bill No. 14 of 2026 (registration only) was read
 * and does not touch section 11.
 *
 * The 2026 list is GAD order No. LIB-101/1/2022-GAD-GAD (Part 1) of
 * 24 Nov 2025 (Annexure I: 28 general holidays; II: 35 restricted;
 * III: 21 days under the Negotiable Instruments Act), read from the signed
 * scan on manipur.gov.in. Every Annexure III day is also a general holiday
 * except 1 April, shown as a bank row. Annexure II's own footnote puts
 * Tarpon Houba on 29 September; its table, kept here, says 27 September
 * (a Sunday, as the table states). The 2027 order (22 Oct 2026, per
 * TeamLease RegTech) was not on any government site on 2 Dec 2026, so 2027
 * is left out.
 */
export const holidayState: HolidayStateDetail = {
  slug: "manipur",
  name: "Manipur",
  lists: {
    2026: {
      sourceId: "mn-hol-2026",
      notified: "General Administration Department order No. LIB-101/1/2022-GAD-GAD (Part 1), 24 November 2025",
      restrictedNote:
        "An employee may take two of the 35 restricted holidays. Annexure III makes 21 of the days public holidays under the Negotiable Instruments Act, all of them general holidays too except 1 April, which closes banks only. The hill districts may swap Kang (Rathajatra) for a local holiday. Islamic festival dates depend on the moon.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day / Gaan-Ngai", kind: "public" },
        { date: "2026-01-09", name: "Death Anniversary of Maharaja Gambhir Singh", kind: "public" },
        { date: "2026-01-14", name: "Uttarayan / Makar Sankranti", kind: "restricted" },
        { date: "2026-01-23", name: "Netaji's Birthday / Saraswati Puja", kind: "restricted" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-04", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2026-02-15", name: "Lui-Ngai-Ni", kind: "public" },
        { date: "2026-02-16", name: "Shivaratri", kind: "restricted" },
        { date: "2026-02-20", name: "Zomi Namni", kind: "restricted" },
        { date: "2026-02-25", name: "Players' Day", kind: "restricted" },
        { date: "2026-03-03", name: "Yaosang (Doljatra)", kind: "public" },
        { date: "2026-03-04", name: "Yaosang (second day)", kind: "public" },
        { date: "2026-03-06", name: "Yaosang (fourth day)", kind: "restricted" },
        { date: "2026-03-08", name: "Bijoy Govinda Halankar", kind: "restricted" },
        { date: "2026-03-17", name: "Baruni / Shab-e-Qadr", kind: "restricted" },
        { date: "2026-03-19", name: "Sajibu Nongmapanba (Cheiraoba)", kind: "public" },
        { date: "2026-03-20", name: "Jamat-ul-Vida", kind: "restricted" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-25", name: "Kongba Leithong Phatpa", kind: "restricted" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "restricted" },
        { date: "2026-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-07", name: "Hun-Thadou Cultural Festival", kind: "restricted" },
        { date: "2026-04-11", name: "176th Death Anniversary of Maharaja Nara Singh", kind: "restricted" },
        { date: "2026-04-14", name: "Cheiraoba", kind: "public" },
        { date: "2026-04-15", name: "Shilhenba", kind: "restricted" },
        { date: "2026-04-23", name: "Khongjom Day", kind: "public" },
        { date: "2026-05-01", name: "May Day (Labour Day)", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "restricted" },
        { date: "2026-05-27", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2026-06-26", name: "Muharram", kind: "restricted" },
        { date: "2026-07-16", name: "Kang (Rathajatra)", kind: "public" },
        { date: "2026-07-24", name: "Kanglen (Punarjatra)", kind: "restricted" },
        { date: "2026-07-26", name: "Harisayan", kind: "restricted" },
        { date: "2026-08-12", name: "Akheri Chahar Shumba", kind: "restricted" },
        { date: "2026-08-13", name: "Patriot's Day", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-23", name: "Jhulon Houba", kind: "restricted" },
        { date: "2026-08-26", name: "Milad-un-Nabi (Id-e-Milad)", kind: "public" },
        { date: "2026-08-28", name: "Jhulon Loiba", kind: "restricted" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-19", name: "Radha Ashtami", kind: "restricted" },
        { date: "2026-09-22", name: "Heikru Hidongba", kind: "restricted" },
        { date: "2026-09-27", name: "Tarpon Houba", kind: "restricted" },
        { date: "2026-09-30", name: "Jananeta Irawat's Birthday", kind: "public" },
        { date: "2026-10-02", name: "Gandhi Jayanti", kind: "public" },
        { date: "2026-10-10", name: "Tarpon Loiba", kind: "restricted" },
        { date: "2026-10-11", name: "Mera Chaoren Houba", kind: "public" },
        { date: "2026-10-17", name: "Kuki Rising Day", kind: "restricted" },
        { date: "2026-10-19", name: "Durga Ashtami (Bor Numit)", kind: "public" },
        { date: "2026-10-21", name: "Kwak Jatra (Dussehra)", kind: "restricted" },
        { date: "2026-10-26", name: "Mera Houchongba", kind: "public" },
        { date: "2026-10-30", name: "Chaga Ngee", kind: "restricted" },
        { date: "2026-11-01", name: "Kut", kind: "public" },
        { date: "2026-11-09", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2026-11-10", name: "Govardhan Puja", kind: "restricted" },
        { date: "2026-11-11", name: "Ningol Chakkouba", kind: "public" },
        { date: "2026-11-18", name: "Gosta Ashtami", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday / Mera Waphukpa", kind: "restricted" },
        { date: "2026-12-12", name: "Nupi Lal", kind: "public" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
        { date: "2026-12-26", name: "Post Christmas", kind: "restricted" },
        { date: "2026-12-31", name: "New Year's Eve", kind: "restricted" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/manipur", agrees: "all 28 general holidays, the 35 restricted, the 21 Negotiable Instruments Act days and the order number and date" },
        { publisher: "greytHR", url: "https://www.greythr.com/wiki/acts/st-manipur/holidays/2026/", agrees: "every general and restricted date and the 1 April bank closing" },
      ],
    },
  },
  expected: {
    lastNotified: "24 November 2025",
    note: "Manipur notified its 2026 list on 24 November 2025. The 2027 order was reported as issued on 22 October 2026, but no government site carried it on 2 December 2026.",
  },
  factory: {
    act: "Manipur Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2021",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "none",
  },
  title: "Manipur Holidays 2027: Factory and Shop Rules",
  description:
    "Manipur shops and establishments with 10 or more workers give 8 paid holidays: 26 Jan, 15 Aug, 2 Oct and 5 festivals agreed before the year. 2026 list in full.",
  heading: "Holidays in Manipur, 2027.",
  lede: "Shops and establishments with ten or more workers give eight paid festival holidays a year: Republic Day, Independence Day, Gandhi Jayanti and five festivals agreed with the workers before the year begins. The state's 2027 list was not online on 2 December 2026; the 2026 list is below.",
  glance: [
    { label: "Paid festival holidays", note: "a year, shops and establishments", value: "8", key: true },
    { label: "Fixed days", note: "Republic Day, Independence Day, Gandhi Jayanti", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Other five", note: "agreed between employer and workers", value: "Before the year" },
    { label: "Covered", note: "shops and establishments", value: "10 or more workers" },
  ],
  updatedFrom: "Manipur's 2026 holiday order and its Shops and Establishments Act, 2021",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "No holidays Act", text: "Manipur has no Act giving factory workers national and festival holidays, and the 2021 Shops Act leaves factory premises out." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "How many", text: "Eight paid festival holidays a calendar year: Independence Day, Republic Day, Gandhi Jayanti and five other festival holidays." },
        { label: "Who picks the five", text: "The employer and the workers agree on them before the year begins. The Act does not list the festivals or say what happens if they cannot agree." },
        { label: "Who is covered", text: "Shops and establishments employing ten or more workers. The Act took effect from 29 June 2021 and replaced the Manipur Shops and Establishments Act, 1972." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "All eight festival holidays are paid. The weekly holiday is paid too." },
        { label: "Working a holiday", text: "The Act sets no rate for working a festival holiday. A worker made to work on a day of rest gets twice the ordinary rate of wages, and overtime is paid at twice the ordinary rate." },
        { label: "Leave besides", text: "Eight days' casual leave a year, credited quarterly, and, for a worker with 240 days' work in a year, earned leave the next year of one day for every 20 days worked." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Manipur's 2021 Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid holidays must a shop give in Manipur?",
      answer: "Eight festival holidays a year, all paid: Republic Day, Independence Day, Gandhi Jayanti and five festivals the employer and workers agree before the year begins. This applies to shops and establishments with ten or more workers.",
    },
    {
      question: "Do factories in Manipur get festival holidays by law?",
      answer: "No. Manipur has no Act on national and festival holidays for factories, and its Shops Act does not cover factory premises or establishments under the Factories Act.",
    },
    {
      question: "Is Manipur's 2027 holiday list out?",
      answer: "The 2027 order was reported as issued on 22 October 2026, but no government site carried it on 2 December 2026. The 2026 list, ordered on 24 November 2025, had 28 general holidays and 35 restricted holidays.",
    },
  ],
  sourceIds: ["mn-hol-2026", "mn-shops-act-2021", "osh-code-2020"],
  sources: [
    {
      id: "mn-hol-2026",
      title: "List of general, restricted and public holidays for 2026 (Annexure I: 28 general holidays; Annexure II: 35 restricted; Annexure III: 21 public holidays under the Negotiable Instruments Act)",
      number: "No. LIB-101/1/2022-GAD-GAD (Part 1)",
      date: "2025-11-24",
      authority: "General Administration Department, Government of Manipur",
      url: "https://manipur.gov.in/wp-content/uploads/2025/12/HolidayList2026.pdf",
    },
    {
      id: "mn-shops-act-2021",
      title: "Manipur Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2021 (section 1(2): ten or more workers; section 10(5): twice the wages for a day of rest; section 11(6): eight paid festival holidays; section 33: 1972 Act repealed), Manipur Gazette Extraordinary No. 167",
      number: "Manipur Act No. 9 of 2023",
      date: "2023-11-02",
      authority: "Law and Legislative Affairs Department, Government of Manipur",
      url: "https://manipur.gov.in/wp-content/uploads/2026/04/Manipur-Shops-and-Establishments-Regulation-of-Employment-and-Conditions-of-Service-Act-2021.pdf",
    },
  ],
  hub: { list: "Not online", factory: "8 a year in shops: 3 national, 5 festival" },
  checked: "2026-12-02",
};
