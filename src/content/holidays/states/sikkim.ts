import type { HolidayStateDetail } from "../types";

/**
 * Sikkim, read on 2 Dec 2026 against the Sikkim Shops and Commercial
 * Establishments Act, 1983 (Act 6 of 1983) with the Amendment Act 19 of 2022
 * appended (ss.2(11), 17, 49 to 52), in PRS Legislative Research's copy. The
 * Act gives no paid national or festival holidays: its "holidays with wages"
 * (s.49) are 20 days of annual leave after twelve months' service, with 12
 * days' sickness and 12 days' casual leave; s.17 sets the weekly closing day
 * and lets an employer whose closing day falls on a public festival open
 * then and close within three days either side. No Sikkim Act giving
 * factory workers national or festival holidays was found.
 *
 * 2026: Home Department notification No. 89/Home/2025 of 10 Oct 2025
 * (Gazette Extraordinary No. 391, 11 Oct 2025: 41 occasions, 49 days, and 7
 * restricted holidays), a scan read by eye, with No. 15/Home/2026 of
 * 21 Feb 2026 (Gazette No. 55) moving Holi to 4 March while 3 March stays a
 * holiday for Bhumchu; both from sikkim.gov.in's gazette archive. The
 * restricted list prints Chhat Puja as "15th November, 2026 Tuesday"; the
 * date is kept (15 November 2026 is a Sunday).
 *
 * 2027: Home Department notification of 13 Oct 2026 (File No.
 * Home/Confdl./135/2026), read on 19 Dec 2026 from the signed notification
 * as Comply4HR published it (3 pages: the schedule of 41 occasions, the
 * 2028 carry-over and 7 restricted holidays; issued under R. Telang, Chief
 * Secretary, and signed under the Home Department seal by the Joint
 * Secretary (Confdl.); received by the Water Resources Department on
 * 15 Oct 2026), OCR'd at 400 dpi and every row read by eye. No government
 * host had it on 19 Dec 2026: not the gazette archive on sikkim.gov.in
 * (searched for "holiday", "Public Holidays", "2027" and the number; its
 * newest Home Department upload is No. 79/Home/2026), its notifications
 * page, ipr.sikkim.gov.in or home.sikkim.gov.in. The number is filled in
 * by hand and reads 107/Home/2026; The Voice of Sikkim and SarkariJobs give
 * 07/Home/2026, which is the number of the Home Department's notification
 * of 23 Jan 2026 remitting prisoners' sentences (Gazette No. 33 of
 * 31 Jan 2026, on sikkim.gov.in), so 107 is kept. Two occasions sharing a row (Sonam
 * Lochhar and Losar; Puhgal Parim and Teyongshi Sirijunga Sawan Tongnam;
 * Sakewa and Barahimijong; Losoong/Namsoong and Tamu Lochar on 30 Dec) are
 * one entry, so each public entry is one day. The schedule's total reads
 * 45 days, but its rows add up to 44 (checked twice; The Voice of Sikkim
 * prints the same rows and the same 45); the page counts the 44 dates.
 * Every printed weekday agrees with the calendar. Left out of the list: the
 * notification's "Year: 2028" table (Losoong/Namsoong on 1 Jan 2028, Nyenpa
 * Guzom on 3 and 4 Jan 2028), outside HOLIDAY_YEARS; it is in
 * restrictedNote. Every date, the 2028 days and the 7 restricted agree
 * with The Voice of Sikkim (19 Nov 2026) and SarkariJobs (13 Dec 2026).
 * Replace the source with the Gazette copy once sikkim.gov.in posts it
 * (still not there on 22 Dec 2026). Published 22 Dec 2026 on the owner's
 * rule for Karnataka 2027 (a signed scan published by a third party, with
 * our copy on cdn.vayasyaseva.com).
 *
 * Left out: the bank holidays notification (No. 96/Home/2025), a separate
 * list, and rule 3 of the Shops Rules, 1984 (festivals on which the State
 * may exempt establishments from the Act), read only in an unofficial copy.
 */
