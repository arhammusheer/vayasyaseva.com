import type { HolidayStateDetail } from "../types";

/**
 * Uttarakhand, read on 1 Dec 2026. Factories: the U.P. Industrial
 * Establishments (National Holidays) Act, 1961, which continues in
 * Uttarakhand, and its Rules of 1965 (the sources on the Uttar Pradesh page).
 * Shops: the Uttarakhand Shops and Establishments Act, 2017 (Act 3 of 2018),
 * s.11(6), read in the Hindi Gazette of 5 Jan 2018 (eight paid festival
 * holidays: the three national days and five agreed before the year) and in
 * the English copy, which names 1 May as well; both copies are PRS's.
 *
 * The 2027 list (G.A.D. No. 1672/XXXI(15)G/26-74(सा०)/2016, 2 Dec 2026) is
 * read on 8 Dec 2026 from the signed notification (5 pages, digitally
 * signed by Rajendra Kumar, Secretary, and Sudhir Kumar Chaudhary, Deputy
 * Secretary, 2 Dec 2026) as eKumaon published it; AscentHR carries the same
 * scan, which the monitor flagged on 4 Dec 2026. No government host had it
 * on 8 Dec 2026. Schedule 1 (25 public holidays) and Schedule 2 (four under
 * executive orders) are listed as public, Schedule 3 (17) as restricted,
 * and Schedule 4's one bank-only day (1 April) as bank. The notification
 * gives Christmas, 25 Dec 2027, as a Thursday; the date stands (it is a
 * Saturday). Every date agrees with Uttra News; the 25 public holidays with
 * eKumaon's article (both 2 Dec 2026), which prints the number's last part
 * as 2026 where the notification has 2016. Replace the source
 * with a government copy once one is online.
 *
 * The 2026 list (General Administration Department, 24 Dec 2025) is left out:
 * searched again on 2 Dec 2026, its only copies online are on compliance
 * publishers' sites (comply360.in), none on a government host, and the two
 * reference numbers those sites give disagree. No government page that
 * lists the yearly notification was found, so there is no listing to watch.
 * Also left out: the shop threshold change in Act 6 of 2026, and any rule
 * for shop workers who work on a festival holiday (none found in s.11).
 */
