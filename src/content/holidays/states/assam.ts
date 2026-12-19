import type { HolidayStateDetail } from "../types";

/**
 * Assam, read on 2 Dec 2026 against the Assam Shops and Establishments Act,
 * 2022 (Assam Act III of 2025, in force on publication, 21 Mar 2025; it
 * repeals the 1971 Act) in the Labour Commissioner's scan of Gazette
 * Extraordinary No. 124 (ss.1(3), 2, 17(7) and 40, read by OCR), and the
 * Amendment Act, 2026 (Assam Act XVII of 2026, Gazette Extraordinary No.
 * 513, 2 Sep 2026; Labour Department scan): "worker" becomes "employee",
 * the s.17(7) proviso's "compulsory" holiday becomes "festival", factories
 * stay outside the Act, and the new s.7 proviso applies the provisions the
 * OSH Code does not cover to establishments of ten or more employees.
 * Assam has no festival holidays Act for factories, so `factory` describes
 * the Shops Act. The Amendment Act, 2025 (Assam Act VII of 2026) changes
 * registration, not holidays, and is not cited.
 *
 * The 2026 list is the General Administration Department's notification
 * of 17 Nov 2025 (gad.assam.gov.in): 35 holidays (para 1), a half holiday
 * on Lakshmi Puja (para 2, in restrictedNote), 19 NI Act days that are all
 * office holidays too (para 3, so the only bank row is 1 April, para 3(a))
 * and 39 restricted holidays (para 5). The notification gives one name to
 * runs of days (Magh Bihu, Bohag Bihu, Durga Puja); each day carries it.
 * Left out: the GAD notification of March 2026 making Ali Aye Ligang a
 * full holiday "henceforth" (it applies from 2027), local holidays, and
 * the 1971 Act's four holidays (repealed; Simpliance still shows them).
 * Also left out, as neither was found on gad.assam.gov.in or with a
 * number: Id-ul-Zuha moved to 28 May and 9 April (polling day) made an NI
 * Act holiday, both reported by the Sentinel (March and May 2026).
 * The 2027 list was reported as notified on 16 Dec 2026 (NE Now and The
 * Sentinel: 37 holidays and 39 restricted); the General Administration
 * Department's copy was not on gad.assam.gov.in on 19 Dec 2026, so no 2027
 * rows are shown.
 */
