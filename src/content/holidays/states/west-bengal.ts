import type { HolidayStateDetail } from "../types";

/**
 * West Bengal, read on 2 Dec 2026 against the West Bengal Shops and
 * Establishments Act, 1963 (ss.2, 4, 5, 11 and 13) and the Rules, 1964
 * (rr.11, 12, 37 to 39), both in the Labour Department's copies (scans of
 * the West Bengal Labour Gazette, 2011, read by OCR; the 2015 Amendment Act
 * the Department lists beside the Act was not in the copy and was not
 * read). West Bengal has no national and festival holidays Act: none is
 * among the Acts the Labour Commissionerate and the Directorate of
 * Factories list as theirs. The Shops Act fixes no holiday days; s.13's
 * Explanation makes work on a day the State notifies as a national holiday
 * overtime, paid at twice the ordinary rate. The notification naming those
 * days was not found in an official copy, so no days are listed as fixed.
 *
 * 2026: Finance (Audit) Department notification No. 4188-F(P2) of 27 Nov
 * 2025, one notification in three lists: List I, 27 public holidays under
 * the Negotiable Instruments Act (with the 1 April closing of bank accounts,
 * banks only); List II, 23 days state offices close under the Government's
 * orders, which are not NI Act holidays (Karam Puja "to be notified later";
 * left out); List III, two sectional holidays, shown as restricted. Days
 * marked (**) apply only to offices that do not take Saturdays off; kept as
 * printed. Festivals falling on Sundays, listed in the notes and not in the
 * lists, are left out. Read from the PDF text and an OCR, each date checked
 * against its printed weekday.
 *
 * 2027: Finance (Audit) Department notification No. 4418-F(P2) of 3 Dec
 * 2026, in the same three lists: List I, 28 public holidays under the
 * Negotiable Instruments Act (with the 1 April closing, banks only);
 * List II, 12 days state offices close (Karam Puja "to be notified later";
 * left out); List III, four sectional holidays, shown as restricted. Read
 * on 10 Dec 2026 from the PDF's OCR text layer and checked row by row
 * against the page images, each date against its printed weekday; (**)
 * days kept as printed, the Sunday festivals of note 2 and the footnoted
 * days (#, ##, ###), which fall on days already in the lists, left out.
 *
 * 2026, later changes, kept out of the list and named in its note: Id-ud-Zoha
 * moved to 28 May, 26 and 27 May cancelled (1814-F(P2), 22 May 2026); 6 July
 * declared an NI Act holiday for Dr Syama Prasad Mookerjee's 125th birth
 * anniversary (2268-F(P2), 23 Jun 2026); Viswakarma Puja declared for
 * 18 September (3446-F(P2), 14 Sep 2026, which does not cancel 17 September
 * in terms); Karam Puja fixed for 22 September (3479-F(P2), 16 Sep 2026;
 * finance.wb.gov.in no longer serves it, WBXPRESS does). Left out: one-day
 * and district orders (1 July half day for Doctors' Day; Manasa Puja in
 * Bankura and Purulia, 18 Aug) and the poll-day NI Act holidays for the
 * constituencies voting (1173-F(P2), 30 Mar 2026: 23 and 29 April;
 * 1681-F(P2), 14 May 2026: Falta re-poll, 21 May; 3425-F(P2), 14 Sep 2026:
 * Rejinagar and Nandigram, 6 October).
 */
