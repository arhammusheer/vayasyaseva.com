import type { HolidayStateDetail } from "../types";

/**
 * Gujarat, read on 2 Dec 2026 against the Gujarat Shops and Establishments
 * (Regulation of Employment and Conditions of Service) Act, 2019 (s.1(3):
 * the Act, except s.7, applies to shops and establishments with ten or more
 * workers; s.2: a shop does not include a factory; s.18(7): eight paid
 * festival holidays, three of them fixed; double wages and leave in lieu for
 * working one), in the Gujarat Government Gazette copy on the Labour
 * Commissioner's site, and the Amendment Act, 2026 (Gujarat Act 1 of 2026,
 * in force from 16 Dec 2025: "ten" becomes "twenty" in ss.1(3) and 7). Both
 * are already cited site-wide (gj-se-act-2019, gj-se-amendment-2026).
 *
 * The lists (14 Dec 2026) are read from the General Administration
 * Department's own copies on gad.gujarat.gov.in: general_holidays_2027.pdf
 * (No. GS/34/2026/GAD/PBH/e-file/1/2026/4611/Protocol, 4 Nov 2026) and
 * general_holidays_2026.pdf (No. GS/22/2025/JSR/2025/509/GH, 27 Nov 2025).
 * Each is a scan of Part I only, the public holidays (pages 1 and 2 of 7 for
 * 2027, page 1 of 9 for 2026); the optional holidays and the bank holidays in
 * the later parts are not in the copies, so the lists carry public holidays
 * only. Every weekday was checked. Days the notification leaves out because
 * they fall on a Sunday or a second or fourth Saturday (Note 1) are in
 * restrictedNote, not in the list. GAD's 2026 copy confirms the date payroll
 * publishers gave (27 Nov 2025). Our copies are on cdn.vayasyaseva.com.
 * Checked against (14 Dec 2026): Keka and factoHR for 2027, Keka and Sakshi
 * Post for 2026, date for date; greytHR's and PocketHRMS's 2026 lists
 * differ from the notification and were not used.
 *
 * Left out: any law giving factory workers national and festival holidays
 * (none found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "gujarat",
  name: "Gujarat",
  lists: {
    2027: {
      sourceId: "gj-hol-2027",
      notified: "General Administration Department notification No. GS/34/2026/GAD/PBH/e-file/1/2026/4611/Protocol, 4 November 2026 (Part I)",
      restrictedNote: "18 public holidays for state government offices, also followed by state undertakings, boards, corporations and panchayat offices. Not declared, because they fall on a Sunday or a second or fourth Saturday: Parshuram Jayanti (8 May), Independence Day, Pateti and Eid-e-Milad (15 August), Dussehra (9 October), Sardar Patel's birthday and Bhai Bij (31 October), Guru Nanak Jayanti (14 November) and Christmas (25 December). If a Muslim festival falls on another day, Muslim employees may take that day as an optional holiday. The optional and bank holidays are in later parts of the notification, which GAD has not posted.",
      holidays: [
        { date: "2027-01-14", name: "Makar Sankranti", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-06", name: "Maha Shivratri", kind: "public" },
        { date: "2027-03-10", name: "Ramzan Eid (Eid-ul-Fitr)", kind: "public" },
        { date: "2027-03-23", name: "Dhuleti (Holi, second day)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-07", name: "Cheti Chand", kind: "public" },
        { date: "2027-04-14", name: "Dr Babasaheb Ambedkar Jayanti", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Janma Kalyanak", kind: "public" },
        { date: "2027-05-17", name: "Bakri Eid (Eid-ul-Adha)", kind: "public" },
        { date: "2027-06-16", name: "Muharram (Ashura)", kind: "public" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami", kind: "public" },
        { date: "2027-09-04", name: "Samvatsari", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2027-10-29", name: "Diwali", kind: "public" },
        { date: "2027-10-30", name: "Vikram Samvat New Year", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/gujarat", agrees: "all 18 public holidays and the nine days left out for falling on a weekend" },
        { publisher: "factoHR", url: "https://factohr.com/holiday-list-in-india/gujarat/", date: "2026-12-14", agrees: "all 18 public holidays and the nine days left out for falling on a weekend" },
      ],
    },
    2026: {
      sourceId: "gj-hol-2026",
      notified: "General Administration Department notification No. GS/22/2025/JSR/2025/509/GH, 27 November 2025 (Part I)",
      restrictedNote: "24 public holidays for state government offices (23 rows in the notification: Independence Day and Parsi New Year (Pateti) share 15 August), also followed by state undertakings, boards, corporations and panchayat offices. Not declared, because they fall on a Sunday: Maha Shivratri (15 February), Parshuram Jayanti (19 April) and Diwali (8 November). The optional and bank holidays are in later parts of the notification, which GAD has not posted.",
      holidays: [
        { date: "2026-01-14", name: "Makar Sankranti", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-03-04", name: "Dhuleti (Holi, second day)", kind: "public" },
        { date: "2026-03-19", name: "Cheti Chand", kind: "public" },
        { date: "2026-03-21", name: "Ramzan Eid (Eid-ul-Fitr)", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Janma Kalyanak", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-14", name: "Dr Babasaheb Ambedkar's Birthday", kind: "public" },
        { date: "2026-05-27", name: "Bakri Eid (Eid-ul-Adha)", kind: "public" },
        { date: "2026-06-26", name: "Muharram (Ashura)", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-15", name: "Parsi New Year (Pateti)", kind: "public" },
        { date: "2026-08-26", name: "Eid-e-Milad (Prophet Mohammad's Birthday)", kind: "public" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-15", name: "Samvatsari", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2026-10-20", name: "Dussehra (Vijayadashami)", kind: "public" },
        { date: "2026-10-31", name: "Sardar Vallabhbhai Patel's Birthday", kind: "public" },
        { date: "2026-11-10", name: "Vikram Samvat New Year", kind: "public" },
        { date: "2026-11-11", name: "Bhai Bij", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/gujarat", agrees: "all 24 public holidays (23 rows) and the three on a Sunday" },
        { publisher: "Sakshi Post", url: "https://www.sakshipost.com/news/education/gujarat-public-holidays-2026-state-governments-full-list-optional-public-holidays", date: "2025-12-16", agrees: "all 24 public holidays (23 rows) and the three on a Sunday" },
      ],
    },
  },
  factory: {
    act: "Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2019",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-and-substitute",
  },
  title: "Gujarat Holiday List 2027: 18 Holidays, Shop Rules",
  description:
    "Gujarat's 2027 list: 18 public holidays for state offices. Shops with 20 or more workers give 8 paid holidays: 26 Jan, 15 Aug, 2 Oct and 5 agreed festivals.",
  heading: "Holidays in Gujarat, 2027.",
  lede: "Shops and establishments with 20 or more workers give eight paid festival holidays a year: 26 January, 15 August, 2 October and five festivals agreed with the workers before the year begins. The state's 2027 list closes its offices on 18 public holidays.",
  glance: [
    { label: "Public holidays in 2027", note: "state offices", value: "18" },
    { label: "Paid festival holidays", note: "a year, 20 or more workers", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 15 Aug, 2 Oct", value: "3" },
    { label: "Festivals agreed", note: "before the year begins", value: "5" },
    { label: "Working one", note: "and leave on another day", value: "Double wages" },
  ],
  updatedFrom: "Gujarat's 2027 notification, its Shops and Establishments Act, 2019 and the 2026 amendment",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "How many", text: "Eight paid festival holidays a calendar year: 26 January, 15 August and 2 October, and five other festival holidays agreed between the employer and the workers before the year begins." },
        { label: "Who is covered", text: "Shops and establishments with 20 or more workers, since 16 December 2025 (ten or more before). Smaller ones only file an intimation under section 7, and the holiday rule does not apply to them." },
        { label: "Not covered", text: "Establishments of the Central and State Governments and local authorities, Reserve Bank offices, workers whose work is inherently intermittent, and members of the employer's family." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "Outside the Act", text: "The 2019 Act's definition of a shop leaves out factories. No Gujarat law giving factory workers national and festival holidays was found; their holidays follow standing orders, settlements or contracts." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each of the eight days is paid at the worker's ordinary rate of wages, overtime left out." },
        { label: "Working a holiday", text: "The employer may require work on any of these days, but pays double the ordinary rate of wages and also gives leave on another day in lieu." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Gujarat's 2019 Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid holidays must a shop give in Gujarat?",
      answer: "Eight a year where the shop or establishment has 20 or more workers: 26 January, 15 August, 2 October and five festivals the employer and workers agree before the year begins.",
    },
    {
      question: "What if a worker works on one of these holidays?",
      answer: "The worker gets double the ordinary rate of wages for the day and leave on another day in lieu.",
    },
    {
      question: "Is Gujarat's 2027 holiday list out?",
      answer: "Yes. The General Administration Department notified it on 4 November 2026: 18 public holidays for state government offices, from Makar Sankranti on 14 January to the Vikram Samvat New Year on 30 October. Independence Day, Dussehra and Christmas fall on a Sunday or a second or fourth Saturday, so they are not listed. Shops still give their own eight paid holidays.",
    },
  ],
  sourceIds: ["gj-hol-2027", "gj-hol-2026", "gj-se-act-2019", "gj-se-amendment-2026", "osh-code-2020"],
  sources: [
    {
      id: "gj-hol-2027",
      title: "Public holidays for 2027 for State Government offices (Part I of the notification; the optional and bank holidays are not in this copy)",
      number: "No. GS/34/2026/GAD/PBH/e-file/1/2026/4611/Protocol",
      date: "2026-11-04",
      authority: "General Administration Department, Government of Gujarat",
      url: "https://gad.gujarat.gov.in/personnel/Images/pdf/general_holidays_2027.pdf",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/gujarat/gj-hol-2027-4ae38f08.pdf",
    },
    {
      id: "gj-hol-2026",
      title: "Public holidays for 2026 for State Government offices (Part I of the notification; the optional and bank holidays are not in this copy)",
      number: "No. GS/22/2025/JSR/2025/509/GH",
      date: "2025-11-27",
      authority: "General Administration Department, Government of Gujarat",
      url: "https://gad.gujarat.gov.in/personnel/Images/pdf/general_holidays_2026.pdf",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/gujarat/gj-hol-2026-0cfc9256.pdf",
    },
  ],
  hub: { list: "18 holidays, notified 4 Nov 2026", factory: "8 a year: 3 national, 5 festival" },
  checked: "2026-12-19",
};