export const holidayState: HolidayStateDetail = {
  slug: "assam",
  name: "Assam",
  lists: {
    2026: {
      sourceId: "as-hol-2026",
      notified: "General Administration Department notification e-file No. 221561/440, 17 November 2025",
      restrictedNote: "Each employee may take 2 of the 39 restricted holidays. Lakshmi Puja (25 October) is a half holiday from 1 p.m., Ali Aye Ligang is a full holiday in 11 districts, and each District Commissioner may declare one local holiday. Dates that depend on the moon may be changed by a later notification.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2026-01-05", name: "Rongker Karkli", kind: "restricted" },
        { date: "2026-01-13", name: "Uruka of Magh Bihu", kind: "restricted" },
        { date: "2026-01-14", name: "Magh Bihu & Tusu Puja", kind: "public" },
        { date: "2026-01-15", name: "Magh Bihu & Tusu Puja", kind: "public" },
        { date: "2026-01-17", name: "Silpi Divas", kind: "restricted" },
        { date: "2026-01-23", name: "Netaji's Birthday", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-01-27", name: "Gwthar Bathou San", kind: "public" },
        { date: "2026-01-27", name: "Busu Dima Festival", kind: "restricted" },
        { date: "2026-01-31", name: "Me-Dam-Me-Phi", kind: "public" },
        { date: "2026-02-01", name: "Bir Chilaray Divas", kind: "public" },
        { date: "2026-02-04", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2026-02-15", name: "Sivaratri", kind: "restricted" },
        { date: "2026-02-17", name: "Karbi-Dehal-Kachir Dom", kind: "restricted" },
        { date: "2026-02-18", name: "Ali Aye Ligang", kind: "restricted" },
        { date: "2026-03-02", name: "Khring Khring Baithow Puja", kind: "restricted" },
        { date: "2026-03-03", name: "Dol Jatra", kind: "public" },
        { date: "2026-03-17", name: "Lailatul Qadar", kind: "restricted" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-25", name: "Tora Chira Bihu", kind: "restricted" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "restricted" },
        { date: "2026-04-01", name: "Annual closing of bank accounts (nationalised banks only)", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-04", name: "Easter Saturday", kind: "restricted" },
        { date: "2026-04-14", name: "Bohag Bihu", kind: "public" },
        { date: "2026-04-15", name: "Bohag Bihu", kind: "public" },
        { date: "2026-04-15", name: "Deuri Bihu", kind: "restricted" },
        { date: "2026-04-16", name: "Bohag Bihu", kind: "public" },
        { date: "2026-04-18", name: "Tithi of Damodar Deva", kind: "public" },
        { date: "2026-04-18", name: "Birthday of Gurudev Kalicharan Brahma", kind: "restricted" },
        { date: "2026-04-21", name: "Sati Sadhini Divas", kind: "public" },
        { date: "2026-04-22", name: "Tithi of Gopal Dev", kind: "restricted" },
        { date: "2026-05-01", name: "May Day & Buddha Purnima", kind: "public" },
        { date: "2026-05-01", name: "Sati Radhika Utsav", kind: "restricted" },
        { date: "2026-05-16", name: "Tithi of Hari Dev", kind: "restricted" },
        { date: "2026-05-23", name: "Birthday of Sri Sri Krishnaguru", kind: "restricted" },
        { date: "2026-05-24", name: "Motak Roja Swargadeo Sarbananda Singha Divas", kind: "restricted" },
        { date: "2026-05-27", name: "Id-ul-Zuha", kind: "public" },
        { date: "2026-05-31", name: "Baikhowa Festival", kind: "restricted" },
        { date: "2026-06-01", name: "Janmotsav of Sri Sri Madhabdeva", kind: "public" },
        { date: "2026-06-20", name: "Death Anniversary of Bishnu Prasad Rabha", kind: "restricted" },
        { date: "2026-06-30", name: "Hul Divas", kind: "restricted" },
        { date: "2026-07-13", name: "Birthday of Nepali Poet Bhanu Bhakta Acharya", kind: "restricted" },
        { date: "2026-08-13", name: "Death Anniversary of Bir Tikendrajit", kind: "restricted" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Fateha-e-Dwaz-Daham", kind: "restricted" },
        { date: "2026-09-01", name: "Tirubhav Tithi of Sri Sri Madhabdeva", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-12", name: "Tirubhav Tithi of Srimanta Sankardeva", kind: "public" },
        { date: "2026-09-15", name: "Nau Khai Festival", kind: "restricted" },
        { date: "2026-09-16", name: "Birthday of Sri Sri Thakur Anukul Chandra", kind: "restricted" },
        { date: "2026-09-21", name: "Janmotsav of Srimanta Sankardeva", kind: "public" },
        { date: "2026-09-22", name: "Karam Puja", kind: "public" },
        { date: "2026-10-02", name: "Birthday of Mahatma Gandhi", kind: "public" },
        { date: "2026-10-18", name: "Kati Bihu & Durga Puja", kind: "public" },
        { date: "2026-10-19", name: "Durga Puja & Vijaya Dashomi", kind: "public" },
        { date: "2026-10-20", name: "Durga Puja & Vijaya Dashomi", kind: "public" },
        { date: "2026-10-21", name: "Durga Puja & Vijaya Dashomi", kind: "public" },
        { date: "2026-11-01", name: "Kuki Chavang Kut", kind: "restricted" },
        { date: "2026-11-07", name: "Wangala Festival", kind: "restricted" },
        { date: "2026-11-08", name: "Kali Puja & Diwali", kind: "public" },
        { date: "2026-11-11", name: "Bhatri Dwitiya", kind: "public" },
        { date: "2026-11-11", name: "Abhibhav Tithi of Sri Sri Bhubaneswar Sadhu Thakur", kind: "restricted" },
        { date: "2026-11-15", name: "Chhath Puja", kind: "public" },
        { date: "2026-11-19", name: "Bir Raghav Moran Divas", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday & Lachit Divas", kind: "public" },
        { date: "2026-11-24", name: "Death Anniversary of Guru Teg Bahadur Ji", kind: "restricted" },
        { date: "2026-12-02", name: "Asom Divas (Su-Ka-Pha Divas)", kind: "public" },
        { date: "2026-12-05", name: "Sikpui Ruoi (Harvest Festival of the Hmar Community)", kind: "restricted" },
        { date: "2026-12-10", name: "Martyrs' Day", kind: "restricted" },
        { date: "2026-12-19", name: "Death Anniversary of Shree Shree Aniruddhadev", kind: "restricted" },
        { date: "2026-12-22", name: "Gaan Ngai", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/assam", agrees: "all 35 holiday dates and the notification number" },
        { publisher: "greytHR", url: "https://www.greythr.com/wiki/acts/st-assam/holidays/2026/", agrees: "all 35 holiday dates" },
      ],
    },
  },
  expected: {
    lastNotified: "17 November 2025",
    note: "Assam notified its 2026 list on 17 November 2025. The 2027 list was reported as notified on 16 December 2026 (NE Now, The Sentinel), but the government's copy was not online on 19 December 2026, so it is not shown yet.",
  },
  factory: {
    act: "Assam Shops and Establishments Act, 2022",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-and-substitute",
  },
  title: "Assam Holidays 2027: Shop and Office Rules",
  description:
    "Assam's shops and establishments give 8 paid festival holidays a year: 26 Jan, 15 Aug, 2 Oct and 5 agreed. Working one earns double wages and another day off.",
  heading: "Holidays in Assam, 2027.",
  lede: "Shops and establishments in Assam give eight paid festival holidays a year: 26 January, 15 August, 2 October and five agreed with employees before the year begins. The state's 2027 list for its offices was reported as notified on 16 December 2026 and goes up here when the government's copy is online; the 2026 list is below.",
  glance: [
    { label: "Shop festival holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 15 Aug, 2 Oct", value: "3" },
    { label: "Working one", note: "and another day off", value: "Double wages" },
    { label: "Public holidays in 2026", note: "state offices", value: "35" },
  ],
  updatedFrom: "Assam's 2026 notification and its Shops and Establishments Act, 2022, as amended in 2026",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "How many", text: "Eight paid festival holidays a calendar year: 26 January, 15 August and 2 October, and five other festival holidays agreed between the employer and the employees before the year begins." },
        { label: "Who it covers", text: "Shops, commercial establishments, hotels, restaurants, cinemas and other establishments, but not factories. Since 2 September 2026 the provisions the OSH Code does not cover, these holidays among them, apply to establishments with ten or more employees; smaller ones send an online intimation when they start business." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "No separate Act", text: "Assam has no festival holidays Act for factories, and the Shops Act leaves factories out, so its eight holidays are for shops and other establishments." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each of the eight holidays is paid at the employee's ordinary rate of wages, without overtime." },
        { label: "Working a holiday", text: "The employer may ask employees to work on any of the eight days. They then get double the ordinary rate of wages and also another day off in its place." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Assam's 2022 Shops Act still applies, and its 2026 amendment fits it around the Code." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a shop give in Assam?",
      answer: "Eight paid festival holidays a year: 26 January, 15 August, 2 October and five more agreed between the employer and the employees before the year begins. The rule is in section 17(7) of the Assam Shops and Establishments Act, 2022.",
    },
    {
      question: "What if an employee works on a festival holiday?",
      answer: "The employer may ask for it, but the employee then gets double the ordinary rate of wages and also another day off in its place.",
    },
    {
      question: "Is Assam's 2027 holiday list out?",
      answer: "It was reported as notified on 16 December 2026 (NE Now, The Sentinel), but the government's copy was not online on 19 December 2026; the list goes up here once it is. The General Administration Department notified the 2026 list on 17 November 2025: 35 holidays and 39 restricted holidays. The list closes state government offices; shops agree their five festival days with employees before the year begins whether or not it is out.",
    },
  ],
  sourceIds: ["as-hol-2026", "as-hol-shops-act-2022", "as-hol-shops-amend-2026", "osh-code-2020"],
  sources: [
    {
      id: "as-hol-2026",
      title: "List of holidays for the year 2026 in the State of Assam (para 1: 35 holidays; para 2: half holiday; para 3: Negotiable Instruments Act holidays; para 5: 39 restricted holidays, two a year)",
      number: "e-file No. 221561/440",
      date: "2025-11-17",
      authority: "General Administration Department, Government of Assam",
      url: "https://gad.assam.gov.in/sites/default/files/public_utility/Holiday%20List%20%2C%202026.pdf",
    },
    {
      id: "as-hol-shops-act-2022",
      title: "Assam Shops and Establishments Act, 2022 (section 17(7): eight paid festival holidays, 26 January, 15 August and 2 October among them; double wages and another day off for working one; section 40: the 1971 Act repealed), Assam Gazette Extraordinary No. 124",
      number: "Assam Act No. III of 2025",
      date: "2025-03-21",
      authority: "Legislative Department, Government of Assam (Labour Commissioner's copy)",
      url: "https://labourcommissioner.assam.gov.in/sites/default/files/public_utility/ASSAM%20GAZETTE%20ASSAM%20SHOPS%26ESTTS%20BILL%20Dated%2021-03-25_compressed.pdf",
    },
    {
      id: "as-hol-shops-amend-2026",
      title: "Assam Shops and Establishment (Amendment) Act, 2026 (section 2: factories left out; section 7 proviso: the Act's provisions outside the OSH Code apply to establishments of ten or more employees; section 17: employees, and a festival holiday in lieu), Assam Gazette Extraordinary No. 513",
      number: "Assam Act No. XVII of 2026",
      date: "2026-09-02",
      authority: "Legislative Department, Government of Assam (Labour Department copy)",
      url: "https://labour.assam.gov.in/sites/default/files/public_utility/THE%20ASSAM%20SHOPS%20AND%20ESTABLISHMENT%20%28Amendment%29%20Act%2C%202026_compressed.pdf",
    },
  ],
  hub: { list: "Reported 16 Dec 2026, not online", factory: "8 a year: 3 fixed, 5 festival (shops)" },
  checked: "2026-12-19",
};
