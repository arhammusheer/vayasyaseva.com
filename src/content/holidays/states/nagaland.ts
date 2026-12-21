import type { HolidayStateDetail } from "../types";

/**
 * Nagaland, read on 2 Dec 2026 against the Nagaland Shops and
 * Establishments Act, 1982 (Nagaland Act 5 of 1985; ss.11 to 14), in the
 * copy the state portal hosts (nagaland.gov.in, PRS's text), and the
 * Nagaland Shops and Establishments (Second Amendment) Ordinance, 2026
 * (Ordinance No. 3 of 2026, Gazette Extraordinary No. 104 of 13 Oct 2026,
 * read by OCR in the Printing and Stationery Directorate's compilation),
 * which substitutes ss.7, 10 and 11. Neither gives paid national or
 * festival holidays: s.11 as substituted gives one whole day of rest in
 * seven, without deduction, and up to three days' leave a year for
 * religious ceremonies, which the employee picks and which the Act does not
 * say is paid. No Nagaland Act giving factory workers national or festival
 * holidays was found. The First Amendment Act, 2025 (passed 10 Mar 2026,
 * per DIPR) was not read in its gazetted text.
 *
 * The 2027 list is Home Department notification No. GAB/GEN/16/2010(Pt)
 * of 1 Oct 2026 in the Nagaland Gazette of 15 Oct 2026, Part IIA (pp. 4 to
 * 6 of the Directorate's compilation on govtpress.nagaland.gov.in, a scan,
 * read from page images on 10 Dec 2026, each date checked against its
 * printed weekday): Annexure I, 15 general holidays over 24 days, one row
 * per day; Annexure II, 58 restricted holidays, one row per day; Annexure
 * III, 12 holidays under the Negotiable Instruments Act, all of them days
 * already in Annexure I, so only the 1 April closing of bank accounts is a
 * bank row. Checked (22 Dec 2026) against SarkariJobs (every general,
 * restricted and bank date) and factoHR (every general holiday day; of
 * Annexure II only the count and two dates), so the restricted dates have
 * one publisher beside the gazette. qppstudio and Hyring were dropped.
 *
 * Left out: the 2026 list (No. GAB/GEN/16/2010 (Pt), 29 Oct 2025; DIPR
 * noticed two corrections), in the Nagaland Gazette of 15 Dec 2025, Part
 * IIA (Annexures I to III, govtpress.nagaland.gov.in, found 9 Dec 2026),
 * not yet read.
 */
