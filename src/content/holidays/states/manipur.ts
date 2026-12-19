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
 * (a Sunday, as the table states).
 *
 * The 2027 list is GAD notification No. LIB-101/1/2022-GAD-GAD (Part 1) of
 * 22 Oct 2026, read on 19 Dec 2026 in the Manipur Gazette Extraordinary
 * No. 243 of 27 Oct 2026 (7 pages, text layer), from the state e-Gazette
 * (egazettemanipur.mn.gov.in). That host is new to this page: the 2026
 * order came from manipur.gov.in, which had no 2027 copy. Annexure I has 29
 * general holidays, Imoinu (19 January) and Gaan-Ngai (20 January) now
 * separate days; Annexure II has 35 restricted, of which an employee may
 * take two; Annexure III has 22 days under the Negotiable Instruments Act,
 * every one a general holiday too except 1 April, shown as a bank row.
 * Para 3 lets the hill districts and the Manipur Bhawans swap Sl. 16 of
 * Annexure I, Kang (Rathajatra), for a local holiday with approval by
 * 31 January 2027 and keep Kang as a restricted holiday. Independence Day
 * and Milad-un-Nabi share 15 August (a Sunday), one row as notified. Every
 * printed weekday agrees with the calendar. SarkariJobs agrees with all 29
 * general, 35 restricted and 22 Negotiable Instruments Act days; factoHR
 * with the 29 general holidays and 1 April (it does not list the
 * restricted). TeamLease RegTech gives the counts only, and AscentHR's post
 * could not be read (it blocks automated fetches).
 */
