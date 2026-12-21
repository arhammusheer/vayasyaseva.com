import type { HolidayStateDetail } from "../types";

/**
 * Goa, read on 2 Dec 2026 against the Goa, Daman and Diu Shops and
 * Establishments Act, 1973 (s.24 as substituted by Act 2 of 1984: seven paid
 * holidays, five of them fixed; double wages and a day off in lieu for
 * working one; s.25 omitted its holidays in 1984), in the Manual of Goa Laws
 * copy PRS hosts, with the amendments of 2012 and 2021 appended (neither
 * touches s.24). The Labour Department's copy (Official Gazette of 31 Oct
 * 1974) is the Act as first passed, before the 1984 substitution, so it is
 * not cited.
 *
 * Both lists are the General Administration Department's notifications in
 * the copies on goa.gov.in: No. 37/7/2026-GAD-III/4888 of 2 Nov 2026 (2027;
 * text layer) and No. 37/8/2025-GAD-III/4171 of 30 Sep 2025 (2026; a scan,
 * read by OCR and checked against the page images), with notification
 * No. 37/8/2025-GAD-III/3790 of 24 Aug 2026 moving the Milad-un-Nabi special
 * holiday from 25 to 26 August (applied to the row; the corrigendum No.
 * 37/8/2025-GAD-II/4282 of 7 Oct 2025 corrects only the Saka year). Rows: Annexure I
 * (public), Annexure II (special holidays, shown as restricted, as offices
 * stay open on them) and Annexure III (restricted); from Annexure V (bank
 * holidays) only the day not already in Annexure I, the yearly closing of
 * accounts. Annexure IV (commercial and industrial holidays, nine each year)
 * is described under Factories, not listed as rows.
 *
 * Left out: the Shops Rules' "prescribed manner" for declaring the two
 * holidays (the Rules were not read), and any law giving factory workers
 * national and festival holidays (none found; the notification's Annexure IV
 * is the only Goa text naming industrial holidays).
 */