export const holidayState: HolidayStateDetail = {
  slug: "nagaland",
  name: "Nagaland",
  lists: {
    2027: {
      sourceId: "nl-hol-2027",
      notified: "Home Department notification No. GAB/GEN/16/2010(Pt), 1 October 2026 (Nagaland Gazette, Part IIA, 15 October 2026)",
      restrictedNote: "15 general holidays over 24 days, Christmas from 23 to 31 December among them; employees may take up to three days of the 58 restricted holidays, most of them tribal festivals. Banks close on 12 of the general holidays under the Negotiable Instruments Act (Christmas from 24 to 27 December) and on 1 April. Muslim holidays depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Milad-un-Nabi or Id-e-Milad (Prophet Mohammad's Birthday)", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami (Vaishnav)", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2027-10-08", name: "Dussehra (Durga Puja)", kind: "public" },
        { date: "2027-10-09", name: "Dussehra (Durga Puja)", kind: "public" },
        { date: "2027-10-29", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2027-11-14", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2027-12-01", name: "State Inauguration Day", kind: "public" },
        { date: "2027-12-23", name: "Christmas", kind: "public" },
        { date: "2027-12-24", name: "Christmas", kind: "public" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
        { date: "2027-12-26", name: "Christmas", kind: "public" },
        { date: "2027-12-27", name: "Christmas", kind: "public" },
        { date: "2027-12-28", name: "Christmas", kind: "public" },
        { date: "2027-12-29", name: "Christmas", kind: "public" },
        { date: "2027-12-30", name: "Christmas", kind: "public" },
        { date: "2027-12-31", name: "Christmas", kind: "public" },
        { date: "2027-01-05", name: "Thuni (Chakhesang)", kind: "restricted" },
        { date: "2027-01-07", name: "Chithuni (Mao)", kind: "restricted" },
        { date: "2027-01-13", name: "Poang Lüm (Chang)", kind: "restricted" },
        { date: "2027-01-13", name: "Aai-Sagi (Mech Kachari)", kind: "restricted" },
        { date: "2027-01-15", name: "Sökrönye (Chakhesang)", kind: "restricted" },
        { date: "2027-01-16", name: "Tsungkamneo (Yimkhiung)", kind: "restricted" },
        { date: "2027-01-17", name: "Mimkut (Kuki)", kind: "restricted" },
        { date: "2027-01-18", name: "Kuhlang-Nyi (Tikhir)", kind: "restricted" },
        { date: "2027-01-20", name: "Khaozaosie-Hok-Ah (Khiamniungan)", kind: "restricted" },
        { date: "2027-01-23", name: "Tsahyok-Nyi (Tikhir; women only)", kind: "restricted" },
        { date: "2027-01-27", name: "Bishu (Kachari)", kind: "restricted" },
        { date: "2027-02-11", name: "Basant Panchami / Sri Panchami", kind: "restricted" },
        { date: "2027-02-18", name: "Totino", kind: "restricted" },
        { date: "2027-02-25", name: "Sekrenyi (Angami)", kind: "restricted" },
        { date: "2027-03-11", name: "Mileinyi (Zeliang)", kind: "restricted" },
        { date: "2027-03-12", name: "Tsohsu (Sangtam)", kind: "restricted" },
        { date: "2027-04-01", name: "Kündanglüm (Chang)", kind: "restricted" },
        { date: "2027-04-01", name: "Aoleang (Konyak)", kind: "restricted" },
        { date: "2027-04-02", name: "Aoleang (Konyak)", kind: "restricted" },
        { date: "2027-04-01", name: "Phom Monyu", kind: "restricted" },
        { date: "2027-04-02", name: "Phom Monyu", kind: "restricted" },
        { date: "2027-04-03", name: "Holong Monglashi", kind: "restricted" },
        { date: "2027-04-13", name: "Manipur New Year's Day", kind: "restricted" },
        { date: "2027-04-15", name: "Vaisakhadi (Bengal) / Bahag Bihu (Assam)", kind: "restricted" },
        { date: "2027-04-16", name: "Wungthsunyo (Yimkhiung)", kind: "restricted" },
        { date: "2027-04-21", name: "Pochury Commemoration Day", kind: "restricted" },
        { date: "2027-04-24", name: "Tsukhenie (Chakhesang)", kind: "restricted" },
        { date: "2027-05-02", name: "Moatsu (Ao)", kind: "restricted" },
        { date: "2027-05-03", name: "Woplong", kind: "restricted" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-06-06", name: "Phom Day", kind: "restricted" },
        { date: "2027-06-16", name: "Muharram", kind: "restricted" },
        { date: "2027-07-08", name: "Tuluni (Sumi)", kind: "restricted" },
        { date: "2027-07-31", name: "Naknyulüm (Chang)", kind: "restricted" },
        { date: "2027-08-01", name: "Tsungremmong (Ao)", kind: "restricted" },
        { date: "2027-08-02", name: "Tsungremmong (Ao)", kind: "restricted" },
        { date: "2027-08-07", name: "Biam (Khiamniungan)", kind: "restricted" },
        { date: "2027-08-08", name: "Metumnyo (Yimkhiung)", kind: "restricted" },
        { date: "2027-08-13", name: "Patriot's Day (Manipur)", kind: "restricted" },
        { date: "2027-08-18", name: "Hunapungbi (Sangtam)", kind: "restricted" },
        { date: "2027-08-28", name: "Khoupfhünyi (Angami)", kind: "restricted" },
        { date: "2027-09-03", name: "Mungmung (Sangtam)", kind: "restricted" },
        { date: "2027-09-06", name: "Black Day (Pochury)", kind: "restricted" },
        { date: "2027-09-12", name: "Onam or Thiru Onam Day (Kerala)", kind: "restricted" },
        { date: "2027-09-28", name: "Lao-Ong Mo (Konyak)", kind: "restricted" },
        { date: "2027-10-05", name: "Tsokum (Khiamniungan)", kind: "restricted" },
        { date: "2027-10-05", name: "Yemshe (Pochury)", kind: "restricted" },
        { date: "2027-10-07", name: "Dussehra (Mahastami)", kind: "restricted" },
        { date: "2027-10-09", name: "Tsonglak-Nyi (Tikhir)", kind: "restricted" },
        { date: "2027-10-30", name: "Chaga Gadi (Liangmai)", kind: "restricted" },
        { date: "2027-10-31", name: "Chaga Gadi (Liangmai)", kind: "restricted" },
        { date: "2027-10-31", name: "Langsimnyi (Zeliang)", kind: "restricted" },
        { date: "2027-10-31", name: "Bhai Duj", kind: "restricted" },
        { date: "2027-11-01", name: "Chavang Kut (Kuki)", kind: "restricted" },
        { date: "2027-11-04", name: "Apikimti (Sumi)", kind: "restricted" },
        { date: "2027-11-05", name: "Apikimti (Sumi)", kind: "restricted" },
        { date: "2027-11-05", name: "Ningol Chakoba (Manipur)", kind: "restricted" },
        { date: "2027-11-06", name: "Tokhu Emong (Lotha)", kind: "restricted" },
        { date: "2027-11-07", name: "Tokhu Emong (Lotha)", kind: "restricted" },
        { date: "2027-11-14", name: "Ahuna (Sumi)", kind: "restricted" },
        { date: "2027-11-15", name: "Ahuna (Sumi)", kind: "restricted" },
        { date: "2027-11-21", name: "Wangala (Garo)", kind: "restricted" },
        { date: "2027-11-24", name: "Guru Teg Bahadur's Martyrdom Day", kind: "restricted" },
        { date: "2027-11-27", name: "Ngada (Rengma)", kind: "restricted" },
        { date: "2027-11-28", name: "Ngada (Rengma)", kind: "restricted" },
        { date: "2027-12-09", name: "Terhüni (Angami)", kind: "restricted" },
        { date: "2027-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
      ],
      secondary: [
        { publisher: "SarkariJobs", url: "https://www.sarkarijobs.com/government-holidays/india-2027/nagaland/", date: "2026-12-13", agrees: "all 24 general holiday days, all 58 restricted holidays and the Negotiable Instruments Act days with 1 April, date for date" },
        { publisher: "factoHR", url: "https://factohr.com/holiday-list-in-india/nagaland/", date: "2026-12-14", agrees: "all 15 general holidays over 24 days and the notification number; of the restricted holidays it gives the count and two dates" },
      ],
    },
  },
  factory: {
    act: "Nagaland Shops and Establishments Act, 1982",
    national: 0,
    festival: 0,
    total: 0,
    compulsory: [],
    workRule: "none",
  },
  title: "Nagaland Holiday List 2027: Shop and Factory Rules",
  description:
    "Nagaland's 2027 list: 15 general holidays over 24 days. The Shops Act sets no paid festival holidays: one rest day in seven and 3 days' religious leave.",
  heading: "Holidays in Nagaland, 2027.",
  lede: "Nagaland's Shops Act gives no paid national or festival holidays. It gives every employee one whole day of rest a week and up to three days' leave a year for religious ceremonies, on days the employee picks. The state's 2027 list closes its offices for 15 general holidays over 24 days, nine of them at Christmas.",
  glance: [
    { label: "Paid festival holidays", note: "under the Shops Act", value: "None", key: true },
    { label: "Weekly rest", note: "in every seven days, without deduction", value: "1 day" },
    { label: "Religious leave", note: "days a year, the employee picks", value: "3" },
    { label: "General holidays in 2027", note: "state offices, over 24 days", value: "15" },
  ],
  updatedFrom: "Nagaland's 2027 notification, its Shops and Establishments Act and its 2026 Ordinance",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "No fixed holidays", text: "The Nagaland Shops and Establishments Act, 1982 names no national or festival days on which employees must be given a paid holiday." },
        { label: "Weekly rest", text: "Since the Ordinance of October 2026, every employee gets at least one whole day of rest in each seven days. The employer fixes the day and may change it no more than once in three months. No wages are deducted for it, and no establishment has to close on any day." },
        { label: "Religious leave", text: "Each employee may take leave on up to three days a calendar year, of their own choosing, to attend religious ceremonies or perform religious duties. The Act does not say this leave is paid." },
        { label: "Annual leave", text: "After twelve months' continuous service, 16 days of privilege leave with wages, which can build up to 30 days, and up to 12 days' medical leave and 12 days' casual leave with wages a year." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "No holidays Act", text: "Nagaland has no Act giving factory workers national or festival holidays, and the Shops Act does not cover factories." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Leave wages", text: "Leave is paid at the daily average of the employee's full-time earnings in the month before, with dearness allowance and leaving out overtime and bonus." },
        { label: "Overtime", text: "Work beyond ten hours a day or 48 hours a week is paid at twice the ordinary rate. The Act sets no separate rate for working on a holiday." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Nagaland's Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "Do shops in Nagaland have to give paid national holidays?",
      answer: "The Shops and Establishments Act does not name any. It requires one whole day of rest in every seven, 16 days of privilege leave after a year's service, and up to three days' leave a year for religious ceremonies.",
    },
    {
      question: "Is Nagaland's 2027 holiday list out?",
      answer: "Yes. The Home Department notified it on 1 October 2026 and it was published in the Nagaland Gazette of 15 October 2026: 15 general holidays over 24 days, Christmas from 23 to 31 December among them, and 58 restricted holidays, of which an employee may take three days. It closes state government offices; shops follow the Shops Act.",
    },
    {
      question: "What if an employee works on a holiday in Nagaland?",
      answer: "The Shops Act sets no holiday pay rule. Hours beyond ten a day or 48 a week are overtime, paid at twice the ordinary rate.",
    },
  ],
  sourceIds: ["nl-hol-2027", "nl-shops-act-1982", "nl-shops-ordinance-2026", "osh-code-2020"],
  sources: [
    {
      id: "nl-hol-2027",
      title: "General holidays (Annexure I), restricted holidays (Annexure II) and public holidays under the Negotiable Instruments Act (Annexure III) for 2027, Nagaland Gazette, Part IIA, 15 October 2026, in the Directorate's compilation for October 2026 (pp. 4 to 6)",
      number: "No. GAB/GEN/16/2010(Pt)",
      date: "2026-10-01",
      authority: "Home Department, Government of Nagaland",
      url: "https://govtpress.nagaland.gov.in/wp-content/uploads/2026/11/15-October-GB-1_compressed.pdf",
    },
    {
      id: "nl-shops-act-1982",
      title: "Nagaland Shops and Establishments Act, 1982 (section 11: weekly holidays and leave for religious purposes; section 13: annual leave with wages; section 14: wages during leave)",
      number: "Nagaland Act 5 of 1985",
      date: "1985-01-01",
      authority: "Government of Nagaland (state portal copy of PRS's text)",
      url: "https://www.nagaland.gov.in/storage/PostFiles/The-Nagaland-Shops-and-Establishments-Act-1982.pdf",
    },
    {
      id: "nl-shops-ordinance-2026",
      title: "Nagaland Shops and Establishments (Second Amendment) Ordinance, 2026 (section 7: overtime at twice the ordinary rate; section 11: weekly rest and three days' religious leave), Nagaland Gazette Extraordinary No. 104, in the Directorate's compilation for October 2026",
      number: "Ordinance No. 3 of 2026; LAW/ORD/2-3/2026",
      date: "2026-10-13",
      authority: "Department of Law and Justice, Government of Nagaland",
      url: "https://govtpress.nagaland.gov.in/wp-content/uploads/2026/11/15-October-GB-1_compressed.pdf",
    },
  ],
  hub: { list: "15 holidays, notified 1 Oct 2026", factory: "None: weekly rest and religious leave only" },
  checked: "2026-12-22",
};