export const holidayState: HolidayStateDetail = {
  slug: "manipur",
  name: "Manipur",
  lists: {
    2027: {
      sourceId: "mn-hol-2027",
      notified: "General Administration Department notification No. LIB-101/1/2022-GAD-GAD (Part 1), 22 October 2026",
      restrictedNote:
        "An employee may take two of the 35 restricted holidays. Annexure III makes 22 of the days public holidays under the Negotiable Instruments Act, all of them general holidays too except 1 April, which closes banks only. The hill districts and the Manipur Bhawans may swap Kang (Rathajatra) for a local holiday with the government's approval by 31 January 2027, and keep Kang as a restricted holiday. Islamic festival dates depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "public" },
        { date: "2027-01-09", name: "Death Anniversary of Maharaja Gambhir Singh", kind: "public" },
        { date: "2027-01-14", name: "Uttarayan / Makar Sankranti", kind: "restricted" },
        { date: "2027-01-19", name: "Imoinu", kind: "public" },
        { date: "2027-01-20", name: "Gaan-Ngai", kind: "public" },
        { date: "2027-01-23", name: "Netaji's Birthday", kind: "restricted" },
        { date: "2027-01-24", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Saraswati Puja", kind: "restricted" },
        { date: "2027-02-15", name: "Lui-Ngai-Ni", kind: "public" },
        { date: "2027-02-20", name: "Zomi Namni", kind: "restricted" },
        { date: "2027-02-25", name: "Players' Day", kind: "restricted" },
        { date: "2027-03-05", name: "Jamat-ul-Vida", kind: "restricted" },
        { date: "2027-03-07", name: "Shivaratri / Shab-e-Qadr", kind: "restricted" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-22", name: "Yaoshang (Doljatra)", kind: "public" },
        { date: "2027-03-23", name: "Yaoshang (second day)", kind: "public" },
        { date: "2027-03-25", name: "Yaosang (fourth day)", kind: "restricted" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-03-27", name: "Bijoy Govinda Halankar", kind: "restricted" },
        { date: "2027-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
        { date: "2027-04-05", name: "Baruni", kind: "restricted" },
        { date: "2027-04-07", name: "Sajibu Nongmapanba (Cheiraoba)", kind: "public" },
        { date: "2027-04-07", name: "Hun-Thadou Cultural Festival", kind: "restricted" },
        { date: "2027-04-11", name: "177th Death Anniversary of Maharaja Nara Singh", kind: "restricted" },
        { date: "2027-04-13", name: "Kongba Leithong Phatpa", kind: "restricted" },
        { date: "2027-04-14", name: "Cheiraoba", kind: "public" },
        { date: "2027-04-15", name: "Shilhenba", kind: "restricted" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "restricted" },
        { date: "2027-04-23", name: "Khongjom Day", kind: "public" },
        { date: "2027-05-01", name: "May Day (Labour Day)", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-06-16", name: "Muharram", kind: "restricted" },
        { date: "2027-07-05", name: "Kang (Rathajatra)", kind: "public" },
        { date: "2027-07-13", name: "Kanglen (Punarjatra)", kind: "restricted" },
        { date: "2027-07-15", name: "Harisayan", kind: "restricted" },
        { date: "2027-07-28", name: "Akheri Chahar Shumba", kind: "restricted" },
        { date: "2027-08-12", name: "Jhulon Houba", kind: "restricted" },
        { date: "2027-08-13", name: "Patriot's Day", kind: "public" },
        { date: "2027-08-15", name: "Independence Day / Milad-un-Nabi", kind: "public" },
        { date: "2027-08-17", name: "Jhulon Loiba", kind: "restricted" },
        { date: "2027-08-25", name: "Janmashtami", kind: "public" },
        { date: "2027-09-08", name: "Radha Ashtami", kind: "restricted" },
        { date: "2027-09-11", name: "Heikru Hidongba", kind: "restricted" },
        { date: "2027-09-17", name: "Tarpon Houba", kind: "restricted" },
        { date: "2027-09-30", name: "Jananeta Irawat's Birthday", kind: "public" },
        { date: "2027-09-30", name: "Tarpon Loiba", kind: "restricted" },
        { date: "2027-10-01", name: "Mera Chaoren Houba", kind: "public" },
        { date: "2027-10-02", name: "Gandhi Jayanti", kind: "public" },
        { date: "2027-10-08", name: "Durga Ashtami (Bor Numit)", kind: "public" },
        { date: "2027-10-10", name: "Kwak Jatra (Dussehra)", kind: "restricted" },
        { date: "2027-10-15", name: "Mera Houchongba", kind: "public" },
        { date: "2027-10-17", name: "Kuki Rising Day", kind: "restricted" },
        { date: "2027-10-29", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2027-10-30", name: "Chaga Ngee / Govardhan Puja", kind: "restricted" },
        { date: "2027-10-31", name: "Ningol Chakkouba", kind: "public" },
        { date: "2027-11-01", name: "Kut", kind: "public" },
        { date: "2027-11-06", name: "Gosta Ashtami", kind: "restricted" },
        { date: "2027-11-14", name: "Guru Nanak's Birthday / Mera Waphukpa", kind: "restricted" },
        { date: "2027-12-12", name: "Nupi Lal", kind: "public" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
        { date: "2027-12-26", name: "Post Christmas", kind: "restricted" },
        { date: "2027-12-31", name: "New Year's Eve", kind: "restricted" },
      ],
      secondary: [
        { publisher: "SarkariJobs", url: "https://www.sarkarijobs.com/government-holidays/india-2027/manipur/", date: "2026-12-13", agrees: "all 29 general holidays, the 35 restricted and the 22 Negotiable Instruments Act days" },
        { publisher: "factoHR", url: "https://factohr.com/holiday-list-in-india/manipur", date: "2026-12-14", agrees: "all 29 general holidays and the 1 April bank closing" },
      ],
    },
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
  factory: {
    act: "Manipur Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2021",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "none",
  },
  title: "Manipur Holiday List 2027: 29 Holidays, Shop Rules",
  description:
    "Manipur's 2027 list: 29 general and 35 restricted holidays, Imoinu and Gaan-Ngai among them. Shops with 10 or more workers give 8 paid festival holidays.",
  heading: "Holidays in Manipur, 2027.",
  lede: "The state's 2027 list closes its offices on 29 general holidays, Imoinu and Gaan-Ngai among them, with 35 restricted ones. Shops and establishments with ten or more workers follow a different rule: eight paid festival holidays a year, Republic Day, Independence Day, Gandhi Jayanti and five festivals agreed with the workers before the year begins.",
  glance: [
    { label: "General holidays in 2027", note: "state offices", value: "29", key: true },
    { label: "Shop festival holidays", note: "a year, with wages, 10 or more workers", value: "8" },
    { label: "Fixed days", note: "Republic Day, Independence Day, Gandhi Jayanti", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Other five", note: "agreed between employer and workers", value: "Before the year" },
  ],
  updatedFrom: "Manipur's 2027 and 2026 holiday orders and its Shops and Establishments Act, 2021",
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
      question: "How many government holidays are there in Manipur in 2027?",
      answer: "29 general holidays, Imoinu on 19 January and Gaan-Ngai on 20 January among them, and 35 restricted holidays, of which an employee may take two. The General Administration Department notified them on 22 October 2026, in the Manipur Gazette of 27 October. The list closes state government offices; shops follow the eight festival holidays above, and Manipur has no holidays Act for factories.",
    },
  ],
  sourceIds: ["mn-hol-2027", "mn-hol-2026", "mn-shops-act-2021", "osh-code-2020"],
  sources: [
    {
      id: "mn-hol-2027",
      title: "List of general, restricted and public holidays for 2027 (Annexure I: 29 general holidays; Annexure II: 35 restricted; Annexure III: 22 public holidays under the Negotiable Instruments Act), Manipur Gazette Extraordinary No. 243 of 27 October 2026 (the state e-Gazette's copy)",
      number: "No. LIB-101/1/2022-GAD-GAD (Part 1)",
      date: "2026-10-22",
      authority: "General Administration Department, Government of Manipur",
      url: "https://egazettemanipur.mn.gov.in/OPENFILE1.aspx?ID=243%2FEG%2F2026-27%2F27-10-2026+%28E.G.%29+&etype=SPECIAL",
    },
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
  hub: { list: "29 holidays, notified 22 Oct 2026", factory: "8 a year in shops: 3 national, 5 festival" },
  checked: "2026-12-19",
};
