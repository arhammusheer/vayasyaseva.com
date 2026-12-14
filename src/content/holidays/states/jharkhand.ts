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
 * are in restrictedNote, not in the list. The 2027 list is reported as
 * notified: No. 10/सा०अव०-03-04/2026 का.7024, about 25 Nov 2026 (TeamLease,
 * 25 Nov; DCPSOL, 1 Dec: 23 gazetted holidays and 18 by executive order).
 * No government copy was found: the e-Gazette's list of published
 * notifications (8 Dec back to 13 Oct 2026, read 14 Dec 2026) has no
 * holiday notification from Personnel, so no 2027 dates are carried.
 *
 * Left out: the 1976 Act's casual and sick leave beyond the seven days of
 * s.4, and any Jharkhand amendment to the Schedule or to s.12-A (none found
 * in the copies read).
 */
export const holidayState: HolidayStateDetail = {
  slug: "jharkhand",
  name: "Jharkhand",
  lists: {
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
  expected: {
    lastNotified: "10 December 2025",
    note: "Jharkhand notified its 2026 list on 10 December 2025. Its 2027 list is reported as notified (No. 7024, about 25 November 2026), but no government copy was online on 14 December 2026.",
  },
  factory: {
    act: "Bihar Industrial Establishments (National and Festival Holidays and Casual Leave) Act, 1976, as continued in Jharkhand",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Jharkhand Holidays 2027: Factory and Shop Rules",
  description:
    "Jharkhand factories give 8 paid holidays a year: 26 Jan, 1 May, 15 Aug, 2 Oct and 4 festivals the workers pick. Shops give 3 national and 5 festival days.",
  heading: "Holidays in Jharkhand, 2027.",
  lede: "Factories and plantations give eight paid holidays a year: 26 January, 1 May, 15 August, 2 October and four festivals each worker picks from the Act's list. Shops give three national holidays and five festival days. The state's 2027 list for its offices is reported as notified, but no government copy is online yet.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Casual leave", note: "a year, besides other leave", value: "7 days" },
    { label: "Working one", note: "or wages and a day off within three days", value: "Twice the wages" },
  ],
  updatedFrom: "Jharkhand's 2026 notification and its amendments, the 1976 Holidays Act and Rules, and the Shops Act",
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
      question: "Is Jharkhand's 2027 holiday list out?",
      answer: "It is reported as notified, as No. 7024 of about 25 November 2026, but no government copy was online on 14 December 2026, so we do not list its dates yet. The 2026 list came on 10 December 2025, and three amendments followed for the polling day, Ram Navami and Bakrid. The factory and shop holidays do not wait for it.",
    },
  ],
  sourceIds: ["jh-hol-2026", "jh-hol-act-1976", "jh-hol-shops-act-1953", "osh-code-2020"],
  sources: [
    {
      id: "jh-hol-2026",
      title:
        "Holidays for 2026 under the Negotiable Instruments Act, executive orders and the bank closing (Schedules 1 to 3), with the amendments for the municipal polling day (886), Ram Navami (1857) and Bakrid (3453) and corrigendum 7254: Jharkhand Gazette Extraordinary 542 of 2025 and 64, 373 and 279 of 2026, found on the e-Gazette's notification search under the Personnel Department",
      number: "No. 10/सा०अव०-03-03/2025 का०-7244",
      date: "2025-12-10",
      authority: "Personnel, Administrative Reforms and Rajbhasha Department, Government of Jharkhand",
      url: "https://egazette.jharkhand.gov.in/SearchNotification.aspx",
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
  hub: { list: "Reported, not online", factory: "8 a year: 4 fixed, 4 festival" },
  checked: "2026-12-14",
};
