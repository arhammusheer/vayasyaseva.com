import type { HolidayStateDetail } from "../types";

/**
 * Meghalaya, read on 2 Dec 2026 against the Meghalaya Shops and
 * Establishment Act, 2003 (Act 4 of 2004) with the Amendment Act 13 of 2025
 * appended (ss.2(i), 3, 5, 6, 9(6), 10, 11, 12, 13, 14, 28, 29), in PRS
 * Legislative Research's copy. Section 14 gives every employee in a shop,
 * commercial establishment or place of public entertainment four paid
 * holidays (26 January, 1 May, 15 August, 2 October) and such other days as
 * the State notifies; none notified under it was found. Section 13 gives up
 * to three days' leave a year for religious ceremonies, which the employee
 * picks; the Act does not say it is paid, so it is not counted as a paid
 * festival holiday. The Act sets no rule for working on a holiday. No
 * Meghalaya Act giving factory workers national or festival holidays was
 * found.
 *
 * 2027: General Administration (A) Department notification No.
 * GAA.87/2026/18 of 15 Oct 2026 (Annexure I: 23 general holidays, 10
 * restricted; Annexure II: 22 under the Negotiable Instruments Act, the same
 * days less 27 December), meghalaya.gov.in's copy, text layer read and
 * checked against the scan. 2026: notification No. GAA.78/2025/23 of
 * 21 Oct 2025 (23 general holidays, 9 restricted), a scan read by eye, with
 * corrigenda No. GAA.78/2025/44 of 21 May 2026 (Id-ul-Zuha to 28 May) and
 * No. GAA.78/2025/47 of 5 Oct 2026 (Maha Navami and Maha Dashami to 20 and
 * 21 October), all from meghalaya.gov.in, applied to the rows; and the
 * office order No. GAA.33/98/Pt/100 of 4 Dec 2026 (meghalaya.gov.in's
 * circulars, a scan read by eye on 19 Dec 2026), which closes offices and
 * courts on 28, 29 and 31 Dec 2026 as compensatory holidays, with offices
 * open on Saturday 27 Feb, 13 Mar and 27 Mar 2027 in their place (the
 * Sentinel reported it on 4 Dec 2026).
 *
 * Left out of the lists, named in their notes: the special holiday on
 * 22 June (Rev. Thomas Jones Day, seven districts only) and the up to three
 * local holidays each Deputy Commissioner may declare.
 *
 * Published 22 Dec 2026: the 2027 list matches Keka and SarkariJobs date
 * for date (factoHR too, general holidays only). No publisher carries the
 * 2026 list as amended in full: Keka has every date as first notified, the
 * corrigendum's 20 and 21 October included, and the later changes are
 * confirmed by TeamLease RegTech (October), DCPSOL (28 May) and The
 * Sentinel (the December compensatory days). Hyring and publicholidays.in
 * differ from the notifications and are not used.
 */
