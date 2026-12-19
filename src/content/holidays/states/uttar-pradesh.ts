import type { HolidayStateDetail } from "../types";

/**
 * Uttar Pradesh, read on 1 Dec 2026 against the U.P. Industrial
 * Establishments (National Holidays) Rules, 1965 (rr.3 to 5, Forms I and II)
 * and the U.P. Dookan Aur Vanijya Adhishthan Niyamavali, 1963 (rule 5 as
 * substituted on 28 Nov 1995: eight public holidays), both in the Labour
 * Department's copies. The Act of 1961 (s.3: three national holidays; its
 * proviso: twice the wages, or wages and a substitute holiday in the next
 * month) is cited from India Code.
 *
 * The 2027 list (G.A.D. No. 705/तीन-2026-39(2)/2016, 17 Nov 2026) is read
 * from the signed notification as Amar Ujala published it (an 8-page scan;
 * up.gov.in still carried only 2026 on 1 Dec 2026). Owner decision, 1 Dec
 * 2026: publish it, as every date also matches two independent
 * reproductions (ETV Bharat, 17 Nov 2026; KollegeApply, 18 Nov 2026). They
 * differ only on the name of the 25 July restricted holiday; the scan reads
 * चेहल्लुम (Chehallum). Replace the source with the government's copy once
 * it is online.
 *
 * Left out: rule 50(11) of the UP OSH Rules, 2026 (the State may notify
 * eight paid holidays), as no notification under it was found.
 *
 * 2026, read on 2 Dec 2026 against the State Portal's copy (up.gov.in, a
 * scan of the Secretariat Administration Section-3 calendar printed
 * 20 Dec 2025: 24 gazetted holidays, 1 April for banks and treasuries
 * only, and 32 restricted holidays; every row read from the page image).
 * The calendar does not print the G.A.D. notification's number; No. 671 of
 * 17 Nov 2025 is from the G.A.D.'s amendment of 25 Mar 2026 (State
 * Information Commission's copy), which also confirms Ram Navami on
 * 26 March. Later changes, named in the list's note and not added as rows:
 * 15 Jan 2026 for Makar Sankranti (notification No. 46/तीन-2026 of
 * 12 Jan 2026, as the Allahabad High Court's order of 13 Jan 2026 cites
 * it; no government copy of the notification found) and 27 Mar 2026 for
 * Ram Navami. Left out, as no number or government copy was found: a
 * public holiday for Maharshi Valmiki Jayanti on 26 Oct 2026 (reported by
 * news24online and navbharatlive, 25 Oct 2026, the first saying it is not
 * under the NI Act) and the move of Id-ul-Zuha to 28 May 2026 (India TV,
 * 26 May 2026). up.gov.in still carried only the 2026 calendar on 9 Dec
 * 2026.
 */
