import type { HolidayStateDetail } from "../types";

/**
 * Karnataka, read on 1 Dec 2026 against the Karnataka Industrial
 * Establishments (National and Festival Holidays) Act, 1963 as amended by
 * Act 28 of 1997 (ss.2(4), 3, 3-A, 4, 5 and the Schedule; Labour
 * Department copy) and the Rules, 1964 as amended by GSR 8 of 17 Jan 1998
 * (rr.4, 5, 6, 9; forms and returns omitted).
 *
 * The 2026 list (2 Dec 2026) is read from the page images of No. DPAR 16
 * HHL 2025 of 17 Nov 2025 (a 10-page scan, Kannada then English:
 * Notification-I, its annexure of restricted holidays, and Notification-II
 * under the Negotiable Instruments Act), in the copy every karnataka.gov.in
 * site links as "General holidays" from ceg.karnataka.gov.in. Its file name
 * says 2023 and the file is replaced each year, so it will carry the next
 * list once posted. 20 general, 21 restricted, and 1 April for banks. The
 * Valmiki Jayanthi change (DPAR 30 HHL 2026, 5 Oct 2026) is read in the
 * Karnataka State Administrative Tribunal's notice and is in restrictedNote;
 * a reported move of Mahaveera Jayanthi to 30 March (an order of 26 Mar
 * 2026, per hellobanker; the SSLC timetable moved a paper to 31 March for
 * it) was not found in a government copy and is left out. Every date agrees with greytHR and
 * Simpliance.
 *
 * The 2027 list (No. DPAR 12 HHL 2026, 21 Nov 2026) is read on 3 Dec 2026
 * from the signed notification as comply4hr.com published it (a 12-page
 * scan, Kannada then English: Notification-I, its annexure, Notification-II),
 * as no government copy was online. Owner decision, 3 Dec 2026: publish it,
 * as for Uttar Pradesh 2027. 18 general, 19 restricted, 1 April for banks;
 * every date and name agrees with NewsKarnataka (22 Nov 2026) and Timerfly
 * (26 Nov 2026). Our copy is kept at cdn.vayasyaseva.com; replace the source
 * with the government's copy once ceg.karnataka.gov.in posts it.
 */