export const holidayState: HolidayStateDetail = {
  slug: "uttarakhand",
  name: "Uttarakhand",
  lists: {
    2027: {
      sourceId: "uk-hol-2027",
      notified: "General Administration Department notification No. 1672/XXXI(15)G/26-74(सा०)/2016, 2 December 2026",
      restrictedNote: "25 public holidays in Schedule 1 and four more under executive orders (Guru Gobind Singh Jayanti, Cheti Chand, Vishwakarma Puja, Guru Tegh Bahadur Shaheed Diwas), which offices on a five-day week, the Secretariat and the Assembly treat as restricted holidays; 17 restricted holidays, of which an employee may take two; each District Magistrate may add up to three local holidays. Banks and treasuries follow Schedule 4 instead: 23 days, 1 April among them, without Mahavir Jayanti, Muharram, Maharshi Valmiki Jayanti or the executive-order days. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2027-01-15", name: "Guru Gobind Singh Jayanti", kind: "public" },
        { date: "2027-01-23", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Basant Panchami", kind: "restricted" },
        { date: "2027-02-20", name: "Guru Ravidas Jayanti", kind: "restricted" },
        { date: "2027-03-05", name: "Jamat-ul-Vida", kind: "restricted" },
        { date: "2027-03-06", name: "Mahashivratri", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-21", name: "Holika Dahan", kind: "public" },
        { date: "2027-03-22", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-03-29", name: "Easter Monday", kind: "restricted" },
        { date: "2027-04-01", name: "Annual closing of bank accounts (banks and treasuries only)", kind: "bank" },
        { date: "2027-04-08", name: "Cheti Chand", kind: "public" },
        { date: "2027-04-14", name: "Dr Bhimrao Ambedkar Jayanti", kind: "public" },
        { date: "2027-04-14", name: "Baisakhi", kind: "restricted" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-03", name: "Veer Keshri Chand Shaheed Diwas", kind: "restricted" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-16", name: "Muharram", kind: "public" },
        { date: "2027-07-17", name: "Harela", kind: "public" },
        { date: "2027-07-24", name: "Chehallum", kind: "restricted" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Id-e-Milad / Milad-un-Nabi (Barawafat)", kind: "public" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "public" },
        { date: "2027-08-24", name: "Janmashtami", kind: "public" },
        { date: "2027-09-14", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2027-09-17", name: "Vishwakarma Puja", kind: "public" },
        { date: "2027-09-30", name: "Maharaja Agrasen Jayanti", kind: "restricted" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2027-10-08", name: "Dussehra (Mahanavami)", kind: "restricted" },
        { date: "2027-10-09", name: "Dussehra (Vijayadashami)", kind: "public" },
        { date: "2027-10-15", name: "Maharshi Valmiki Jayanti", kind: "public" },
        { date: "2027-10-28", name: "Narak Chaturdashi", kind: "restricted" },
        { date: "2027-10-29", name: "Deepawali", kind: "public" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "public" },
        { date: "2027-10-31", name: "Bhaiya Dooj", kind: "restricted" },
        { date: "2027-11-04", name: "Chhath Puja", kind: "restricted" },
        { date: "2027-11-10", name: "Igas-Bagwal", kind: "public" },
        { date: "2027-11-14", name: "Guru Nanak Jayanti", kind: "public" },
        { date: "2027-11-24", name: "Guru Tegh Bahadur Shaheed Diwas", kind: "public" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "Uttra News", url: "https://www.uttranews.com/uttarakhand-announces-2027-government-holidays-full-list-of-public-and-restricted-holidays", date: "2026-12-02", agrees: "all 25 public holidays, the four under executive orders and the 17 restricted" },
        { publisher: "eKumaon", url: "https://www.ekumaon.com/2026/12/uttarakhand-holiday-list-2027.html", date: "2026-12-02", agrees: "all 25 public holidays" },
      ],
    },
  },
  factory: {
    act: "UP Industrial Establishments (National Holidays) Act, 1961",
    national: 3,
    festival: 0,
    total: 3,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Uttarakhand Holiday List 2027: 29 Holidays, Factories",
  description:
    "Uttarakhand's 2027 list: 29 public and 17 restricted holidays, Harela and Igas-Bagwal among them. Factories give 3 paid national holidays; shops give 8.",
  heading: "Holidays in Uttarakhand, 2027.",
  lede: "Factories give three paid national holidays a year: 26 January, 15 August and 2 October. Shops and establishments give eight paid festival holidays, five of them agreed with the workers. The state's 2027 list closes its offices on 29 public holidays, Harela and Igas-Bagwal among them, with 17 restricted ones.",
  glance: [
    { label: "Public holidays in 2027", note: "state offices", value: "29", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "3" },
    { label: "Fixed days", note: "Republic Day, Independence Day, Gandhi Jayanti", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Shop festival holidays", note: "a year, with wages", value: "8" },
  ],
  updatedFrom: "Uttarakhand's 2027 notification, the UP National Holidays Act as in force in Uttarakhand, and its Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Three paid national holidays a year: 26 January, 15 August and 2 October. Uttarakhand's factories still follow Uttar Pradesh's Act of 1961, which adds no festival holidays." },
        { label: "Calling workers in", text: "Where work is needed on a national holiday, give the workers at least three days' notice, take each worker's choice of pay in writing and send the Inspector Form I. Keep a register in Form II." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Eight festival holidays", text: "Every worker gets eight paid festival holidays a calendar year: Independence Day, Republic Day, Gandhi Jayanti and five more agreed between the employer and the workers before the year begins." },
        { label: "1 May", text: "That is the Hindi text published in the Gazette. The English copy of the Act also names 1 May among the fixed days." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each national holiday in a factory is paid. A worker paid by the day gets the average of the 12 full working days before it; a piece-rated worker, the average of the six weeks before it." },
        { label: "Working a holiday", text: "In a factory the worker chooses twice the wages, or the day's wages and a paid substitute holiday." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. The 1961 Act and the Shops Act still apply." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Uttarakhand?",
      answer: "Three paid national holidays a year: 26 January, 15 August and 2 October, under Uttar Pradesh's 1961 Act, which still applies in Uttarakhand. Shops and establishments give eight paid festival holidays under the Shops Act.",
    },
    {
      question: "What if a factory worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a paid substitute holiday. The employer gives three days' notice and tells the Inspector in Form I.",
    },
    {
      question: "How many government holidays are there in Uttarakhand in 2027?",
      answer: "29 public holidays: 25 in the main schedule, Harela on 17 July and Igas-Bagwal on 10 November among them, and four under executive orders, which offices on a five-day week take as restricted holidays. There are 17 restricted holidays, of which an employee may take two. The General Administration Department notified the list on 2 December 2026. It closes state government offices; factories and shops follow the Acts above.",
    },
  ],
  sourceIds: ["uk-hol-2027", "up-hol-act-1961", "up-hol-rules-1965", "uk-hol-shops-act-hi", "uk-hol-shops-act-en", "osh-code-2020"],
  sources: [
    {
      id: "uk-hol-2027",
      title: "List of public holidays for 2027 (Schedule 1), holidays under executive orders (Schedule 2), restricted holidays (Schedule 3) and holidays under the Negotiable Instruments Act, 1881 (Schedule 4), in Hindi (the signed notification, as eKumaon published it; no government host had it on 8 December 2026)",
      number: "No. 1672/XXXI(15)G/26-74(सा०)/2016",
      date: "2026-12-02",
      authority: "General Administration Department, Government of Uttarakhand",
      url: "https://ekumaon.com/wp-content/uploads/2026/12/HOLIDAY-LIST-OF-2027.pdf",
    },
    {
      id: "uk-hol-shops-act-hi",
      title: "Uttarakhand Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017, Hindi text in the Uttarakhand Gazette (section 11(6): eight paid festival holidays), with Act 6 of 2026 (PRS Legislative Research's copy of the Gazette)",
      number: "Uttarakhand Act No. 03 of 2018",
      date: "2018-01-05",
      authority: "Legislative and Parliamentary Affairs Department, Government of Uttarakhand",
      url: "https://prsindia.org/files/bills_acts/acts_states/uttarakhand/2017/Act3of2017UK.pdf",
    },
    {
      id: "uk-hol-shops-act-en",
      title: "Uttarakhand Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017, English text (section 11(6): festival holidays) (PRS Legislative Research's copy)",
      number: "Uttarakhand Act No. 03 of 2018",
      date: "2018-01-05",
      authority: "Legislative and Parliamentary Affairs Department, Government of Uttarakhand",
      url: "https://prsindia.org/files/bills_acts/acts_states/uttarakhand/2018/Act%203%20of%202018%20UKD.pdf",
    },
  ],
  hub: { list: "29 holidays, notified 2 Dec 2026", factory: "3 a year: national days only" },
  checked: "2026-12-09",
};
