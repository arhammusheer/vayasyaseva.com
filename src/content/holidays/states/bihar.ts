import type { HolidayStateDetail } from "../types";

/**
 * Bihar, read on 2 Dec 2026. The lists are the General Administration
 * Department's notifications in the Bihar Gazette Extraordinary, read
 * from the e-Gazette's copies (scans; dates checked against the
 * department's own PDFs): 19063 of 15 Oct 2026 for 2027 (Gazette 1280)
 * and 15401 of 19 Aug 2025 for 2026 (Gazette 1403). Each has four
 * schedules: 1, office holidays under executive orders; 2, restricted
 * holidays (three a year); 3, holidays under the Negotiable Instruments
 * Act, which also close state offices; 4, the bank closing on 1 April.
 * Days that fall on the same date are one row. The 2026 list carries
 * notification 20490 of 6 Nov 2026 (Gazette 1383), which moved
 * Chitragupta Puja from 10 to 11 November.
 *
 * The factory law is the Bihar Industrial Establishments (National and
 * Festival Holidays and Casual Leave) Act, 1976 (Bihar Act 17 of 1977;
 * ss.2(e), 3, 4, 6, 12 and the Schedule) and its Rules, 1979 (rr.3 to 5),
 * read in the copy Jharkhand's Labour Department hosts (Bihar's own
 * department does not post it); cited under the Jharkhand page's id. The
 * shop law is s.12-A of the Bihar Shops and Establishments Act, 1953 and
 * the festival list of S.O. 2183 of 30 Oct 1972, in Bihar's Labour
 * Department copy. The 2025 Shops Act (Bihar Act 9 of 2025, Gazette 1340)
 * would have repealed the 1953 Act from a date to be notified; no
 * commencement notification was found in the e-Gazette, and the 2025 Act
 * was itself repealed (Ordinance 1 of 2026, 1 Jun 2026; Bihar Act 15 of
 * 2026, Gazette 921, 3 Aug 2026).
 *
 * Left out: the polling-day holiday of 30 Jul 2026 (notification 13226,
 * the Bankipur constituency only), and any Bihar amendment to the 1976
 * Act's Schedule after 2000 (none found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "bihar",
  name: "Bihar",
  lists: {
    2027: {
      sourceId: "br-hol-2027",
      notified: "General Administration Department notification No. 3/एच0-01/2026-सा0प्र0 19063, 15 October 2026",
      restrictedNote:
        "12 office holidays under executive orders and 23 days under the Negotiable Instruments Act, which also close state offices; 22 restricted holidays, of which an employee may take three with prior approval. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year", kind: "restricted" },
        { date: "2027-01-15", name: "Guru Gobind Singh Jayanti", kind: "public" },
        { date: "2027-01-15", name: "Makar Sankranti", kind: "restricted" },
        { date: "2027-01-24", name: "Shab-e-Barat", kind: "public" },
        { date: "2027-01-24", name: "Karpoori Thakur Jayanti", kind: "restricted" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Vasant Panchami", kind: "public" },
        { date: "2027-02-20", name: "Sant Ravidas Jayanti", kind: "public" },
        { date: "2027-03-05", name: "Last Friday of Ramzan (Jumat-ul-Vida)", kind: "restricted" },
        { date: "2027-03-06", name: "Maha Shivaratri", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-11", name: "Id-ul-Fitr (second day)", kind: "restricted" },
        { date: "2027-03-22", name: "Bihar Diwas", kind: "public" },
        { date: "2027-03-22", name: "Holika Dahan", kind: "restricted" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-24", name: "Holi (second day)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
        { date: "2027-04-14", name: "Dr Bhimrao Ambedkar Jayanti / Samrat Ashok Ashtami", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-04-23", name: "Veer Kunwar Singh Jayanti", kind: "public" },
        { date: "2027-05-01", name: "May Day (Labour Day)", kind: "public" },
        { date: "2027-05-14", name: "Janaki Navami", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-18", name: "Id-ul-Zuha (second day)", kind: "restricted" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-16", name: "Muharram (Youm-e-Ashura)", kind: "public" },
        { date: "2027-06-17", name: "Muharram (second day)", kind: "restricted" },
        { date: "2027-06-18", name: "Kabir Jayanti", kind: "public" },
        { date: "2027-06-18", name: "Anugrah Narayan Sinha Jayanti", kind: "restricted" },
        { date: "2027-07-25", name: "Chehallum", kind: "public" },
        { date: "2027-08-15", name: "Independence Day / Hazrat Mohammad Sahab's Birthday", kind: "public" },
        { date: "2027-08-16", name: "Last Shravani Monday", kind: "restricted" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2027-08-25", name: "Shri Krishna Janmashtami", kind: "public" },
        { date: "2027-09-03", name: "Haritalika Teej", kind: "restricted" },
        { date: "2027-09-14", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2027-09-17", name: "Vishwakarma Puja", kind: "restricted" },
        { date: "2027-09-23", name: "Jivitputrika Vrat", kind: "restricted" },
        { date: "2027-10-01", name: "Durga Puja (Kalash Sthapan)", kind: "restricted" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2027-10-06", name: "Durga Puja (Saptami)", kind: "public" },
        { date: "2027-10-07", name: "Durga Puja (Ashtami)", kind: "public" },
        { date: "2027-10-08", name: "Durga Puja (Navami)", kind: "public" },
        { date: "2027-10-09", name: "Durga Puja (Dashami)", kind: "public" },
        { date: "2027-10-10", name: "Durga Puja (Ekadashi)", kind: "restricted" },
        { date: "2027-10-11", name: "Jai Prakash Narayan Jayanti", kind: "restricted" },
        { date: "2027-10-21", name: "Shri Krishna Singh Jayanti", kind: "restricted" },
        { date: "2027-10-29", name: "Deepawali", kind: "public" },
        { date: "2027-10-31", name: "Chitragupta Puja / Bhai Dooj", kind: "public" },
        { date: "2027-11-03", name: "Chhath Puja (Kharna)", kind: "restricted" },
        { date: "2027-11-04", name: "Chhath Puja", kind: "public" },
        { date: "2027-11-05", name: "Chhath Puja (second day)", kind: "public" },
        { date: "2027-12-03", name: "Dr Rajendra Prasad Jayanti", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/bihar", agrees: "all 34 public and 22 restricted dates and the notification number" },
        { publisher: "SarkariJobs", url: "https://www.sarkarijobs.com/government-holidays/india-2027/bihar/", date: "2026-12-13", agrees: "all 34 public and 22 restricted dates, 1 April for banks, and the notification's number and date" },
        { publisher: "factoHR", url: "https://factohr.com/holiday-list-in-india/bihar/", agrees: "all 34 public dates and 1 April for banks (its restricted list is partial)" },
      ],
    },
    2026: {
      sourceId: "br-hol-2026",
      notified: "General Administration Department notification No. 3/एच0-01/2025-सा0प्र0 15401, 19 August 2025, as amended by No. 20490, 6 November 2026",
      restrictedNote:
        "11 office holidays under executive orders and 23 days under the Negotiable Instruments Act; 22 restricted holidays, of which an employee may take three. Notification 20490 moved Chitragupta Puja from 10 to 11 November, and a polling-day holiday on 30 July covered the Bankipur constituency only. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2026-01-01", name: "New Year", kind: "restricted" },
        { date: "2026-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2026-01-23", name: "Vasant Panchami", kind: "public" },
        { date: "2026-01-24", name: "Karpoori Thakur Jayanti", kind: "restricted" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-01", name: "Sant Ravidas Jayanti", kind: "public" },
        { date: "2026-02-04", name: "Shab-e-Barat", kind: "public" },
        { date: "2026-02-15", name: "Maha Shivaratri", kind: "public" },
        { date: "2026-03-02", name: "Holika Dahan", kind: "restricted" },
        { date: "2026-03-03", name: "Holi", kind: "public" },
        { date: "2026-03-04", name: "Holi (second day)", kind: "public" },
        { date: "2026-03-13", name: "Last Friday of Ramzan (Jumat-ul-Vida)", kind: "restricted" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-22", name: "Bihar Diwas", kind: "public" },
        { date: "2026-03-22", name: "Id-ul-Fitr (second day)", kind: "restricted" },
        { date: "2026-03-26", name: "Samrat Ashok Ashtami", kind: "public" },
        { date: "2026-03-27", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-14", name: "Dr Bhimrao Ambedkar Jayanti", kind: "public" },
        { date: "2026-04-23", name: "Veer Kunwar Singh Jayanti", kind: "public" },
        { date: "2026-04-25", name: "Janaki Navami", kind: "public" },
        { date: "2026-05-01", name: "May Day (Labour Day) / Buddha Purnima", kind: "public" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2026-05-29", name: "Id-ul-Zuha (second day)", kind: "restricted" },
        { date: "2026-06-18", name: "Anugrah Narayan Sinha Jayanti", kind: "restricted" },
        { date: "2026-06-26", name: "Muharram", kind: "public" },
        { date: "2026-06-27", name: "Muharram (second day)", kind: "restricted" },
        { date: "2026-06-29", name: "Kabir Jayanti", kind: "public" },
        { date: "2026-08-04", name: "Chehallum", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-24", name: "Last Shravani Monday", kind: "restricted" },
        { date: "2026-08-26", name: "Hazrat Muhammad Sahab's Birthday", kind: "public" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2026-09-04", name: "Shri Krishna Janmashtami", kind: "public" },
        { date: "2026-09-14", name: "Haritalika Teej", kind: "restricted" },
        { date: "2026-09-17", name: "Vishwakarma Puja", kind: "restricted" },
        { date: "2026-09-25", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2026-10-04", name: "Jivitputrika Vrat", kind: "restricted" },
        { date: "2026-10-11", name: "Durga Puja (Kalash Sthapan) / Jai Prakash Narayan Jayanti", kind: "restricted" },
        { date: "2026-10-17", name: "Durga Puja (Saptami)", kind: "public" },
        { date: "2026-10-18", name: "Durga Puja (Ashtami)", kind: "public" },
        { date: "2026-10-19", name: "Durga Puja (Navami)", kind: "public" },
        { date: "2026-10-20", name: "Durga Puja (Dashami)", kind: "public" },
        { date: "2026-10-21", name: "Durga Puja (Ekadashi) / Shri Krishna Singh Jayanti", kind: "restricted" },
        { date: "2026-11-08", name: "Deepawali", kind: "public" },
        { date: "2026-11-11", name: "Chitragupta Puja / Bhai Dooj (moved from 10 November)", kind: "public" },
        { date: "2026-11-14", name: "Chhath Puja (Kharna)", kind: "restricted" },
        { date: "2026-11-15", name: "Chhath Puja", kind: "public" },
        { date: "2026-11-16", name: "Chhath Puja (second day)", kind: "public" },
        { date: "2026-12-03", name: "Dr Rajendra Prasad Jayanti", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/bihar", agrees: "every date and notification 15401, with Chitragupta Puja on 10 November, the date before notification 20490 moved it" },
        { publisher: "Sakshi Post", url: "https://www.sakshipost.com/news/national/bihar-government-holiday-list-2026-released-check-full-schedule-475768", date: "2025-12-19", agrees: "all 11 Schedule 1 holidays (Chitragupta Puja on 10 November, as first notified) and all 22 restricted holidays; it does not list the Negotiable Instruments Act days" },
      ],
    },
  },
  factory: {
    act: "Bihar Industrial Establishments (National and Festival Holidays and Casual Leave) Act, 1976",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Bihar Holiday List 2027: 34 Holidays, Factory Rules",
  description:
    "Bihar's 2027 holiday list: 34 public and 22 restricted holidays. Factories give 8 paid holidays, 1 May among them, and double pay for working one.",
  heading: "Holidays in Bihar, 2027.",
  lede: "The state's 2027 list closes its offices on 34 days and has 22 restricted holidays. Factories give eight paid holidays a year: 26 January, 1 May, 15 August, 2 October and four festivals the workers choose.",
  glance: [
    { label: "Public holidays in 2027", note: "state offices", value: "34", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "8" },
    { label: "Fixed days", note: "Republic Day, May Day, Independence Day, Gandhi Jayanti", value: "26 Jan, 1 May, 15 Aug, 2 Oct" },
    { label: "Working one", note: "or wages and a day off within three days", value: "Twice the wages" },
  ],
  updatedFrom: "Bihar's 2027 notification, its National and Festival Holidays Act and Rules and its Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 15 August and 2 October, International Labour Day on 1 May, and four festivals from the Act's Schedule. The Act covers factories and plantations, not government establishments, mines or oil fields." },
        { label: "Who picks the festivals", text: "At the start of each year, or within 60 days of a new establishment starting work, the employer puts up a notice asking employees to choose four festivals from the Schedule. An employee gets the festivals chosen unless the employer, for reasons notified three days before, needs that worker that day." },
        { label: "Calling workers in", text: "To have workers work on a national holiday or 1 May, serve them notice at least 48 hours ahead and put a copy on the notice board. Keep registers of workers called in on national holidays (Form 1) and on festival holidays (Form 2)." },
        { label: "Casual leave", text: "The same Act gives every employee at least seven days' paid casual leave a year, on top of other leave." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Three and five", text: "Section 12-A of the Bihar Shops and Establishments Act, 1953 gives every employee a paid holiday on Republic Day, Independence Day and Gandhi Jayanti, and up to five paid festival holidays a year from the 24 festivals the State declared in 1972. An employee who works one is paid double the normal hourly rate." },
        { label: "The 2025 Act", text: "A Shops and Establishments Act of 2025 was to replace the 1953 Act from a date to be notified. Bihar repealed it in 2026, by ordinance on 1 June and by Act 15 of 2026 on 3 August. No notification bringing it into force was found, so the 1953 Act's holiday rule is shown here." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every national holiday, festival holiday and casual leave day is paid. A worker not on the rolls for the month before a festival holiday is not paid for it; the national holidays are paid from the first day." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a paid holiday on another day within three days." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Bihar's 1976 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Bihar?",
      answer: "Eight paid holidays a year: Republic Day (26 January), May Day (1 May), Independence Day (15 August), Gandhi Jayanti (2 October) and four festivals the workers choose from the Act's Schedule. The same Act gives seven days' casual leave.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a paid holiday on another day within three days. The employer gives 48 hours' notice and records it in the Form 1 register.",
    },
    {
      question: "How many public holidays are there in Bihar in 2027?",
      answer: "34 days: 12 under executive orders and 23 under the Negotiable Instruments Act, with Ambedkar Jayanti and Samrat Ashok Ashtami both on 14 April. There are 22 restricted holidays besides, of which an employee may take three. The General Administration Department notified the list on 15 October 2026. It closes state government offices; factories and shops follow the holidays above.",
    },
  ],
  sourceIds: [
    "br-hol-2027",
    "br-hol-2026",
    "br-hol-2026-amendment",
    "jh-hol-act-1976",
    "br-hol-shops-act-1953",
    "br-hol-shops-act-2025",
    "br-hol-shops-repeal-2026",
    "osh-code-2020",
  ],
  sources: [
    {
      id: "br-hol-2027",
      title: "List of holidays for 2027 (Schedule 1: office holidays under executive orders; Schedule 2: restricted holidays; Schedule 3: holidays under the Negotiable Instruments Act; Schedule 4: annual bank closing), Bihar Gazette Extraordinary 1280",
      number: "No. 3/एच0-01/2026-सा0प्र0 19063",
      date: "2026-10-15",
      authority: "General Administration Department, Government of Bihar",
      url: "https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/1280_2_2026.pdf",
    },
    {
      id: "br-hol-2026",
      title: "List of holidays for 2026 (Schedules 1 to 4, as for 2027), Bihar Gazette Extraordinary 1403",
      number: "No. 3/एच0-01/2025-सा0प्र0 15401",
      date: "2025-08-19",
      authority: "General Administration Department, Government of Bihar",
      url: "https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/1403_2_2025.pdf",
    },
    {
      id: "br-hol-2026-amendment",
      title: "Chitragupta Puja and Bhai Dooj holiday moved from 10 to 11 November 2026 (Schedule 1, item 11 of notification 15401 amended), Bihar Gazette Extraordinary 1383",
      number: "No. 3/एच0-01/2025-सा0प्र0 20490",
      date: "2026-11-06",
      authority: "General Administration Department, Government of Bihar",
      url: "https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/1383_2_2026.pdf",
    },
    {
      id: "br-hol-shops-act-1953",
      title: "Bihar Shops and Establishments Act, 1953 (section 12-A: Republic Day, Independence Day and Gandhi Jayanti and up to five festival holidays on full pay, double the hourly rate for working one; S.O. 2183 of 30 October 1972: the festivals), in the Labour Department's copy",
      number: "Bihar Act VIII of 1954",
      date: "1954-03-17",
      authority: "Labour Resources Department, Government of Bihar",
      url: "https://state.bihar.gov.in/cache/40/Acts/Bihar-Shops-and-Establishment-Act-1953.pdf",
    },
    {
      id: "br-hol-shops-act-2025",
      title: "Bihar Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2025 (section 1(3): in force from a date to be notified; section 31: repeals the 1953 Act), Bihar Gazette Extraordinary 1340",
      number: "Bihar Act 09, 2025",
      date: "2025-08-12",
      authority: "Law Department, Government of Bihar",
      url: "https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/1340_2_2025.pdf",
    },
    {
      id: "br-hol-shops-repeal-2026",
      title: "Bihar Shops and Establishments (Regulation of Employment and Conditions of Service) (Repeal) Act, 2026 (repeals the 2025 Act and Ordinance 1 of 2026), Bihar Gazette Extraordinary 921",
      number: "Bihar Act 15, 2026",
      date: "2026-08-03",
      authority: "Law Department, Government of Bihar",
      url: "https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/921_2_2026.pdf",
    },
  ],
  hub: { list: "34 holidays, notified 15 Oct 2026", factory: "8 a year: 4 fixed, 4 festival" },
  checked: "2026-12-19",
};