export const holidayState: HolidayStateDetail = {
  slug: "goa",
  name: "Goa",
  lists: {
    2027: {
      sourceId: "ga-hol-2027",
      restrictedCount: 23,
      notified: "General Administration Department notification No. 37/7/2026-GAD-III/4888, 2 November 2026",
      restrictedNote: "18 public holidays and two special holidays, both falling on a weekend in 2027; employees may take any two of the 23 restricted holidays. Id-ul-Fitr, Id-ul-Zuha and Milad-un-Nabi depend on the moon.",
      holidays: [
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr (Ramzan Id)", kind: "public" },
        { date: "2027-03-22", name: "Holi (Dhulivandana)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-07", name: "Gudi Padava", kind: "public" },
        { date: "2027-04-14", name: "Birth Anniversary of Dr Babasaheb Ambedkar", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-05-01", name: "May Day", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakri Id)", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-09-04", name: "Ganesh Chaturthi (first day)", kind: "public" },
        { date: "2027-09-05", name: "Ganesh Chaturthi (second day)", kind: "public" },
        { date: "2027-10-02", name: "Gandhi Jayanti", kind: "public" },
        { date: "2027-10-09", name: "Dussehra (Vijaya Dashami)", kind: "public" },
        { date: "2027-10-29", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2027-12-03", name: "Feast of St Francis Xavier", kind: "public" },
        { date: "2027-12-19", name: "Goa Liberation Day", kind: "public" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
        { date: "2027-03-06", name: "Mahashivratri (special holiday)", kind: "restricted" },
        { date: "2027-08-15", name: "Milad-un-Nabi or Id-e-Milad (special holiday)", kind: "restricted" },
        { date: "2027-01-01", name: "New Year Day", kind: "restricted" },
        { date: "2027-01-15", name: "Makar Sankranti", kind: "restricted" },
        { date: "2027-01-16", name: "Feast of St Joseph Vaz", kind: "restricted" },
        { date: "2027-02-19", name: "Shivaji Jayanti", kind: "restricted" },
        { date: "2027-02-20", name: "Guru Ravi Das's Birthday", kind: "restricted" },
        { date: "2027-03-25", name: "Maundy Thursday", kind: "restricted" },
        { date: "2027-04-14", name: "Vaisakhi / Vishu", kind: "restricted" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "restricted" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-06-04", name: "Feast of the Sacred Heart of Jesus", kind: "restricted" },
        { date: "2027-06-16", name: "Muharram", kind: "restricted" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2027-08-24", name: "Janmashtami", kind: "restricted" },
        { date: "2027-09-03", name: "Hartalika", kind: "restricted" },
        { date: "2027-09-12", name: "Onam", kind: "restricted" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "restricted" },
        { date: "2027-10-31", name: "Bhaubij", kind: "restricted" },
        { date: "2027-11-02", name: "All Souls' Day", kind: "restricted" },
        { date: "2027-11-14", name: "Guru Nanak's Birthday", kind: "restricted" },
        { date: "2027-11-24", name: "Guru Teg Bahadur Martyrdom Day", kind: "restricted" },
        { date: "2027-12-08", name: "Feast of the Immaculate Conception of Mary", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-31", name: "New Year's Eve", kind: "restricted" },
        { date: "2027-04-01", name: "Yearly closing of accounts", kind: "bank" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/goa", agrees: "all 18 public, both special and all 23 restricted holidays, and the notification number" },
        { publisher: "TeamLease RegTech", url: "https://teamleaseregtech.com/updates/article/61341/govt-of-goa-issued-the-list-of-public-special-restricted-and-bank-holi/", agrees: "the notification number and date, and the count in each annexure (18 public, 2 special, 9 commercial and industrial, 18 bank)" },
      ],
    },
    2026: {
      sourceId: "ga-hol-2026",
      restrictedCount: 22,
      notified: "General Administration Department notification No. 37/8/2025-GAD-III/4171, 30 September 2025, with No. 37/8/2025-GAD-III/3790, 24 August 2026",
      restrictedNote: "18 public holidays and two special holidays (Mahashivratri fell on a Sunday; Milad-un-Nabi could be taken on another working day of 2026); employees may take any two of the 22 restricted holidays. The notification of 24 August 2026 moved the Milad-un-Nabi special holiday from 25 to 26 August. Id-ul-Fitr, Id-ul-Zuha and Milad-un-Nabi depend on the moon.",
      holidays: [
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-03-03", name: "Holi (Dhulivandana)", kind: "public" },
        { date: "2026-03-19", name: "Gudi Padava", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr (Ramzan Id)", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-14", name: "Birth Anniversary of Dr Babasaheb Ambedkar", kind: "public" },
        { date: "2026-05-01", name: "May Day", kind: "public" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakri Id)", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-09-14", name: "Ganesh Chaturthi (first day)", kind: "public" },
        { date: "2026-09-15", name: "Ganesh Chaturthi (second day)", kind: "public" },
        { date: "2026-10-02", name: "Gandhi Jayanti", kind: "public" },
        { date: "2026-10-20", name: "Dussehra (Vijaya Dashami)", kind: "public" },
        { date: "2026-11-08", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2026-12-03", name: "Feast of St Francis Xavier", kind: "public" },
        { date: "2026-12-19", name: "Goa Liberation Day", kind: "public" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
        { date: "2026-02-15", name: "Mahashivratri (special holiday)", kind: "restricted" },
        { date: "2026-08-26", name: "Milad-un-Nabi or Id-e-Milad (special holiday)", kind: "restricted" },
        { date: "2026-01-01", name: "New Year Day", kind: "restricted" },
        { date: "2026-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2026-01-16", name: "Feast of St Joseph Vaz", kind: "restricted" },
        { date: "2026-02-01", name: "Guru Ravi Das's Birthday", kind: "restricted" },
        { date: "2026-02-19", name: "Shivaji Jayanti", kind: "restricted" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "restricted" },
        { date: "2026-04-02", name: "Maundy Thursday", kind: "restricted" },
        { date: "2026-04-14", name: "Vaisakhi / Vishu", kind: "restricted" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "restricted" },
        { date: "2026-06-12", name: "Feast of the Sacred Heart of Jesus", kind: "restricted" },
        { date: "2026-06-26", name: "Muharram", kind: "restricted" },
        { date: "2026-08-26", name: "Onam", kind: "restricted" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2026-09-04", name: "Janmashtami", kind: "restricted" },
        { date: "2026-11-02", name: "All Souls' Day", kind: "restricted" },
        { date: "2026-11-10", name: "Govardhan Puja", kind: "restricted" },
        { date: "2026-11-11", name: "Bhaubij", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Teg Bahadur Martyrdom Day", kind: "restricted" },
        { date: "2026-12-08", name: "Feast of the Immaculate Conception of Mary", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-31", name: "New Year's Eve", kind: "restricted" },
        { date: "2026-04-01", name: "Yearly closing of accounts", kind: "bank" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/goa", agrees: "all 18 public and all 22 restricted holidays" },
        { publisher: "greytHR", url: "https://www.greythr.com/wiki/acts/st-goa/holidays/2026/", agrees: "all 18 public holidays, and both special holidays as first notified (Milad-un-Nabi on 25 August)" },
      ],
    },
  },
  terms: { main: "public", extra: "restricted" },
  applies: [
    { who: "Shops, offices, hotels and restaurants", days: "7 paid holidays per year", text: "26 January, 1 May, 15 August, 2 October, 19 December (Goa Liberation Day) and 2 more declared by the employer in January. Work on a holiday: double wages and a compensatory off, both." },
    { who: "Commercial and industrial workers", days: "9 holidays in 2027", text: "26 January, 14 April, 1 May, 15 August, 4 September, 2 October, 29 October, 19 December and 25 December, as per the state's 2027 notification." },
  ],
  factory: { act: "Goa, Daman and Diu Shops and Establishments Act, 1973", total: 7 },
  title: "Goa Holiday List 2027: 18 Public Holidays, PDF",
  description: "Goa holiday list 2027: 18 public holidays and 23 restricted holidays with dates, gazette notification PDF and paid holidays for factories and private companies.",
  updatedFrom: "Goa's 2027 notification and its Shops and Establishments Act",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "How many", text: "Seven paid holidays a year: 26 January, 1 May, 15 August, 2 October and 19 December, and two more each establishment fixes and declares in the first month of the year." },
        { label: "More than seven", text: "An employer that gives more paid holidays than this is outside the rule, but sends its list, with the five fixed days in it, to the Inspector and displays it in the establishment." },
        { label: "Who is covered", text: "Shops, commercial establishments, residential hotels, restaurants, eating houses, theatres and banks under the 1973 Act." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "Commercial and industrial holidays", text: "The Shops Act does not cover factories. Each year's holiday notification also declares commercial and industrial holidays for commercial and industrial workers: nine in 2027, on 26 January, 14 April, 1 May, 15 August, 4 September (Ganesh Chaturthi), 2 October, 29 October (Diwali), 19 December and 25 December." },
        { label: "Casual workers", text: "The notification adds that casual and daily-rated staff are paid for these holidays if they are in service on the working days before and after." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "All seven holidays are paid." },
        { label: "Working a holiday", text: "The employer may call an employee in on any of the seven days, but pays double the daily wages and gives a day's leave in lieu on another day." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Goa's 1973 Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid holidays are compulsory for shops and offices in Goa?",
      answer: "Seven a year: Republic Day (26 January), May Day (1 May), Independence Day (15 August), Gandhi Jayanti (2 October) and Goa Liberation Day (19 December), and two more the establishment declares in January.",
    },
    {
      question: "What is the payment for working on a national or festival holiday in Goa?",
      answer: "The employer pays double the daily wages and also gives a day's leave in lieu on another day.",
    },
  ],
  sourceIds: ["ga-hol-2027", "ga-hol-2026", "ga-hol-2026-milad", "ga-hol-shops-act-1973", "osh-code-2020"],
  sources: [
    {
      id: "ga-hol-2027",
      title: "Public, special, restricted, commercial and industrial, and bank holidays in Goa for 2027 (Annexures I to V)",
      number: "No. 37/7/2026-GAD-III/4888",
      date: "2026-11-02",
      authority: "General Administration Department, Government of Goa",
      url: "https://www.goa.gov.in/wp-content/uploads/2026/11/List-of-Holidays-for-the-year-2027.pdf",
    },
    {
      id: "ga-hol-2026-milad",
      title: "Special holiday for Milad-un-Nabi or Id-e-Milad on Wednesday, 26 August 2026 instead of 25 August",
      number: "No. 37/8/2025-GAD-III/3790",
      date: "2026-08-24",
      authority: "General Administration Department, Government of Goa",
      url: "https://www.goa.gov.in/wp-content/uploads/2026/08/No.-37-8-2025-GAD-III-3790.pdf",
    },
    {
      id: "ga-hol-2026",
      title: "Public, special, restricted, commercial and industrial, and bank holidays in Goa for 2026 (Annexures I to V)",
      number: "No. 37/8/2025-GAD-III/4171",
      date: "2025-09-30",
      authority: "General Administration Department, Government of Goa",
      url: "https://www.goa.gov.in/wp-content/uploads/2025/10/List-of-Holidays-2026.pdf",
    },
    {
      id: "ga-hol-shops-act-1973",
      title: "Goa, Daman and Diu Shops and Establishments Act, 1973, with amendments to 2021 (section 24, as substituted in 1984: seven paid holidays; double wages and leave in lieu for working one)",
      number: "Act 13 of 1974",
      date: "1974-10-07",
      authority: "Government of Goa (Manual of Goa Laws, as PRS Legislative Research hosts it)",
      url: "https://prsindia.org/files/bills_acts/acts_states/goa/1974/1974GOA13.pdf",
    },
  ],
  hub: { factory: "7 a year for shops: 5 fixed, 2 chosen" },
  checked: "2026-12-09",
};