export const holidayState: HolidayStateDetail = {
  slug: "west-bengal",
  name: "West Bengal",
  lists: {
    2027: {
      sourceId: "wb-hol-2027",
      notified: "Finance (Audit) Department notification No. 4418-F(P2), 3 December 2026",
      restrictedNote:
        "Lists I and II of the notification: 28 public holidays under the Negotiable Instruments Act, which close banks too, and 12 days state offices close under the Government's own orders; the four restricted rows are sectional holidays for the communities named. Days falling on a Sunday, Independence Day among them, are left out of the lists, and Karam Puja is to be notified later. Muslim holidays depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "public" },
        { date: "2027-01-12", name: "Birthday of Swami Vivekananda", kind: "public" },
        { date: "2027-01-15", name: "Prakash Purab of Guru Gobind Singh Ji (Sikh employees only)", kind: "restricted" },
        { date: "2027-01-23", name: "Netaji's Birthday", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Saraswati Puja (Sree Panchami)", kind: "public" },
        { date: "2027-02-20", name: "Birthday of Bir Chilarai (North Bengal districts only)", kind: "public" },
        { date: "2027-02-20", name: "Birthday of Guru Rabidas (his followers only)", kind: "restricted" },
        { date: "2027-03-06", name: "Shivaratri", kind: "public" },
        { date: "2027-03-10", name: "Eid-ul-Fitr", kind: "public" },
        { date: "2027-03-22", name: "Doljatra", kind: "public" },
        { date: "2027-03-23", name: "Holi (day after Doljatra)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-03-27", name: "Easter Saturday (Christians only)", kind: "restricted" },
        { date: "2027-04-01", name: "Yearly closing of bank accounts (banks only)", kind: "bank" },
        { date: "2027-04-14", name: "Birthday of Dr B. R. Ambedkar", kind: "public" },
        { date: "2027-04-15", name: "Bengali New Year's Day (Nababarsha)", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-01", name: "May Day", kind: "public" },
        { date: "2027-05-17", name: "Id-ud-Zoha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-16", name: "Muharram", kind: "public" },
        { date: "2027-06-30", name: "Hul Diwas (Adibasi (Santhal) employees only)", kind: "restricted" },
        { date: "2027-07-05", name: "Rathayatra", kind: "public" },
        { date: "2027-07-06", name: "Birthday of Dr Syama Prasad Mookerjee", kind: "public" },
        { date: "2027-07-13", name: "Birthday of Poet Bhanu Bhakt (Darjeeling and Kalimpong districts only)", kind: "public" },
        { date: "2027-08-17", name: "Rakhi Bandhan", kind: "public" },
        { date: "2027-08-25", name: "Janmastami", kind: "public" },
        { date: "2027-09-17", name: "Viswakarma Puja", kind: "public" },
        { date: "2027-09-29", name: "Mahalaya", kind: "public" },
        { date: "2027-10-02", name: "Birthday of Gandhiji", kind: "public" },
        { date: "2027-10-05", name: "Durga Puja, Maha Shashthi", kind: "public" },
        { date: "2027-10-06", name: "Durga Puja, Maha Saptami", kind: "public" },
        { date: "2027-10-07", name: "Durga Puja, Maha Astami", kind: "public" },
        { date: "2027-10-08", name: "Durga Puja, Maha Nabami", kind: "public" },
        { date: "2027-10-09", name: "Durga Puja, Maha Nabami", kind: "public" },
        { date: "2027-10-11", name: "Additional day for Durga Puja", kind: "public" },
        { date: "2027-10-15", name: "Lakshmi Puja", kind: "public" },
        { date: "2027-10-28", name: "Kali Puja", kind: "public" },
        { date: "2027-10-29", name: "Additional day for Kali Puja", kind: "public" },
        { date: "2027-11-04", name: "Chhat Puja", kind: "public" },
        { date: "2027-11-05", name: "Additional day for Chhat Puja", kind: "public" },
        { date: "2027-11-15", name: "Birthday of Birsa Munda", kind: "public" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "WBXPRESS", url: "https://wbxpress.com/holiday-list-west-bengal-government-employees-2027/", agrees: "every date in Lists I, II and III, the Sunday festivals, the bank closing and the notification number" },
        { publisher: "WBPAY", url: "https://wbpay.in/en/orders/4418-fp2-west-bengal-holiday-list-2027/", agrees: "every date in Lists I, II and III, the Sunday festivals, the bank closing and the notification number and date" },
      ],
    },
    2026: {
      sourceId: "wb-hol-2026",
      notified: "Finance (Audit) Department notification No. 4188-F(P2), 27 November 2025",
      restrictedNote:
        "Lists I and II of the notification: 27 public holidays under the Negotiable Instruments Act, which close banks too, and 23 days state offices close under the Government's own orders; the two restricted rows are sectional holidays for Christian and Santhal employees. Changed later: Id-ud-Zoha moved to 28 May (26 and 27 May became working days), Viswakarma Puja was declared for 18 September, Karam Puja was fixed for 22 September, and 6 July was added for Dr Syama Prasad Mookerjee's 125th birth anniversary.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "public" },
        { date: "2026-01-12", name: "Birthday of Swami Vivekananda", kind: "public" },
        { date: "2026-01-22", name: "Day before Saraswati Puja", kind: "public" },
        { date: "2026-01-23", name: "Netaji's Birthday", kind: "public" },
        { date: "2026-01-23", name: "Saraswati Puja (Sree Panchami)", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-04", name: "Shab-e-Barat", kind: "public" },
        { date: "2026-02-14", name: "Birthday of Thakur Panchanan Barma", kind: "public" },
        { date: "2026-03-03", name: "Doljatra", kind: "public" },
        { date: "2026-03-04", name: "Holi (day after Doljatra)", kind: "public" },
        { date: "2026-03-17", name: "Birthday of Shri Shri Harichand Thakur", kind: "public" },
        { date: "2026-03-20", name: "Day before Eid-ul-Fitr", kind: "public" },
        { date: "2026-03-21", name: "Eid-ul-Fitr", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-01", name: "Yearly closing of bank accounts (banks only)", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-04", name: "Easter Saturday (Christians only)", kind: "restricted" },
        { date: "2026-04-14", name: "Birthday of Dr B. R. Ambedkar", kind: "public" },
        { date: "2026-04-15", name: "Bengali New Year's Day (Nababarsha)", kind: "public" },
        { date: "2026-05-01", name: "May Day", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "public" },
        { date: "2026-05-09", name: "Birthday of Rabindranath Tagore", kind: "public" },
        { date: "2026-05-26", name: "Day before Id-ud-Zoha (Bakrid)", kind: "public" },
        { date: "2026-05-27", name: "Id-ud-Zoha (Bakrid)", kind: "public" },
        { date: "2026-06-26", name: "Muharram", kind: "public" },
        { date: "2026-06-30", name: "Hul Diwas (Adibasi (Santhal) employees only)", kind: "restricted" },
        { date: "2026-07-13", name: "Birthday of Poet Bhanu Bhakt (Darjeeling and Kalimpong districts only)", kind: "public" },
        { date: "2026-07-16", name: "Rathayatra", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Fateha-Dwaz-Daham", kind: "public" },
        { date: "2026-08-28", name: "Rakhi Bandhan", kind: "public" },
        { date: "2026-09-04", name: "Janmastami", kind: "public" },
        { date: "2026-09-17", name: "Viswakarma Puja", kind: "public" },
        { date: "2026-10-02", name: "Birthday of Gandhiji", kind: "public" },
        { date: "2026-10-10", name: "Mahalaya", kind: "public" },
        { date: "2026-10-15", name: "Durga Puja, Maha Chaturthi", kind: "public" },
        { date: "2026-10-16", name: "Durga Puja, Maha Panchami", kind: "public" },
        { date: "2026-10-17", name: "Durga Puja, Maha Shashthi", kind: "public" },
        { date: "2026-10-19", name: "Durga Puja, Maha Astami", kind: "public" },
        { date: "2026-10-20", name: "Durga Puja, Maha Nabami", kind: "public" },
        { date: "2026-10-21", name: "Durga Puja, Dasami", kind: "public" },
        { date: "2026-10-22", name: "Additional day for Durga Puja", kind: "public" },
        { date: "2026-10-23", name: "Additional day for Durga Puja", kind: "public" },
        { date: "2026-10-24", name: "Additional day for Durga Puja", kind: "public" },
        { date: "2026-10-26", name: "Additional day for Lakshmi Puja", kind: "public" },
        { date: "2026-11-09", name: "Additional day for Kali Puja", kind: "public" },
        { date: "2026-11-10", name: "Additional day for Kali Puja", kind: "public" },
        { date: "2026-11-11", name: "Bhratridwitiya", kind: "public" },
        { date: "2026-11-12", name: "Day after Bhratridwitiya", kind: "public" },
        { date: "2026-11-16", name: "Additional day for Chhat Puja", kind: "public" },
        { date: "2026-11-24", name: "Birthday of Guru Nanak", kind: "public" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "WBXPRESS", url: "https://wbxpress.com/holiday-list-west-bengal-government-employees-2026/", agrees: "every date in Lists I, II and III, the bank closing and the notification number" },
        { publisher: "greytHR", url: "https://www.greythr.com/wiki/acts/st-west-bengal/holidays/2026/", agrees: "all 27 List I holidays and the 1 April bank closing" },
      ],
    },
  },
  factory: {
    act: "West Bengal Shops and Establishments Act, 1963",
    national: 0,
    festival: 0,
    total: 0,
    compulsory: [],
    workRule: "double",
  },
  title: "West Bengal Holiday List 2027: Shop Rules",
  description:
    "West Bengal's 2027 list: 40 holidays for state offices. No festival holidays Act; shops close a day and a half a week and pay double on a national holiday.",
  heading: "Holidays in West Bengal, 2027.",
  lede: "West Bengal has no Act giving factories or shops paid national and festival holidays; its Shops Act gives a day and a half off each week and pays twice the wages for work on a day the State notifies as a national holiday. The 2027 list closes state offices on 40 days, 28 of them public holidays under the Negotiable Instruments Act that close banks too.",
  glance: [
    { label: "Paid festival holidays", note: "no holidays Act", value: "None", key: true },
    { label: "Weekly holiday", note: "shops and establishments, with wages", value: "1½ days" },
    { label: "Working a national holiday", note: "a day the State has notified", value: "Twice the wages" },
    { label: "Holidays in 2027", note: "days, state offices", value: "40" },
  ],
  updatedFrom: "West Bengal's 2027 notification and its Shops and Establishments Act and Rules",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "No fixed holidays", text: "The West Bengal Shops and Establishments Act, 1963 names no national or festival days on which shops and establishments must close or give a paid holiday." },
        { label: "Weekly holiday", text: "Every shop and commercial establishment closes entirely for a day and a half each week, and every employee gets a day and the half day next to it off. No wages are cut for it, even for staff paid only for days worked." },
        { label: "Notice", text: "The employer fixes the closing day and half day, changes them at most once a year, and displays them: the weekly closure in Form G, the employees' weekly holidays in Form H, with a copy to the Inspector." },
        { label: "Leave", text: "Each year, 10 days' casual leave on full pay and 14 days' sick leave on half pay; after each completed year, 14 days' privilege leave on full pay, which can build up to 28 days." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "No holidays Act", text: "West Bengal has no Act giving factory workers national or festival holidays. The Shops Act covers a factory's clerical department, not the shop floor." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Working a national holiday", text: "Work on a day the State Government has notified as a national holiday counts as overtime, paid at twice the ordinary rate of wages, or more where an agreement, award or custom gives more." },
        { label: "Overtime notice", text: "Tell the Inspector in Form T at least 24 hours before anyone works overtime; an establishment that cannot, for urgent business, posts the notice within 24 hours after the work." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. West Bengal's Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "Do factories and shops in West Bengal have to give paid festival holidays?",
      answer: "No West Bengal Act requires it. Shops and establishments close for a day and a half each week with wages, and employees get casual, sick and privilege leave; factories have no state holidays Act.",
    },
    {
      question: "What if an employee works on a national holiday?",
      answer: "Under the Shops Act, work on a day the State has notified as a national holiday is overtime, paid at twice the ordinary rate of wages, or at a higher rate an agreement, award or custom gives.",
    },
    {
      question: "Is West Bengal's 2027 holiday list out?",
      answer: "Yes. The Finance Department notified it on 3 December 2026 (No. 4418-F(P2)): 28 public holidays under the Negotiable Instruments Act, 12 more days state offices close, and four sectional holidays. Karam Puja's date is to be notified later. The 2026 list came on 27 November 2025.",
    },
  ],
  sourceIds: [
    "wb-hol-2027",
    "wb-hol-2026",
    "wb-hol-2026-bakrid",
    "wb-hol-2026-mookerjee",
    "wb-hol-2026-viswakarma",
    "wb-hol-2026-karam",
    "wb-hol-shops-act-1963",
    "wb-hol-shops-rules-1964",
    "osh-code-2020",
  ],
  sources: [
    {
      id: "wb-hol-2027",
      title: "List of holidays for 2027 (List I: public holidays under the Negotiable Instruments Act; List II: holidays under the State Government's orders; List III: sectional holidays)",
      number: "No. 4418-F(P2)",
      date: "2026-12-03",
      authority: "Finance (Audit) Department, Government of West Bengal",
      url: "https://finance.wb.gov.in/writereaddata/4418-F(P2).pdf",
    },
    {
      id: "wb-hol-2026",
      title: "List of holidays for 2026 (List I: public holidays under the Negotiable Instruments Act; List II: holidays under the State Government's orders; List III: sectional holidays)",
      number: "No. 4188-F(P2)",
      date: "2025-11-27",
      authority: "Finance (Audit) Department, Government of West Bengal",
      url: "https://finance.wb.gov.in/writereaddata/4188-F(P2).pdf",
    },
    {
      id: "wb-hol-2026-bakrid",
      title: "Id-ud-Zoha (Bakrid) 2026 moved to 28 May; the holidays on 26 and 27 May cancelled",
      number: "No. 1814-F(P2)",
      date: "2026-05-22",
      authority: "Finance Department (Audit Branch), Government of West Bengal",
      url: "https://finance.wb.gov.in/writereaddata/1814-F(P2).pdf",
    },
    {
      id: "wb-hol-2026-mookerjee",
      title: "6 July 2026 a public holiday under the Negotiable Instruments Act for the 125th birth anniversary of Dr Syama Prasad Mookerjee",
      number: "No. 2268-F(P2)",
      date: "2026-06-23",
      authority: "Finance Department (Audit Branch), Government of West Bengal",
      url: "https://finance.wb.gov.in/writereaddata/2268-F(P2).pdf",
    },
    {
      id: "wb-hol-2026-viswakarma",
      title: "Viswakarma Puja 2026: 18 September a State Government holiday in place of 17 September",
      number: "No. 3446-F(P2)",
      date: "2026-09-14",
      authority: "Finance Department (Audit Branch), Government of West Bengal",
      url: "https://finance.wb.gov.in/writereaddata/3446-F(P2).pdf",
    },
    {
      id: "wb-hol-2026-karam",
      title: "Karam Puja 2026: 22 September a State Government holiday",
      number: "No. 3479-F(P2)",
      date: "2026-09-16",
      authority: "Finance Department (Audit Branch), Government of West Bengal",
      url: "https://finance.wb.gov.in/writereaddata/3479%E2%80%93F(P2).pdf",
    },
    {
      id: "wb-hol-shops-act-1963",
      title: "West Bengal Shops and Establishments Act, 1963, as in the West Bengal Labour Gazette, 2011 (section 5: weekly closing and holiday with wages; section 11: leave; section 13: twice the wages for overtime, including work on a notified national holiday)",
      number: "West Bengal Act XIII of 1963",
      date: "1963-04-02",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/ActRules/1_%20West%20Bengal%20Shops%20%26%20Estt_%20Act%2C%201963.pdf",
    },
    {
      id: "wb-hol-shops-rules-1964",
      title: "West Bengal Shops and Establishments Rules, 1964 (rule 11: weekly closure notice in Form G; rule 12: weekly holidays notice in Form H; rule 38: overtime notice in Form T)",
      number: "Notification No. 2911-IR/IR-1(B)64",
      date: "1964-07-13",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/ActRules/2_%20West%20Bengal%20Shops%20%26%20Establishments%20Rule%2C%201964%281%29.pdf",
    },
  ],
  hub: { list: "40 holidays, notified 3 Dec 2026", factory: "None fixed: double pay on national days" },
  checked: "2026-12-10",
};
