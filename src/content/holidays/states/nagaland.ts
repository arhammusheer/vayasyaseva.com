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
 * Left out: the lists. The 2027 list (Home Department notification No.
 * GAB/GEN/16/2010(Pt), 1 Oct 2026: 15 general holidays over 24 days, 58
 * restricted, 12 under the Negotiable Instruments Act) is read from the
 * Nagaland Gazette of 15 Oct 2026 on govtpress.nagaland.gov.in, but no
 * other publisher's copy of it was found to check it against. The 2026
 * list (No. GAB/GEN/16/2010 (Pt), 29 Oct 2025; DIPR noticed two
 * corrections) is in the Nagaland Gazette of 15 Dec 2025, Part IIA
 * (Annexures I to III, govtpress.nagaland.gov.in, found 9 Dec 2026), not
 * yet read.
 */
export const holidayState: HolidayStateDetail = {
  slug: "nagaland",
  name: "Nagaland",
  lists: {},
  expected: {
    lastNotified: "29 October 2025",
    note: "Nagaland notified its 2026 list on 29 October 2025 and its 2027 list on 1 October 2026, published in the Nagaland Gazette of 15 October 2026. This page will carry the 2027 dates once they are checked against other publishers.",
  },
  factory: {
    act: "Nagaland Shops and Establishments Act, 1982",
    national: 0,
    festival: 0,
    total: 0,
    compulsory: [],
    workRule: "none",
  },
  title: "Nagaland Holidays 2027: Shop and Factory Rules",
  description:
    "Nagaland's Shops Act sets no paid national or festival holidays: staff get one rest day in seven and up to 3 days' leave a year for religious ceremonies.",
  heading: "Holidays in Nagaland, 2027.",
  lede: "Nagaland's Shops Act gives no paid national or festival holidays. It gives every employee one whole day of rest a week and up to three days' leave a year for religious ceremonies, on days the employee picks.",
  glance: [
    { label: "Paid festival holidays", note: "under the Shops Act", value: "None", key: true },
    { label: "Weekly rest", note: "in every seven days, without deduction", value: "1 day" },
    { label: "Religious leave", note: "days a year, the employee picks", value: "3" },
    { label: "Annual leave with wages", note: "after 12 months' service", value: "16 days" },
  ],
  updatedFrom: "Nagaland's Shops and Establishments Act and its 2026 Ordinance",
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
      answer: "Yes. The Home Department notified it on 1 October 2026 and it was published in the Nagaland Gazette of 15 October 2026. It closes state government offices; shops follow the Shops Act.",
    },
    {
      question: "What if an employee works on a holiday in Nagaland?",
      answer: "The Shops Act sets no holiday pay rule. Hours beyond ten a day or 48 a week are overtime, paid at twice the ordinary rate.",
    },
  ],
  sourceIds: ["nl-shops-act-1982", "nl-shops-ordinance-2026", "osh-code-2020"],
  sources: [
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
  hub: { list: "Notified 1 Oct 2026", factory: "None: weekly rest and religious leave only" },
  checked: "2026-12-09",
};