export const holidayState: HolidayStateDetail = {
  slug: "sikkim",
  name: "Sikkim",
  lists: {
    2027: {
      sourceId: "sk-hol-2027",
      notified: "Home Department notification No. 107/Home/2026, 13 October 2026",
      restrictedNote:
        "Each government employee may take only one of the 7 restricted holidays. Every second and fourth Saturday is a holiday as well. The notification's total reads 45 days, but its dates add up to the 44 here. The Losoong/Namsoong break runs on to 1 January 2028, and the same notification gives Nyenpa Guzom on 3 and 4 January 2028.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "public" },
        { date: "2027-01-15", name: "Maghe Sankranti", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-07", name: "Sonam Lochhar / Losar", kind: "public" },
        { date: "2027-02-20", name: "Bhumchu", kind: "public" },
        { date: "2027-02-26", name: "Akhil Sikkim Khas Chettri Bahun Kalyan Sangh's Foundation Day", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-22", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar Jayanti", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami (Chaite Dasain)", kind: "public" },
        { date: "2027-05-01", name: "Labour Day", kind: "restricted" },
        { date: "2027-05-16", name: "State Day", kind: "public" },
        { date: "2027-05-20", name: "Shyadar Pidar", kind: "public" },
        { date: "2027-05-25", name: "Ubhauli Sakewa", kind: "restricted" },
        { date: "2027-05-29", name: "Birthday of Late Tenzing Norgay Sherpa", kind: "restricted" },
        { date: "2027-06-18", name: "Saga Dawa", kind: "public" },
        { date: "2027-07-06", name: "Birthday of H.H. the Dalai Lama", kind: "restricted" },
        { date: "2027-07-13", name: "Bhanu Jayanti", kind: "public" },
        { date: "2027-07-27", name: "Sarathi (Chalak) Diwas", kind: "restricted" },
        { date: "2027-08-06", name: "Drukpa Tshe-zi", kind: "public" },
        { date: "2027-08-08", name: "Tendong Lho Rum Faat", kind: "public" },
        { date: "2027-08-11", name: "Guru Rimpoche's Thungkar Tshechu", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-20", name: "Nepali Bhasa Manyata Diwas", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami", kind: "public" },
        { date: "2027-09-03", name: "Teej (Haritalika)", kind: "public" },
        { date: "2027-09-14", name: "Indrajatra", kind: "public" },
        { date: "2027-09-15", name: "Pang Lhabsol", kind: "public" },
        { date: "2027-10-02", name: "Gandhi Jayanti", kind: "public" },
        { date: "2027-10-05", name: "Birthday of Late Nar Bahadur Bhandari, former Chief Minister", kind: "public" },
        { date: "2027-10-08", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2027-10-09", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2027-10-10", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2027-10-11", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2027-10-12", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2027-10-29", name: "Laxmi Puja (Deepawali)", kind: "public" },
        { date: "2027-10-30", name: "Laxmi Puja (Deepawali)", kind: "public" },
        { date: "2027-10-31", name: "Laxmi Puja (Deepawali)", kind: "public" },
        { date: "2027-11-04", name: "Chhat Puja", kind: "restricted" },
        { date: "2027-11-20", name: "Lhabab Duechen", kind: "public" },
        { date: "2027-11-23", name: "Birth anniversary of Shri Satya Sai Baba of Puttaparthi", kind: "restricted" },
        { date: "2027-12-13", name: "Puhgal Parim / Teyongshi Sirijunga Sawan Tongnam", kind: "public" },
        { date: "2027-12-15", name: "Chasok Tongnam", kind: "public" },
        { date: "2027-12-18", name: "Sakewa / Barahimijong", kind: "public" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
        { date: "2027-12-26", name: "Kagyed Dance", kind: "public" },
        { date: "2027-12-28", name: "Losoong / Namsoong", kind: "public" },
        { date: "2027-12-29", name: "Losoong / Namsoong", kind: "public" },
        { date: "2027-12-30", name: "Losoong / Namsoong and Tamu Lochar", kind: "public" },
        { date: "2027-12-31", name: "Losoong / Namsoong", kind: "public" },
      ],
      secondary: [
        { publisher: "The Voice of Sikkim", url: "https://www.voiceofsikkim.com/sikkim-government-almanac-2027/", date: "2026-11-19", agrees: "all 44 days, the 2028 days and the 7 restricted holidays (it gives the number as 07/Home/2026)" },
        { publisher: "SarkariJobs", url: "https://www.sarkarijobs.com/government-holidays/india-2027/sikkim/", date: "2026-12-13", agrees: "all 44 days and the 7 restricted holidays" },
      ],
    },
    2026: {
      sourceId: "sk-hol-2026",
      notified: "Home Department notification No. 89/Home/2025, 10 October 2025, with No. 15/Home/2026, 21 February 2026",
      restrictedNote:
        "Each government employee may take only one of the 7 restricted holidays. Second and fourth Saturdays are holidays as well. Holi was moved to 4 March by the notification of 21 February 2026; 3 March stayed a holiday for Bhumchu.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "public" },
        { date: "2026-01-15", name: "Maghe Sankranti", kind: "public" },
        { date: "2026-01-19", name: "Sonam Lochhar", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-18", name: "Losar", kind: "public" },
        { date: "2026-02-26", name: "Akhil Sikkim Khas Chettri Bahun Kalyan Sangh's Foundation Day", kind: "public" },
        { date: "2026-03-03", name: "Bhumchu", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-27", name: "Ram Navami (Chaite Dasain)", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar Jayanti", kind: "public" },
        { date: "2026-05-01", name: "Shyadar Pidar", kind: "public" },
        { date: "2026-05-01", name: "Labour Day", kind: "restricted" },
        { date: "2026-05-07", name: "Ubhauli Sakewa", kind: "restricted" },
        { date: "2026-05-16", name: "State Day", kind: "public" },
        { date: "2026-05-29", name: "Birthday of Late Tenzing Norgay Sherpa", kind: "restricted" },
        { date: "2026-05-31", name: "Saga Dawa", kind: "public" },
        { date: "2026-07-06", name: "Birthday of H.H. the Dalai Lama", kind: "restricted" },
        { date: "2026-07-13", name: "Bhanu Jayanti", kind: "public" },
        { date: "2026-07-18", name: "Drukpa Tshe-zi", kind: "public" },
        { date: "2026-07-24", name: "Guru Rimpoche's Thungkar Tshechu", kind: "public" },
        { date: "2026-07-27", name: "Sarathi (Chalak) Diwas", kind: "restricted" },
        { date: "2026-08-08", name: "Tendong Lho Rum Faat", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-20", name: "Nepali Bhasa Manyata Diwas", kind: "public" },
        { date: "2026-08-28", name: "Pang Lhabsol", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-14", name: "Teej (Haritalika)", kind: "public" },
        { date: "2026-09-25", name: "Indrajatra", kind: "public" },
        { date: "2026-10-02", name: "Gandhi Jayanti", kind: "public" },
        { date: "2026-10-05", name: "Birthday of Late Nar Bahadur Bhandari, former Chief Minister", kind: "public" },
        { date: "2026-10-19", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2026-10-20", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2026-10-21", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2026-10-22", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2026-10-23", name: "Durga Puja (Dasain)", kind: "public" },
        { date: "2026-11-01", name: "Lhabab Duechen", kind: "public" },
        { date: "2026-11-09", name: "Laxmi Puja (Deepawali)", kind: "public" },
        { date: "2026-11-10", name: "Laxmi Puja (Deepawali)", kind: "public" },
        { date: "2026-11-11", name: "Laxmi Puja (Deepawali)", kind: "public" },
        { date: "2026-11-15", name: "Chhat Puja", kind: "restricted" },
        { date: "2026-11-23", name: "Birth anniversary of Shri Satya Sai Baba of Puttaparthi", kind: "restricted" },
        { date: "2026-11-30", name: "Sakewa", kind: "public" },
        { date: "2026-12-07", name: "Kagyed Dance", kind: "public" },
        { date: "2026-12-09", name: "Losoong / Namsoong", kind: "public" },
        { date: "2026-12-10", name: "Losoong / Namsoong", kind: "public" },
        { date: "2026-12-11", name: "Losoong / Namsoong", kind: "public" },
        { date: "2026-12-12", name: "Losoong / Namsoong", kind: "public" },
        { date: "2026-12-13", name: "Losoong / Namsoong", kind: "public" },
        { date: "2026-12-14", name: "Losoong / Namsoong", kind: "public" },
        { date: "2026-12-15", name: "Nyengpa Guzom / Chasok Tongnam", kind: "public" },
        { date: "2026-12-16", name: "Nyengpa Guzom", kind: "public" },
        { date: "2026-12-23", name: "Puhgal Parim / Teyongsi Sirijunga Sawan Tongnam", kind: "public" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
        { date: "2026-12-28", name: "Barahimijong", kind: "public" },
        { date: "2026-12-30", name: "Tamu Lochar", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/sikkim", agrees: "all 50 days, Holi on 4 March, the 7 restricted holidays and both notification numbers" },
        { publisher: "MySarkariNaukri", url: "https://www.mysarkarinaukri.com/en/sikkim-government-holiday-list", date: "2026-09-01", agrees: "every date and the 7 restricted holidays as first notified in No. 89/Home/2025, with Holi on 3 March before the change" },
      ],
    },
  },
  factory: {
    act: "Sikkim Shops and Commercial Establishments Act, 1983",
    national: 0,
    festival: 0,
    total: 0,
    compulsory: [],
    workRule: "none",
  },
  title: "Sikkim Holiday List 2027: 44 Holidays, Shop Rules",
  description:
    "Sikkim's 2027 list: 44 public and 7 restricted holidays for state offices. Its Shops Act sets no paid festival holidays: a weekly day off and 20 days' leave.",
  heading: "Holidays in Sikkim, 2027.",
  lede: "The state's 2027 list closes its offices on 44 days, Losoong and Namsoong among them, with 7 restricted holidays and every second and fourth Saturday. Private employers follow a different rule: Sikkim's Shops Act gives no paid national or festival holidays, only a weekly closing day and 20 days of annual leave with wages.",
  glance: [
    { label: "Public holidays in 2027", note: "days, state offices", value: "44", key: true },
    { label: "Paid festival holidays", note: "under the Shops Act", value: "None" },
    { label: "Annual leave with wages", note: "after 12 months' service", value: "20 days" },
    { label: "Weekly closing", note: "day fixed by the employer", value: "1 day" },
  ],
  updatedFrom: "Sikkim's 2027 and 2026 holiday notifications and its Shops and Commercial Establishments Act",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "No fixed holidays", text: "The Sikkim Shops and Commercial Establishments Act, 1983 names no national or festival days on which employees must be given a paid holiday. The State can raise the number of annual holidays by notification." },
        { label: "Weekly closing", text: "Every shop or establishment closes one day a week. The employer picks the day at the start of the year, tells the Inspector and displays it on the premises." },
        { label: "Festival on the closing day", text: "If the weekly closing day falls on a public festival, the employer may open that day and close on another within three days before or after, telling the Inspector at least seven clear days before the festival." },
        { label: "Annual leave", text: "After twelve months' continuous service, 20 days of holidays with wages in the next twelve months, which can build up to 60 days. Employees also get up to 12 days' sickness leave and 12 days' casual leave with wages a year." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "No holidays Act", text: "Sikkim has no Act giving factory workers national or festival holidays, and the Shops Act does not cover factories." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Annual holidays and leave are paid at the daily average of the employee's wages for the days worked in the three months before, leaving out overtime." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Sikkim's Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "Do shops in Sikkim have to give paid national holidays?",
      answer: "The Shops and Commercial Establishments Act, 1983 does not name any. It requires a weekly closing day and 20 days of annual leave with wages after a year's service, with sickness and casual leave besides.",
    },
    {
      question: "How many government holidays are there in Sikkim in 2027?",
      answer: "44 days for state government offices, public sector undertakings and educational institutions, besides every second and fourth Saturday, and 7 restricted holidays, of which an employee may take one. The Home Department notified them on 13 October 2026; the notification's total line reads 45 days, but its dates add up to 44. Losoong and Namsoong run from 28 December 2027 to 1 January 2028. The list closes state government offices; shops follow the Shops Act above.",
    },
    {
      question: "How many public holidays did Sikkim have in 2026?",
      answer: "50 days for state government offices: the 49 notified on 10 October 2025, and Holi, moved to 4 March in February 2026 while 3 March stayed a holiday for Bhumchu. Each employee could also take one of 7 restricted holidays.",
    },
  ],
  sourceIds: ["sk-hol-2027", "sk-hol-2026", "sk-hol-2026-holi", "sk-shops-act-1983", "osh-code-2020"],
  sources: [
    {
      id: "sk-hol-2027",
      title: "Public holidays in all government offices, public sector undertakings and educational institutions for 2027, and restricted holidays (the signed notification, as Comply4HR published it; no government host had it on 19 December 2026)",
      number: "No. 107/Home/2026",
      date: "2026-10-13",
      authority: "Home Department, Government of Sikkim",
      url: "https://comply4hr.com/noti/2016/SIKSNE2026Oct13.pdf",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/sikkim/sk-hol-2027-a890a9a7.pdf",
    },
    {
      id: "sk-hol-2026",
      title: "Public holidays in all government offices, public sector undertakings and educational institutions for 2026, and restricted holidays (Sikkim Government Gazette Extraordinary No. 391)",
      number: "No. 89/Home/2025",
      date: "2025-10-10",
      authority: "Home Department, Government of Sikkim",
      url: "https://sikkim.gov.in/uploads/Gazette/391_20251105.pdf",
    },
    {
      id: "sk-hol-2026-holi",
      title: "Holi 2026 moved to 4 March, with 3 March kept for Bhumchu (Sikkim Government Gazette Extraordinary No. 55)",
      number: "No. 15/Home/2026",
      date: "2026-02-21",
      authority: "Home Department, Government of Sikkim",
      url: "https://sikkim.gov.in/uploads/Gazette/55_20260522.pdf",
    },
    {
      id: "sk-shops-act-1983",
      title: "Sikkim Shops and Commercial Establishments Act, 1983, with the Amendment Act, 2022 appended (section 17: weekly closing; section 49: holidays with wages; section 50: holiday pay)",
      number: "Sikkim Act 6 of 1983, as amended by Act 19 of 2022",
      date: "2022-09-12",
      authority: "Government of Sikkim (PRS Legislative Research copy)",
      url: "https://prsindia.org/files/bills_acts/acts_states/sikkim/1983/1983SK6.pdf",
    },
  ],
  hub: { list: "44 holidays, notified 13 Oct 2026", factory: "None: weekly closing and annual leave only" },
  checked: "2026-12-22",
};