export const holidayState: HolidayStateDetail = {
  slug: "uttar-pradesh",
  name: "Uttar Pradesh",
  lists: {
    2027: {
      sourceId: "up-hol-2027",
      notified: "General Administration Department notification No. 705/तीन-2026-39(2)/2016, 17 November 2026",
      restrictedNote: "26 public holidays under the Negotiable Instruments Act, Maharshi Valmiki Jayanti besides, and Guru Gobind Singh Jayanti and Guru Tegh Bahadur Shaheed Diwas under executive orders; 27 restricted holidays; each District Magistrate may add up to three local holidays. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-14", name: "Makar Sankranti", kind: "public" },
        { date: "2027-01-15", name: "Guru Gobind Singh Jayanti", kind: "public" },
        { date: "2027-01-24", name: "Shab-e-Barat / Jannayak Karpoori Thakur Jayanti", kind: "restricted" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Basant Panchami", kind: "restricted" },
        { date: "2027-02-20", name: "Sant Ravidas Jayanti", kind: "public" },
        { date: "2027-03-05", name: "Jamat-ul-Vida (Alvida)", kind: "restricted" },
        { date: "2027-03-06", name: "Mahashivratri", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-11", name: "Id-ul-Fitr (second day)", kind: "restricted" },
        { date: "2027-03-22", name: "Holika Dahan", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-24", name: "Holi (second day)", kind: "restricted" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-03-27", name: "Easter Saturday", kind: "restricted" },
        { date: "2027-03-29", name: "Easter Monday", kind: "restricted" },
        { date: "2027-04-01", name: "Annual closing of bank accounts (banks and treasuries only)", kind: "bank" },
        { date: "2027-04-05", name: "Maharshi Kashyap & Maharaja Nishadraj Guhya Jayanti", kind: "restricted" },
        { date: "2027-04-07", name: "Cheti Chand", kind: "restricted" },
        { date: "2027-04-14", name: "Dr Bhimrao Ambedkar Jayanti", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-17", name: "Chandrashekhar (Azad) Jayanti", kind: "restricted" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-08", name: "Parshuram Jayanti", kind: "restricted" },
        { date: "2027-05-09", name: "Lok Nayak Maharana Pratap Jayanti", kind: "restricted" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-18", name: "Id-ul-Zuha (second day)", kind: "restricted" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-15", name: "Muharram (preceding day)", kind: "restricted" },
        { date: "2027-06-16", name: "Muharram", kind: "public" },
        { date: "2027-07-25", name: "Chehallum", kind: "restricted" },
        { date: "2027-08-15", name: "Independence Day / Id-e-Milad / Barawafat", kind: "public" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "public" },
        { date: "2027-08-24", name: "Janmashtami", kind: "public" },
        { date: "2027-09-14", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2027-09-17", name: "Vishwakarma Puja", kind: "restricted" },
        { date: "2027-09-30", name: "Maharaja Agrasen Jayanti", kind: "restricted" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2027-10-07", name: "Dussehra (Mahashtami)", kind: "restricted" },
        { date: "2027-10-08", name: "Dussehra Mahanavami", kind: "public" },
        { date: "2027-10-09", name: "Vijayadashami", kind: "public" },
        { date: "2027-10-15", name: "Maharshi Valmiki Jayanti", kind: "public" },
        { date: "2027-10-28", name: "Narak Chaturdashi", kind: "restricted" },
        { date: "2027-10-29", name: "Deepawali", kind: "public" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "public" },
        { date: "2027-10-31", name: "Bhaiya Dooj / Chitragupta Jayanti", kind: "public" },
        { date: "2027-10-31", name: "Sardar Vallabhbhai Patel & Acharya Narendra Dev Jayanti", kind: "restricted" },
        { date: "2027-11-04", name: "Chhath Puja", kind: "restricted" },
        { date: "2027-11-14", name: "Guru Nanak Jayanti / Kartik Purnima", kind: "public" },
        { date: "2027-11-16", name: "Veerangana Uda Devi Shaheed Diwas", kind: "restricted" },
        { date: "2027-11-24", name: "Guru Tegh Bahadur Shaheed Diwas", kind: "public" },
        { date: "2027-12-05", name: "Urs of Hazrat Khwaja Moinuddin Chishti", kind: "restricted" },
        { date: "2027-12-12", name: "Hazrat Ali's Birthday", kind: "public" },
        { date: "2027-12-23", name: "Chaudhary Charan Singh's Birthday", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "ETV Bharat", url: "https://www.etvbharat.com/hi/state/lucknow-uttar-pradesh-government-releases-public-and-restricted-holiday-calendar-list-for-year-2027-ups26111706863", date: "2026-11-17", agrees: "every date" },
        { publisher: "KollegeApply", url: "https://news.kollegeapply.com/news/up-government-holiday-list-2027-released-check-full-calendar-and-pdf", date: "2026-11-18", agrees: "every date and the notification number" },
      ],
    },
    2026: {
      sourceId: "up-hol-2026",
      notified: "General Administration Department notification No. 671/तीन-2025-39(2)/2016, 17 November 2025; dates as printed in the Secretariat's 2026 calendar",
      restrictedNote: "24 public holidays and 32 restricted holidays, of which an employee may take any two; 1 April closes banks and treasuries only. Later notifications added public holidays on 15 January (Makar Sankranti, 12 January 2026) and 27 March (Ram Navami, 25 March 2026). Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2026-01-03", name: "Hazrat Ali's Birthday", kind: "public" },
        { date: "2026-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2026-01-23", name: "Basant Panchami", kind: "restricted" },
        { date: "2026-01-24", name: "Jannayak Karpoori Thakur Jayanti", kind: "restricted" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-01", name: "Sant Ravidas Jayanti", kind: "restricted" },
        { date: "2026-02-04", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2026-02-15", name: "Mahashivratri", kind: "public" },
        { date: "2026-03-02", name: "Holika Dahan", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-05", name: "Holi (second day)", kind: "restricted" },
        { date: "2026-03-13", name: "Jamat-ul-Vida (Alvida) / last Friday of Ramzan", kind: "restricted" },
        { date: "2026-03-19", name: "Cheti Chand", kind: "restricted" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-22", name: "Id-ul-Fitr (second day)", kind: "restricted" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-01", name: "Annual closing of commercial bank accounts (banks and treasuries only)", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-04", name: "Easter Saturday", kind: "restricted" },
        { date: "2026-04-05", name: "Maharshi Kashyap & Maharaja Nishadraj Guhya Jayanti", kind: "restricted" },
        { date: "2026-04-06", name: "Easter Monday", kind: "restricted" },
        { date: "2026-04-14", name: "Dr Bhimrao Ambedkar's Birthday", kind: "public" },
        { date: "2026-04-17", name: "Chandrashekhar (Azad) Jayanti", kind: "restricted" },
        { date: "2026-04-19", name: "Parshuram Jayanti", kind: "restricted" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "public" },
        { date: "2026-05-09", name: "Lok Nayak Maharana Pratap Jayanti", kind: "restricted" },
        { date: "2026-05-27", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2026-05-28", name: "Id-ul-Zuha (second day)", kind: "restricted" },
        { date: "2026-06-25", name: "Muharram (preceding day)", kind: "restricted" },
        { date: "2026-06-26", name: "Muharram", kind: "public" },
        { date: "2026-08-04", name: "Chehallum", kind: "restricted" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Id-e-Milad / Barawafat", kind: "public" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-17", name: "Vishwakarma Puja", kind: "restricted" },
        { date: "2026-09-25", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2026-10-11", name: "Maharaja Agrasen Jayanti", kind: "restricted" },
        { date: "2026-10-19", name: "Dussehra (Mahashtami)", kind: "restricted" },
        { date: "2026-10-20", name: "Dussehra (Mahanavami / Vijayadashami)", kind: "public" },
        { date: "2026-10-26", name: "Maharshi Valmiki Jayanti", kind: "restricted" },
        { date: "2026-10-31", name: "Sardar Vallabhbhai Patel & Acharya Narendra Dev Jayanti", kind: "restricted" },
        { date: "2026-11-08", name: "Deepawali", kind: "public" },
        { date: "2026-11-08", name: "Narak Chaturdashi", kind: "restricted" },
        { date: "2026-11-09", name: "Govardhan Puja", kind: "public" },
        { date: "2026-11-11", name: "Bhaiya Dooj / Chitragupta Jayanti", kind: "public" },
        { date: "2026-11-15", name: "Chhath Puja", kind: "restricted" },
        { date: "2026-11-16", name: "Veerangana Uda Devi Shaheed Diwas", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Nanak Jayanti / Kartik Purnima", kind: "public" },
        { date: "2026-11-24", name: "Guru Tegh Bahadur Shaheed Diwas", kind: "restricted" },
        { date: "2026-12-16", name: "Urs of Hazrat Khwaja Moinuddin Chishti", kind: "restricted" },
        { date: "2026-12-23", name: "Chaudhary Charan Singh's Birthday", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "GoDigit", url: "https://www.godigit.com/indian-holidays-list/government-and-bank-holidays-in-uttar-pradesh", agrees: "all 24 public holidays and 1 April" },
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/uttar-pradesh", date: "2026-06-18", agrees: "every date it gives: 23 public holidays (it leaves out Christmas) and 30 restricted (it leaves out the two that share a day with a public holiday)" },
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
  title: "UP Holiday List 2027: 29 Holidays, Factory Rules",
  description:
    "Uttar Pradesh's 2027 holiday list: 29 public and 27 restricted holidays. Factories give 3 paid national holidays and double pay for working one; shops give 8.",
  heading: "Holidays in Uttar Pradesh, 2027.",
  lede: "The state's 2027 list closes its offices on 29 days and has 27 restricted holidays. Factories give three paid national holidays a year, 26 January, 15 August and 2 October, and shops observe eight public holidays.",
  glance: [
    { label: "Public holidays in 2027", note: "state offices", value: "29", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "3" },
    { label: "Fixed days", note: "Republic Day, Independence Day, Gandhi Jayanti", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Shop public holidays", note: "under the Shops Rules", value: "8" },
  ],
  updatedFrom: "Uttar Pradesh's 2026 and 2027 holiday lists, its National Holidays Act and Rules and its Shops Rules",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Three paid national holidays a year: 26 January, 15 August and 2 October. The Act adds no festival holidays." },
        { label: "Calling workers in", text: "Where work is needed on a national holiday, give the workers at least three days' notice and take each worker's choice of pay in writing. Send the Inspector Form I at the same time as the notice." },
        { label: "Register", text: "Keep a register of national holidays in Form II: who had the day off, who worked, and who chose double wages or a substitute holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Eight public holidays", text: "The Shops Rules list eight public holidays for shops and commercial establishments: Republic Day, Holi Parewa, Dr Ambedkar's birthday, Independence Day, Gandhi Jayanti, Diwali Parewa, Kartiki Poornima and Id-ul-Fitr." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each national holiday is paid. A worker paid by the day gets the average of the 12 full working days before it; a piece-rated worker, the average of the six weeks before it." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a paid substitute holiday." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Uttar Pradesh's 1961 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Uttar Pradesh?",
      answer: "Three paid national holidays a year: Republic Day (26 January), Independence Day (15 August) and Gandhi Jayanti (2 October). The 1961 Act sets no festival holidays.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a paid substitute holiday. The employer gives three days' notice and tells the Inspector in Form I.",
    },
    {
      question: "How many public holidays are there in Uttar Pradesh in 2027?",
      answer: "29: 26 under the Negotiable Instruments Act, Maharshi Valmiki Jayanti, and two under executive orders, with 27 restricted holidays besides. The General Administration Department notified the list on 17 November 2026. It closes state government offices; factories and shops follow the holidays above.",
    },
  ],
  sourceIds: ["up-hol-2027", "up-hol-2026", "up-hol-2026-ramnavami", "up-hol-act-1961", "up-hol-rules-1965", "up-hol-shops-rules-1963", "osh-code-2020"],
  sources: [
    {
      id: "up-hol-2027",
      title: "List of public, restricted and other holidays for 2027 (the signed notification, as Amar Ujala published it; the government had not posted it online on 1 December 2026)",
      number: "No. 705/तीन-2026-39(2)/2016",
      date: "2026-11-17",
      authority: "General Administration Department, Government of Uttar Pradesh",
      url: "https://staticimg.amarujala.com/assets/applications/2026/11/17/list-of-holidays-in-year-2027_6afc500c823fe.pdf",
    },
    {
      id: "up-hol-2026",
      title: "List of public and restricted holidays in the Uttar Pradesh Secretariat for 2026 (the Secretariat Administration Section-3 calendar, on the State Portal)",
      number: "G.A.D. notification No. 671/तीन-2025-39(2)/2016",
      date: "2025-11-17",
      authority: "Secretariat Administration Department, Government of Uttar Pradesh",
      url: "https://up.gov.in/downloadmedia/siteContent/202603311653593952HOLIDAY-2026.pdf",
    },
    {
      id: "up-hol-2026-ramnavami",
      title: "Public holiday for Ram Navami on 27 March 2026 as well as 26 March, amending notification No. 671/तीन-2025-39(2)/2016 of 17 November 2025 (the State Information Commission's copy)",
      number: "Notification of 25 March 2026",
      date: "2026-03-25",
      authority: "General Administration Department, Government of Uttar Pradesh",
      url: "https://upsic.up.gov.in/cispu/officer/viewfo/b2ZmaWNlX09yZGVyMjAyNjAzNjljM2Q2MmYxMTIyZC5wZGY%3D",
    },
    {
      id: "up-hol-act-1961",
      title: "U.P. Industrial Establishments (National Holidays) Act, 1961 (section 3: three national holidays with wages; twice the wages, or wages and a substitute holiday, for working one)",
      number: "U.P. Act XVIII of 1961",
      date: "1961-08-11",
      authority: "Government of Uttar Pradesh (India Code)",
      url: "https://indiacode.gov.in/server/api/core/bitstreams/7b9c12d9-4d59-4328-9b9d-b3efe824d333/content",
    },
    {
      id: "up-hol-rules-1965",
      title: "U.P. Industrial Establishments (National Holidays) Rules, 1965 (rule 3: daily average wage; rule 4: notice and Form I; rule 5: register in Form II)",
      number: "Notification No. 5227 (ST)/XXXVI-A-1036 (ST)-63",
      date: "1965-09-30",
      authority: "Labour Department, Government of Uttar Pradesh",
      url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2025/04/20250414584549547.pdf",
    },
    {
      id: "up-hol-shops-rules-1963",
      title: "U.P. Dookan Aur Vanijya Adhishthan Niyamavali, 1963 (rule 5, as substituted on 28 November 1995: eight public holidays)",
      number: "Notification No. 2084 (LL)/XXXVI-B-489(LL)-1962",
      date: "1963-05-01",
      authority: "Labour Department, Government of Uttar Pradesh",
      url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2025/04/202504141511261401.pdf",
    },
  ],
  hub: { list: "29 holidays, notified 17 Nov 2026", factory: "3 a year: national days only" },
  checked: "2026-12-09",
};