export const holidayState: HolidayStateDetail = {
  slug: "meghalaya",
  name: "Meghalaya",
  lists: {
    2027: {
      sourceId: "ml-hol-2027",
      notified: "General Administration (A) Department notification No. GAA.87/2026/18, 15 October 2026",
      restrictedNote:
        "Each employee may take any 2 of the 10 restricted holidays. 22 June is a special holiday for Rev. Thomas Jones Day in seven districts of the Khasi and Jaintia Hills and Ri-Bhoi, and each Deputy Commissioner may declare up to three local holidays. All the general holidays except 27 December are also holidays under the Negotiable Instruments Act. Offices and courts open on Saturday 27 February, 13 March and 27 March 2027, in place of the compensatory holidays of 28, 29 and 31 December 2026 (office order of 4 December 2026).",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "restricted" },
        { date: "2027-04-15", name: "Assamese New Year's Day (Bihu)", kind: "restricted" },
        { date: "2027-05-01", name: "May Day", kind: "restricted" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-06-16", name: "Muharram", kind: "restricted" },
        { date: "2027-07-12", name: "Beh Deinkhlam", kind: "public" },
        { date: "2027-07-17", name: "Death Anniversary of U Tirot Sing", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Id-e-Milad (Prophet Mohammad's Birthday)", kind: "restricted" },
        { date: "2027-08-25", name: "Janmashtami", kind: "public" },
        { date: "2027-09-04", name: "Ganesh Chaturthi", kind: "restricted" },
        { date: "2027-09-12", name: "Tithi of Sri Sri Sankar Dev", kind: "restricted" },
        { date: "2027-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2027-10-08", name: "Maha Navami / Dussehra", kind: "public" },
        { date: "2027-10-09", name: "Maha Dashami", kind: "public" },
        { date: "2027-10-29", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2027-11-02", name: "All Souls' Day", kind: "restricted" },
        { date: "2027-11-12", name: "Wangala Festival", kind: "public" },
        { date: "2027-11-23", name: "Seng Kut Snem", kind: "public" },
        { date: "2027-11-24", name: "Guru Nanak's Birthday", kind: "restricted" },
        { date: "2027-12-12", name: "Death Anniversary of Pa-Togan Nengminja Sangma", kind: "public" },
        { date: "2027-12-18", name: "Death Anniversary of U SoSo Tham", kind: "public" },
        { date: "2027-12-24", name: "Christmas Festival", kind: "public" },
        { date: "2027-12-25", name: "Christmas Festival", kind: "public" },
        { date: "2027-12-26", name: "Christmas Festival", kind: "public" },
        { date: "2027-12-27", name: "Christmas Festival", kind: "public" },
        { date: "2027-12-30", name: "Death Anniversary of U Kiang Nongbah", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/meghalaya", agrees: "all 23 general and 10 restricted dates and the notification number" },
        { publisher: "SarkariJobs", url: "https://www.sarkarijobs.com/government-holidays/india-2027/meghalaya/", date: "2026-12-13", agrees: "all 23 general and 10 restricted dates, the 22 June special holiday and the 22 Negotiable Instruments Act days" },
      ],
    },
    2026: {
      sourceId: "ml-hol-2026",
      notified: "General Administration (A) Department notification No. GAA.78/2025/23, 21 October 2025, with corrigenda No. GAA.78/2025/44, 21 May 2026, and No. GAA.78/2025/47, 5 October 2026, and office order No. GAA.33/98/Pt/100, 4 December 2026",
      restrictedNote:
        "Each employee may take any 2 of the 9 restricted holidays. The corrigendum of 21 May 2026 moved Id-ul-Zuha from 27 to 28 May; that of 5 October 2026 moved Maha Navami and Maha Dashami from 19 and 20 October to 20 and 21 October. The office order of 4 December 2026 added 28, 29 and 31 December as compensatory holidays, with offices open on Saturday 27 February, 13 March and 27 March 2027 instead. 22 June was a special holiday for Rev. Thomas Jones Day in seven districts, and each Deputy Commissioner could declare up to three local holidays.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "restricted" },
        { date: "2026-04-15", name: "Assamese New Year's Day (Bihu)", kind: "restricted" },
        { date: "2026-05-01", name: "May Day / Buddha Purnima", kind: "restricted" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2026-06-26", name: "Muharram", kind: "restricted" },
        { date: "2026-07-09", name: "Beh Deinkhlam", kind: "public" },
        { date: "2026-07-17", name: "Death Anniversary of U Tirot Sing", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Id-e-Milad (Prophet Mohammad's Birthday)", kind: "restricted" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-12", name: "Tithi of Sri Sri Sankar Dev", kind: "restricted" },
        { date: "2026-09-14", name: "Ganesh Chaturthi", kind: "restricted" },
        { date: "2026-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2026-10-20", name: "Maha Navami / Dussehra", kind: "public" },
        { date: "2026-10-21", name: "Maha Dashami", kind: "public" },
        { date: "2026-11-02", name: "All Souls' Day", kind: "restricted" },
        { date: "2026-11-08", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2026-11-13", name: "Wangala Festival", kind: "public" },
        { date: "2026-11-23", name: "Seng Kut Snem", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday", kind: "restricted" },
        { date: "2026-12-12", name: "Death Anniversary of Pa-Togan Nengminja Sangma", kind: "public" },
        { date: "2026-12-18", name: "Death Anniversary of U SoSo Tham", kind: "public" },
        { date: "2026-12-24", name: "Christmas Festival", kind: "public" },
        { date: "2026-12-25", name: "Christmas Festival", kind: "public" },
        { date: "2026-12-26", name: "Christmas Festival", kind: "public" },
        { date: "2026-12-27", name: "Christmas Festival", kind: "public" },
        { date: "2026-12-28", name: "Compensatory holiday (office order of 4 December 2026)", kind: "public" },
        { date: "2026-12-29", name: "Compensatory holiday (office order of 4 December 2026)", kind: "public" },
        { date: "2026-12-30", name: "Death Anniversary of U Kiang Nongbah", kind: "public" },
        { date: "2026-12-31", name: "Compensatory holiday (office order of 4 December 2026)", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/meghalaya", agrees: "all 23 general and 9 restricted dates, with the corrigendum's 20 and 21 October; its general table keeps Id-ul-Zuha on 27 May, its bank table has 28 May" },
        { publisher: "TeamLease RegTech", url: "https://teamleaseregtech.com/updates/article/60092/govt-of-meghalaya-notified-regarding-the-modification-of-state-holiday/", date: "2026-10-06", agrees: "the corrigendum's number and date and the move to 20 and 21 October" },
      ],
    },
  },
  factory: {
    act: "Meghalaya Shops and Establishment Act, 2003",
    national: 4,
    festival: 0,
    total: 4,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "none",
  },
  title: "Meghalaya Holiday List 2027: 23 Holidays, Shop Rules",
  description:
    "Meghalaya's 2027 holiday list: 23 general holidays and any 2 of 10 restricted. Shops give 4 paid holidays a year: 26 Jan, 1 May, 15 Aug and 2 Oct.",
  heading: "Holidays in Meghalaya, 2027.",
  lede: "The state's 2027 list closes its offices on 23 days, and each employee can take two of ten restricted holidays. Shops and commercial establishments give four paid holidays a year under the Shops Act: 26 January, 1 May, 15 August and 2 October.",
  glance: [
    { label: "General holidays in 2027", note: "state offices", value: "23", key: true },
    { label: "Restricted holidays", note: "each employee picks two", value: "2 of 10" },
    { label: "Shop paid holidays", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Religious leave", note: "days a year, the employee picks", value: "3" },
  ],
  updatedFrom: "Meghalaya's 2026 and 2027 notifications and its Shops and Establishment Act",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Paid holidays", text: "Every employee in a shop, commercial establishment or place of public entertainment gets a paid holiday on 26 January, 1 May, 15 August and 2 October, and on any other day the State notifies. No deduction from wages is allowed for a holiday under the Act." },
        { label: "Religious leave", text: "Each employee may take leave on up to three days a year, of their own choosing, to attend religious ceremonies or perform religious duties. The Act does not say this leave is paid." },
        { label: "Weekly holiday", text: "Since the 2025 amendment, an employee who works six days a week gets the seventh as a paid holiday; one on a five- or four-day week gets the remaining days as paid holidays. Establishments may stay open on every day of the year unless the government directs otherwise." },
        { label: "Who is covered", text: "Shops, commercial establishments, restaurants, cinemas and theatres. Government offices, banks, mines and some public utilities are outside the Act. Since 2025, registration applies to establishments employing five or more." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "No holidays Act", text: "Meghalaya has no Act giving factory workers national or festival holidays, and the Shops Act does not cover factories." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Working a holiday", text: "The Act sets no extra pay for working on one of the four holidays. Overtime is paid at twice the ordinary rate of wages." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Meghalaya's Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid holidays must a shop give in Meghalaya?",
      answer: "Four a year: 26 January, 1 May, 15 August and 2 October, under section 14 of the Shops and Establishment Act. Each employee can also take up to three days of leave a year for religious ceremonies.",
    },
    {
      question: "How many public holidays are there in Meghalaya in 2027?",
      answer: "23 general holidays, notified on 15 October 2026, with four days for Christmas from 24 to 27 December. Each employee can also take any 2 of the 10 restricted holidays. The list closes state government offices; shops follow the Shops Act's four holidays.",
    },
    {
      question: "What if an employee works on a holiday in Meghalaya?",
      answer: "The Shops Act sets no holiday pay rule for working on 26 January, 1 May, 15 August or 2 October. It pays overtime at twice the ordinary rate of wages.",
    },
  ],
  sourceIds: ["ml-hol-2027", "ml-hol-2026", "ml-hol-2026-bakrid", "ml-hol-2026-corrigendum", "ml-hol-2026-compensatory", "ml-shops-act-2003", "osh-code-2020"],
  sources: [
    {
      id: "ml-hol-2027",
      title: "General, local, special and restricted holidays for 2027, and public holidays under the Negotiable Instruments Act (Annexures I and II)",
      number: "No. GAA.87/2026/18",
      date: "2026-10-15",
      authority: "General Administration (A) Department, Government of Meghalaya",
      url: "https://www.meghalaya.gov.in/sites/default/files/holiday_files/GAA_87_2026_18.pdf",
    },
    {
      id: "ml-hol-2026",
      title: "General, local, special and restricted holidays for 2026, and public holidays under the Negotiable Instruments Act (Annexures I and II)",
      number: "No. GAA.78/2025/23",
      date: "2025-10-21",
      authority: "General Administration (A) Department, Government of Meghalaya",
      url: "https://www.meghalaya.gov.in/sites/default/files/holiday_files/GAA_78_2025_23.pdf",
    },
    {
      id: "ml-hol-2026-bakrid",
      title: "Corrigendum: Id-ul-Zuha (Bakrid) 2026 to be read as 28 May in Annexures I and II",
      number: "No. GAA.78/2025/44",
      date: "2026-05-21",
      authority: "General Administration (A) Department, Government of Meghalaya",
      url: "https://www.meghalaya.gov.in/meghalaya/sites/default/files/circulars/GAA_78_2025_44.pdf",
    },
    {
      id: "ml-hol-2026-corrigendum",
      title: "Corrigendum: Maha Navami and Maha Dashami 2026 to be read as 20 and 21 October",
      number: "No. GAA.78/2025/47",
      date: "2026-10-05",
      authority: "General Administration (A) Department, Government of Meghalaya",
      url: "https://www.meghalaya.gov.in/sites/default/files/circulars/GAA_78_2025_47.pdf",
    },
    {
      id: "ml-hol-2026-compensatory",
      title: "Office order: all State Government offices and Revenue and Magisterial Courts closed on 28, 29 and 31 December 2026 as compensatory holidays, and open on 27 February, 13 March and 27 March 2027 in their place",
      number: "No. GAA.33/98/Pt/100",
      date: "2026-12-04",
      authority: "General Administration Department, Government of Meghalaya",
      url: "https://meghalaya.gov.in/sites/default/files/circulars/GAA_33_98_Pt_100.pdf",
    },
    {
      id: "ml-shops-act-2003",
      title: "Meghalaya Shops and Establishment Act, 2003, with the Amendment Act, 2025 appended (section 13: leave for religious ceremonies; section 14: paid holidays on 26 January, 1 May, 15 August and 2 October)",
      number: "Meghalaya Act 4 of 2004",
      date: "2004-04-02",
      authority: "Government of Meghalaya (PRS Legislative Research copy)",
      url: "https://prsindia.org/files/bills_acts/acts_states/meghalaya/2004/2004MG4.pdf",
    },
  ],
  hub: { list: "23 holidays, notified 15 Oct 2026", factory: "4 a year for shops: national days only" },
  checked: "2026-12-22",
};