export const holidayState: HolidayStateDetail = {
  slug: "karnataka",
  name: "Karnataka",
  lists: {
    2027: {
      sourceId: "ka-hol-2027",
      notified: "Department of Personnel and Administrative Reforms notifications I and II, No. DPAR 12 HHL 2026, 21 November 2026",
      restrictedNote: "State government employees may take up to two of the 19 restricted holidays. Festivals on a Sunday or a second or fourth Saturday are not listed: Mahaveera Jayanthi (18 April), Basaveshwara Jayanthi (9 May), Independence Day and Eid-Milad (15 August), Mahanavami and Ayudha Pooja (9 October), Vijayadashami (10 October) and Christmas (25 December). Kodagu district alone also has Kail Muhurtha (3 September), Tula Sankramana (18 October) and Huthri (13 December). Where a Muslim festival falls on another day, Muslim employees may take that day instead.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-15", name: "Makara Sankranti / Uttarayana Punyakala", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-15", name: "Madhwa Navami", kind: "restricted" },
        { date: "2027-03-05", name: "Jumat-ul-Vida", kind: "restricted" },
        { date: "2027-03-06", name: "Maha Shivaratri", kind: "public" },
        { date: "2027-03-10", name: "Khutub-e-Ramzan", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-01", name: "Closing of accounts (commercial and co-operative banks)", kind: "bank" },
        { date: "2027-04-07", name: "Ugadi", kind: "public" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar Jayanthi", kind: "public" },
        { date: "2027-04-15", name: "Sri Ramanavami", kind: "restricted" },
        { date: "2027-05-01", name: "May Day (Labour Day)", kind: "public" },
        { date: "2027-05-10", name: "Sri Ramanujacharya Jayanthi", kind: "restricted" },
        { date: "2027-05-11", name: "Sri Shankaracharya Jayanthi", kind: "restricted" },
        { date: "2027-05-17", name: "Bakrid", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-06-16", name: "Last Day of Moharam", kind: "public" },
        { date: "2027-08-13", name: "Varamahalakshmi Vrata", kind: "restricted" },
        { date: "2027-08-16", name: "Rig Upakarma", kind: "restricted" },
        { date: "2027-08-17", name: "Yajur Upakarma", kind: "restricted" },
        { date: "2027-08-24", name: "Sri Krishna Janmashtami", kind: "restricted" },
        { date: "2027-09-03", name: "Swarna Gowri Vrata", kind: "restricted" },
        { date: "2027-09-04", name: "Varasiddhi Vinayaka Vrata", kind: "public" },
        { date: "2027-09-08", name: "Kanya Mariyamma Jayanthi", kind: "restricted" },
        { date: "2027-09-14", name: "Ananta Padmanabha Vrata", kind: "restricted" },
        { date: "2027-09-15", name: "Brahmashri Narayana Guru Jayanthi", kind: "restricted" },
        { date: "2027-09-17", name: "Vishwakarma Jayanthi", kind: "restricted" },
        { date: "2027-09-29", name: "Mahalaya Amavasye", kind: "public" },
        { date: "2027-10-02", name: "Gandhi Jayanthi", kind: "public" },
        { date: "2027-10-15", name: "Valmiki Jayanthi", kind: "public" },
        { date: "2027-10-18", name: "Tula Sankramana", kind: "restricted" },
        { date: "2027-10-28", name: "Naraka Chaturdashi", kind: "public" },
        { date: "2027-10-30", name: "Deepavali", kind: "public" },
        { date: "2027-11-01", name: "Kannada Rajyotsava", kind: "public" },
        { date: "2027-11-16", name: "Kanakadasa Jayanthi", kind: "public" },
        { date: "2027-12-13", name: "Huthri Habba", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
      ],
      secondary: [
        { publisher: "NewsKarnataka", url: "https://newskarnataka.com/bengaluru/karnataka-announces-2027-holidays-monthi-fest-on-restricted-list/22112026/", date: "2026-11-22", agrees: "all 18 general and 19 restricted holidays and the days left out" },
        { publisher: "Timerfly", url: "https://timerfly.com/holiday-list-2027/karnataka", date: "2026-11-26", agrees: "all 18 general and 19 restricted holidays and the Kodagu holidays" },
      ],
    },
    2026: {
      sourceId: "ka-hol-2026",
      notified: "Department of Personnel and Administrative Reforms notifications I and II, No. DPAR 16 HHL 2025, 17 November 2025",
      restrictedNote: "State government employees may take up to two of the 21 restricted holidays. Five festivals on a Sunday or second Saturday are not listed: Maha Shivaratri, Maharshi Valmiki Jayanthi, Kannada Rajyothsava (1 November), Naraka Chaturdashi and Mahalaya Amavasye. Kodagu district alone also has Kail Muhurtha (3 September), Tula Sankramana (18 October) and Huthri (26 November). Notification DPAR 30 HHL 2026 of 5 October 2026 made Monday, 26 October a general holiday for Valmiki Jayanthi.",
      holidays: [
        { date: "2026-01-01", name: "New Year", kind: "restricted" },
        { date: "2026-01-15", name: "Uttarayana Punyakala, Makara Sankranti", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-01-27", name: "Sri Madvanavami", kind: "restricted" },
        { date: "2026-02-04", name: "Shab-e-Barath", kind: "restricted" },
        { date: "2026-03-02", name: "Holi", kind: "restricted" },
        { date: "2026-03-17", name: "Shab-e-Qadar", kind: "restricted" },
        { date: "2026-03-19", name: "Ugadi", kind: "public" },
        { date: "2026-03-20", name: "Jumat-ul-Wida", kind: "restricted" },
        { date: "2026-03-21", name: "Khutub-e-Ramzan", kind: "public" },
        { date: "2026-03-23", name: "Devara Daseemaiah Jayanthi", kind: "restricted" },
        { date: "2026-03-27", name: "Sri Ramanavami", kind: "restricted" },
        { date: "2026-03-31", name: "Mahaveera Jayanthi", kind: "public" },
        { date: "2026-04-01", name: "Closing of accounts (commercial and co-operative banks)", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-04", name: "Holy Saturday", kind: "restricted" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar Jayanthi", kind: "public" },
        { date: "2026-04-20", name: "Basava Jayanthi, Akshaya Tritiya", kind: "public" },
        { date: "2026-04-21", name: "Sri Shankaracharya Jayanthi", kind: "restricted" },
        { date: "2026-04-22", name: "Sri Ramanujacharya Jayanthi", kind: "restricted" },
        { date: "2026-05-01", name: "May Day", kind: "public" },
        { date: "2026-05-28", name: "Bakrid", kind: "public" },
        { date: "2026-06-26", name: "Last Day of Moharam", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-21", name: "Varamahalakshmi Vrata", kind: "restricted" },
        { date: "2026-08-26", name: "Eid-Milad", kind: "public" },
        { date: "2026-08-27", name: "Yajur Upakarma", kind: "restricted" },
        { date: "2026-08-28", name: "Brahmashri Narayana Guru Jayanthi, Raksha Bandhan", kind: "restricted" },
        { date: "2026-09-04", name: "Sri Krishna Janmashtami", kind: "restricted" },
        { date: "2026-09-08", name: "Kanya Mariyamma Jayanthi", kind: "restricted" },
        { date: "2026-09-14", name: "Varasiddhi Vinayaka Vrata", kind: "public" },
        { date: "2026-09-17", name: "Vishwakarma Jayanthi", kind: "restricted" },
        { date: "2026-09-25", name: "Ananta Padmanabha Vrata", kind: "restricted" },
        { date: "2026-10-02", name: "Gandhi Jayanthi", kind: "public" },
        { date: "2026-10-20", name: "Mahanavami, Ayudha Pooja", kind: "public" },
        { date: "2026-10-21", name: "Vijayadasami", kind: "public" },
        { date: "2026-11-10", name: "Balipadyami, Deepavali", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak Jayanthi", kind: "restricted" },
        { date: "2026-11-26", name: "Huttari Festival", kind: "restricted" },
        { date: "2026-11-27", name: "Kanakadasa Jayanthi", kind: "public" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "greytHR", url: "https://www.greythr.com/wiki/acts/st-karnataka/holidays/2026/", agrees: "all 20 general and 21 restricted holidays" },
        { publisher: "Simpliance", url: "https://www.simpliance.in/India/LEI/holiday_list/karnataka/2026", date: "2026-12-02", agrees: "all 20 general and 21 restricted holidays" },
      ],
    },
  },
  factory: {
    act: "Karnataka Industrial Establishments (National and Festival Holidays) Act, 1963",
    national: 5,
    festival: 5,
    total: 10,
    compulsory: ["26 January", "1 May", "15 August", "2 October", "1 November"],
    workRule: "double-or-substitute",
  },
  title: "Karnataka Holiday List 2027: 18 Holidays, Factories",
  description:
    "Karnataka's 2027 list: 18 general and 19 restricted holidays. Factories and shops give 10 paid holidays: 26 Jan, 1 May, 15 Aug, 2 Oct, 1 Nov and 5 festivals.",
  heading: "Holidays in Karnataka, 2027.",
  lede: "The state's 2027 list closes its offices on 18 days, with 19 restricted holidays. Factories and shops follow a different rule: 10 paid holidays a year, five fixed days, 1 November among them, and five festivals the employer picks from the Act's list.",
  glance: [
    { label: "General holidays in 2027", note: "state offices", value: "18", key: true },
    { label: "Factory and shop holidays", note: "a year, with wages", value: "10" },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct, 1 Nov", value: "5" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Karnataka's 2027 and 2026 notifications and its Holidays Act and Rules",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Ten paid holidays a calendar year: 26 January, 1 May, 15 August, 2 October and 1 November, and five festivals. Establishments owned or controlled by the Government of India give eight." },
        { label: "Who picks the festivals", text: "The employer picks five from the festivals in the Act's Schedule. It sends a tentative list to the union, or to the workers where there is none, who have 15 days to object. If they disagree, the Inspector decides, and that decision is final." },
        { label: "Display", text: "Put the year's holidays on the notice board in Kannada and English before 31 December, or within 30 days of starting work. Since 1998 the rules have no form or annual return for these holidays." },
        { label: "Polling day", text: "A worker on the electoral roll gets a paid holiday on polling day for Lok Sabha and Assembly elections, including by-elections." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Same Act", text: "The 1963 Act covers shops and commercial establishments under the Karnataka Shops and Commercial Establishments Act, 1961 as well as factories, so shops give the same 10 holidays." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every one of the holidays is paid. Workers paid by the day or by the piece get the daily average of their full-time wages over the 30 days before the holiday." },
        { label: "Service needed", text: "For holidays other than 26 January, 15 August, 2 October and polling day, a worker needs 30 days' service in the 90 days before the holiday. Weekly offs and leave count towards the 30." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a substitute paid holiday on another day." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Karnataka's 1963 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Karnataka?",
      answer: "Ten a year, all paid: 26 January, 1 May, 15 August, 2 October, 1 November and five festivals the employer picks from the Act's Schedule after consulting the workers. Shops and commercial establishments give the same ten.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a substitute paid holiday on another day.",
    },
    {
      question: "How many government holidays are there in Karnataka in 2027?",
      answer: "18 general holidays and 19 restricted holidays, of which a state employee may take two. The Department of Personnel and Administrative Reforms notified the list on 21 November 2026. Seven more festivals, on six days, fall on a Sunday or a second or fourth Saturday and are not listed. The list closes state government offices; factories and shops follow the 10 holidays above.",
    },
  ],
  sourceIds: ["ka-hol-act-1963", "ka-hol-rules-1964", "ka-hol-2027", "ka-hol-2026", "ka-hol-2026-valmiki", "osh-code-2020"],
  sources: [
    {
      id: "ka-hol-2027",
      title: "General holidays for 2027 (Notification-I), with the restricted holidays (annexure), and public holidays under section 25 of the Negotiable Instruments Act, 1881 (Notification-II), in Kannada and English (the signed notification, as comply4hr.com published it; the government had not posted it online on 3 December 2026)",
      number: "No. DPAR 12 HHL 2026",
      date: "2026-11-21",
      authority: "Department of Personnel and Administrative Reforms (State Protocol), Government of Karnataka",
      url: "https://comply4hr.com/noti/2016/KASAR2026Nov21.pdf",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/karnataka/ka-hol-2027-9ca555bf.pdf",
    },
    {
      id: "ka-hol-act-1963",
      title: "Karnataka Industrial Establishments (National and Festival Holidays) Act, 1963, as amended up to Act 28 of 1997 (section 3: ten holidays; section 3-A: polling day; section 5: wages; Schedule: list of festivals)",
      number: "Karnataka Act 24 of 1963",
      date: "1963-07-11",
      authority: "Labour Department, Government of Karnataka",
      url: "https://karmikaspandana.karnataka.gov.in/storage/pdf-files/circulars/festivalact.pdf",
    },
    {
      id: "ka-hol-rules-1964",
      title: "Karnataka Industrial Establishments (National and Festival Holidays) Rules, 1964, as amended by GSR 8 of 1998 (rule 4: consultation; rule 5: display in Kannada and English; rule 9: daily average wage)",
      number: "GSR 8",
      date: "1998-01-17",
      authority: "Labour Department, Government of Karnataka",
      url: "https://karmikaspandana.karnataka.gov.in/storage/pdf-files/circulars/festivalrules.pdf",
    },
    {
      id: "ka-hol-2026",
      title: "General holidays for 2026 (Notification-I), with the restricted holidays (annexure), and public holidays under section 25 of the Negotiable Instruments Act, 1881 (Notification-II), in Kannada and English",
      number: "No. DPAR 16 HHL 2025",
      date: "2025-11-17",
      authority: "Department of Personnel and Administrative Reforms (State Protocol), Government of Karnataka",
      url: "https://ceg.karnataka.gov.in/frontend/opt1/pdfs/HOLIDAYSLIST2023.pdf",
      // The portal reuses this file name every year; our copy keeps the 2026 list (sha256 2fc49950…, read 2 Dec 2026).
      copy: "https://cdn.vayasyaseva.com/sources/holidays/karnataka/ka-hol-2026-2fc49950.pdf",
    },
    {
      id: "ka-hol-2026-valmiki",
      title: "General holiday on Monday, 26 October 2026 for Maharshi Valmiki Jayanthi in place of Sunday, 25 October, declared by notification No. DPAR 30 HHL 2026 of 5 October 2026 (the Karnataka State Administrative Tribunal's notice)",
      number: "No. KAT/RPS/DH/27/2017",
      date: "2026-10-23",
      authority: "Karnataka State Administrative Tribunal",
      url: "https://ksat.karnataka.gov.in/ksatweb/public/notifications/a4cfadf7-4490-459d-b6d5-ece064f4f8bf.pdf",
    },
  ],
  hub: { list: "18 holidays, notified 21 Nov 2026", factory: "10 a year: 5 fixed, 5 festival" },
  checked: "2026-12-19",
};
