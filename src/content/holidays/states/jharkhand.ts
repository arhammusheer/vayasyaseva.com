import type { HolidayStateDetail } from "../types";

/**
 * Jharkhand, read on 2 Dec 2026. The factory law is the Bihar Industrial
 * Establishments (National and Festival Holidays and Casual Leave) Act, 1976
 * (Bihar Act 17 of 1977; ss.2(e), 3, 4, 6, 12 and the Schedule as extended
 * by S.O. 1298 of 25 Nov 1985) and its Rules, 1979 (S.O. 1492 of 15 Oct
 * 1979; rr.3 to 5), continued in Jharkhand under s.85 of the Bihar
 * Reorganisation Act, 2000. Both are read in the Labour Department's copy
 * on Shramadhan: the English text of the Bill as passed, with the Hindi Act
 * and the English and Hindi Rules. The shop law is s.12-A of the Bihar
 * Shops and Establishments Act, 1953, adapted by S.O. 2/SEA (LC) 501/2001
 * L&T-2870 of 14 Nov 2002, and its festival list (S.O. 2183 of 30 Oct
 * 1972, 24 festivals as amended), read in the department's scan of a
 * commercial "Jharkhand Shops and Establishment Laws".
 *
 * The 2026 list is Personnel Department notification 7244 of 10 Dec 2025
 * (Jharkhand Gazette Extraordinary 542), with its amendments: 886 (polling
 * day, municipal areas, 23 Feb), 1857 (Ram Navami moved from 26 to 27
 * March) and 3453 (Bakrid moved from 27 to 28 May), and corrigendum 7254
 * (the note's Maha Shivaratri is 15 February, not January). All are on the
 * state e-Gazette, which serves them only through its search form, so the
 * source points at that form. Festivals the notification names as falling
 * on a Sunday (not declared, but holidays where Sunday is a working day)
 * are in restrictedNote, not in the list. The gazette numbers (542 and 572
 * of 2025; 64, 373 and 279 of 2026) were read off the copies on 19 Dec 2026.
 *
 * The 2027 list is Personnel Department notification No. 10/सा०अव०-03-04/2026
 * का०-7024 of 25 Nov 2026, Jharkhand Gazette Extraordinary No. 571 of
 * 2 Dec 2026 (6 pages, Hindi), read on 19 Dec 2026 from the e-Gazette's
 * copy: its notification search (Personnel, Administrative Reforms &
 * Rajbhasha Department, notification number 7024) lists it as gazette 571,
 * pages 1 to 6, dated 25/11/2026. It was not in the recent-notifications
 * list read on 14 Dec 2026. The PDF is typeset, not scanned; its text layer
 * drops Devanagari conjuncts, so names were read from the rendered pages
 * and dates and weekdays from both. Schedule 1 (23 holidays under the
 * Negotiable Instruments Act) and Schedule 2 (18 under executive orders)
 * are listed as public, Schedule 3's one day (1 April, not for government
 * offices) as bank. Every printed weekday agrees with the calendar. As in
 * 2026, the festivals the notes name as falling on a Sunday (15 August
 * Independence Day and Milad-un-Nabi, 14 November Guru Nanak Jayanti,
 * 12 September Karma Puja (Phulkhonsi), 31 October Bhaiya Dooj and
 * Chitragupta Puja) are in restrictedNote, not in the list. Note ii keeps
 * the five-day week in the Secretariat and the six-day week in field
 * offices. factoHR agrees with every date and schedule, 1 April and the
 * Sunday festivals included; SarkariJobs with all 23 and 18 (it leaves out
 * 1 April). DCPSOL and TeamLease RegTech give the number and counts only.
 *
 * Our copies (22 Dec 2026) of Gazette Extraordinary 571 of 2026 and 542 of
 * 2025 (dated 15 Dec 2025), as the e-Gazette's search serves them, are on
 * cdn.vayasyaseva.com, since the search gives no link that lasts.
 *
 * Left out: the 1976 Act's casual and sick leave beyond the seven days of
 * s.4, and any Jharkhand amendment to the Schedule or to s.12-A (none found
 * in the copies read).
 */
export const holidayState: HolidayStateDetail = {
  slug: "jharkhand",
  name: "Jharkhand",
  lists: {
    2027: {
      sourceId: "jh-hol-2027",
      notified: "Personnel, Administrative Reforms and Rajbhasha Department notification No. 10/सा०अव०-03-04/2026 का०-7024, 25 November 2026",
      restrictedNote:
        "23 holidays under the Negotiable Instruments Act, 18 more under executive orders that close state government and revenue offices, and the 1 April bank closing for banks only. Four days fall on a Sunday and were not declared separately: Independence Day and Milad-un-Nabi (15 August), Karma Puja (Phulkhonsi, 12 September), Bhaiya Dooj and Chitragupta Puja (31 October) and Guru Nanak Jayanti (14 November); they are holidays where Sunday is a working day. Islamic festival dates depend on the moon.",
      holidays: [
        { date: "2027-01-12", name: "Sohrai", kind: "public" },
        { date: "2027-01-13", name: "Sohrai (Khuntaw)", kind: "public" },
        { date: "2027-01-14", name: "Makar Sankranti", kind: "public" },
        { date: "2027-01-23", name: "Subhas Chandra Bose Jayanti", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Basant Panchami", kind: "public" },
        { date: "2027-02-20", name: "Sant Ravidas Jayanti", kind: "public" },
        { date: "2027-03-06", name: "Maha Shivaratri", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-22", name: "Holika Dahan", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
        { date: "2027-04-09", name: "Sarhul", kind: "public" },
        { date: "2027-04-10", name: "Sarhul (Phulkhonsi)", kind: "public" },
        { date: "2027-04-14", name: "Ambedkar Jayanti", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-01", name: "Labour Day", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima / Pandit Raghunath Murmu's Birthday", kind: "public" },
        { date: "2027-06-16", name: "Muharram", kind: "public" },
        { date: "2027-06-30", name: "Hul Diwas", kind: "public" },
        { date: "2027-07-05", name: "Rath Yatra", kind: "public" },
        { date: "2027-08-09", name: "Vishwa Adivasi Diwas", kind: "public" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami", kind: "public" },
        { date: "2027-09-04", name: "Ganesh Chaturthi", kind: "public" },
        { date: "2027-09-11", name: "Karma Puja", kind: "public" },
        { date: "2027-09-17", name: "Vishwakarma Puja", kind: "public" },
        { date: "2027-10-01", name: "Sharadiya Navratri (Kalash Sthapana)", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2027-10-06", name: "Dussehra (Maha Saptami)", kind: "public" },
        { date: "2027-10-07", name: "Maha Ashtami", kind: "public" },
        { date: "2027-10-08", name: "Maha Navami", kind: "public" },
        { date: "2027-10-09", name: "Vijayadashami", kind: "public" },
        { date: "2027-10-29", name: "Diwali", kind: "public" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "public" },
        { date: "2027-11-04", name: "Surya Shashthi Dala Chhath (evening arghya)", kind: "public" },
        { date: "2027-11-05", name: "Surya Shashthi Dala Chhath (morning arghya)", kind: "public" },
        { date: "2027-11-15", name: "Bhagwan Birsa Munda Jayanti / State Foundation Day", kind: "public" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        {
          publisher: "factoHR",
          url: "https://factohr.com/holiday-list-in-india/jharkhand",
          date: "2026-12-14",
          agrees: "all 23 Negotiable Instruments Act holidays, the 18 under executive orders and the 1 April bank closing, each in its schedule, and the four Sunday festivals",
        },
        {
          publisher: "SarkariJobs",
          url: "https://www.sarkarijobs.com/government-holidays/india-2027/jharkhand/",
          date: "2026-12-13",
          agrees: "all 23 Negotiable Instruments Act holidays and the 18 under executive orders (it leaves out the 1 April bank closing)",
        },
      ],
    },
    2026: {
      sourceId: "jh-hol-2026",
      notified:
        "Personnel, Administrative Reforms and Rajbhasha Department notification No. 10/सा०अव०-03-03/2025 का०-7244, 10 December 2025, as amended by Nos. 886 (13 February 2026), 1857 (25 March 2026) and 3453 (25 May 2026)",
      restrictedNote:
        "21 holidays under the Negotiable Instruments Act and the 23 February polling day in municipal areas, 13 more under executive orders that close state government and revenue offices, and the 1 April bank closing for banks only. Nine festivals fall on a Sunday and were not declared separately (Maha Shivaratri, Diwali and Birsa Munda Jayanti among them); they are holidays where Sunday is a working day. Islamic festival dates depend on the moon.",
      holidays: [
        { date: "2026-01-12", name: "Sohrai", kind: "public" },
        { date: "2026-01-13", name: "Sohrai (Khuntaw)", kind: "public" },
        { date: "2026-01-14", name: "Makar Sankranti", kind: "public" },
        { date: "2026-01-23", name: "Subhas Chandra Bose Jayanti / Basant Panchami", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-23", name: "Municipal general election polling day (municipal areas voting that day)", kind: "public" },
        { date: "2026-03-03", name: "Holika Dahan", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr / Sarhul", kind: "public" },
        { date: "2026-03-27", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-14", name: "Ambedkar Jayanti", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima / Pandit Raghunath Murmu's Birthday", kind: "public" },
        { date: "2026-05-01", name: "Labour Day", kind: "public" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2026-06-26", name: "Muharram", kind: "public" },
        { date: "2026-06-30", name: "Hul Diwas", kind: "public" },
        { date: "2026-07-16", name: "Rath Yatra", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Milad-un-Nabi or Id-e-Milad (Prophet Mohammad's Birthday)", kind: "public" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-14", name: "Ganesh Chaturthi", kind: "public" },
        { date: "2026-09-17", name: "Vishwakarma Puja", kind: "public" },
        { date: "2026-09-22", name: "Karma Puja", kind: "public" },
        { date: "2026-09-23", name: "Karma Puja (Phulkhonsi)", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2026-10-19", name: "Maha Ashtami", kind: "public" },
        { date: "2026-10-20", name: "Maha Navami / Vijayadashami", kind: "public" },
        { date: "2026-11-09", name: "Govardhan Puja", kind: "public" },
        { date: "2026-11-11", name: "Bhaiya Dooj / Chitragupta Puja", kind: "public" },
        { date: "2026-11-16", name: "Surya Shashthi Dala Chhath (morning arghya)", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak Jayanti", kind: "public" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        {
          publisher: "Keka",
          url: "https://www.keka.com/compliance/public-holiday/jharkhand",
          agrees: "every date, with the Ram Navami, Bakrid and 23 February polling-day changes, and the gazette number",
        },
        {
          publisher: "TeamLease RegTech",
          url: "https://teamleaseregtech.com/updates/article/50790/government-of-jharkhand-issued-gazetted-holidays-for-the-year-2026/",
          date: "2025-12-16",
          agrees: "the notification date and its six dates other than Diwali, which falls on a Sunday and is not declared",
        },
      ],
    },
  },
  factory: {
    act: "Bihar Industrial Establishments (National and Festival Holidays and Casual Leave) Act, 1976, as continued in Jharkhand",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Jharkhand Holiday List 2027: 41 Holidays, Factories",
  description:
    "Jharkhand's 2027 list: 23 holidays under the NI Act and 18 by executive order. Factories give 8 paid holidays: 26 Jan, 1 May, 15 Aug, 2 Oct and 4 festivals.",
  heading: "Holidays in Jharkhand, 2027.",
  lede: "The state's 2027 list closes its offices on 41 days: 23 holidays under the Negotiable Instruments Act and 18 by executive order, Sohrai, Sarhul and Karma Puja among them. Factories and plantations follow a different rule: eight paid holidays a year, 26 January, 1 May, 15 August, 2 October and four festivals each worker picks from the Act's list. Shops give three national holidays and five festival days.",
  glance: [
    { label: "Holidays in 2027", note: "state offices: 23 under the NI Act, 18 by executive order", value: "41", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "8" },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Working one", note: "or wages and a day off within three days", value: "Twice the wages" },
  ],
  updatedFrom: "Jharkhand's 2027 notification, the 2026 notification and its amendments, the 1976 Holidays Act and Rules, and the Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "Who it covers", text: "Factories under the Factories Act, 1948 and plantations, except establishments of the central or state government, mines and oil fields. Managers and supervisors paid more than ₹500 a month are left out." },
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August, 2 October and four festivals from the Act's Schedule of 23, Sarhul, Chhath, Makar Sankranti and Holi among them." },
        { label: "Who picks the festivals", text: "At the start of each year, or within 60 days of a new establishment starting work, the employer displays a notice asking the workers to choose their four festival holidays from the Schedule. Each worker takes the festivals chosen." },
        { label: "Calling workers in", text: "To work on 26 January, 15 August, 2 October or 1 May, serve the workers notice at least 48 hours ahead and put a copy on the notice board. To keep a worker on a festival, give the reasons three days before it." },
        { label: "Registers", text: "Keep Form 1 for workers called in on a national holiday or 1 May, Form 2 for festival holidays and Form 3 for casual leave, open to the workers and the Inspector." },
        { label: "Casual leave", text: "At least seven days' casual leave a year, besides any other leave the law gives." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "National days", text: "Every employee of a shop or establishment gets a holiday on full pay on Republic Day, Independence Day and Gandhi Jayanti." },
        { label: "Festival days", text: "Up to five more days on full pay for festivals the State declares. Its list has 24: New Year's Day, Holi, Ram Navami, Shivratri, 1 May, Durga Puja, Diwali, Chhath, Id-ul-Fitr, Muharram, Christmas, Sarhul and others." },
        { label: "Working one", text: "An employee asked to work on any of these holidays is paid double the normal rate, calculated by the hour." },
        { label: "Weekly day off", text: "Every shop closes one whole day a week, the day shown on a notice at the entrance, and no wages are cut for it." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every holiday and day of casual leave is paid, whatever the contract says." },
        { label: "Service needed", text: "A worker not on the rolls for the month before a festival holiday, 1 May or casual leave is not paid for it. The three national holidays are paid regardless." },
        { label: "Working a holiday", text: "The worker chooses twice the day's wages, or the day's wages and a paid holiday on another day within three days." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. The Bihar Act of 1976 still applies in Jharkhand." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Jharkhand?",
      answer: "Eight a year, all paid: 26 January, 1 May, 15 August, 2 October and four festivals each worker picks from the Act's Schedule at the start of the year. Workers also get at least seven days' casual leave.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a paid holiday on another day within three days. The employer serves 48 hours' notice first and records it in Form 1.",
    },
    {
      question: "How many government holidays are there in Jharkhand in 2027?",
      answer: "41: 23 under the Negotiable Instruments Act and 18 under executive orders, which together close state government and revenue offices. Banks also close on 1 April. Four days fall on a Sunday and are not declared separately, Independence Day among them. The Personnel Department notified the list on 25 November 2026 (No. 7024), and the Jharkhand Gazette carried it on 2 December. Factories and shops follow the Acts above.",
    },
  ],
  sourceIds: ["jh-hol-2027", "jh-hol-2026", "jh-hol-act-1976", "jh-hol-shops-act-1953", "osh-code-2020"],
  sources: [
    {
      id: "jh-hol-2027",
      title:
        "Holidays for 2027 under the Negotiable Instruments Act (Schedule 1: 23), executive orders (Schedule 2: 18) and the bank closing (Schedule 3), in Hindi: Jharkhand Gazette Extraordinary No. 571 of 2 December 2026; on the e-Gazette's notification search, choose the Personnel, Administrative Reforms & Rajbhasha Department, enter notification number 7024 and open gazette 571",
      number: "No. 10/सा०अव०-03-04/2026 का०-7024",
      date: "2026-11-25",
      authority: "Personnel, Administrative Reforms and Rajbhasha Department, Government of Jharkhand",
      url: "https://egazette.jharkhand.gov.in/SearchNotification.aspx",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/jharkhand/jh-hol-2027-7a9fff80.pdf",
    },
    {
      id: "jh-hol-2026",
      title:
        "Holidays for 2026 under the Negotiable Instruments Act, executive orders and the bank closing (Schedules 1 to 3), with the amendments for the municipal polling day (886), Ram Navami (1857) and Bakrid (3453) and corrigendum 7254: Jharkhand Gazette Extraordinary No. 542 (7244) and No. 572 (7254) of 2025 and Nos. 64 (886), 373 (1857) and 279 (3453) of 2026, in Hindi; on the e-Gazette's notification search, choose the Personnel, Administrative Reforms & Rajbhasha Department and enter the notification number",
      number: "No. 10/सा०अव०-03-03/2025 का०-7244",
      date: "2025-12-10",
      authority: "Personnel, Administrative Reforms and Rajbhasha Department, Government of Jharkhand",
      url: "https://egazette.jharkhand.gov.in/SearchNotification.aspx",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/jharkhand/jh-hol-2026-754c0e5c.pdf",
    },
    {
      id: "jh-hol-act-1976",
      title:
        "Bihar Industrial Establishments (National and Festival Holidays and Casual Leave) Act, 1976 (section 3: three national holidays, four festivals and 1 May; section 4: seven days' casual leave; section 6: wages and twice the wages or a substitute holiday; Schedule) and Rules, 1979 (rule 3: notice and choice of festivals; rule 5: registers), in the Labour Department's copy",
      number: "Bihar Act 17 of 1977",
      date: "1977-11-15",
      authority: "Labour Department, Government of Jharkhand",
      url: "https://shramadhan.jharkhand.gov.in/ftp/WebAdmin/documents/Industrial_establishmentbill_(nationalandfestivalholidaysandleave)1971.pdf",
    },
    {
      id: "jh-hol-shops-act-1953",
      title:
        "Bihar Shops and Establishments Act, 1953 as adapted for Jharkhand (section 12: weekly closure; section 12-A: three national holidays and up to five festival holidays, double pay for working one; S.O. 2183 of 30 October 1972: the festival list), in the Labour Department's copy",
      number: "Bihar Act VIII of 1954; adapted by S.O. No. 2/SEA (LC) 501/2001 L&T-2870",
      date: "2002-11-14",
      authority: "Labour Department, Government of Jharkhand",
      url: "https://shramadhan.jharkhand.gov.in/ftp/WebAdmin/documents/Jharkhand_ShopEstablishment_Act.pdf",
    },
  ],
  hub: { list: "41 holidays, notified 25 Nov 2026", factory: "8 a year: 4 fixed, 4 festival" },
  checked: "2026-12-22",
};
