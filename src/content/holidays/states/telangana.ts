import type { HolidayStateDetail } from "../types";

/**
 * Telangana, read on 1 Dec 2026 against the Telangana Factories and
 * Establishments (National, Festival and Other Holidays) Act, 1974 (Act 32
 * of 1974, adapted by G.O.Ms.No.8 of 1 Feb 2016; ss.3, 4, 5), the Rules,
 * 1974 (rr.3 to 6-A) and the Labour Commissioner's letter H2/4860/2020
 * with the zones' 2021 shop holiday orders under s.31(1) of the Shops Act.
 * Rule 3 still speaks of five festival holidays with 1 May optional; the
 * Act, as amended by Act 21 of 1980, fixes 1 May and four festivals, which
 * is what this page states. Re-read on 2 Dec 2026 to settle the 1 Dec
 * cross-check's conflict (Simpliance gives 9): s.3(1) reads 26 January,
 * 1 May, 15 August, 2 October "and four other holidays", so 8 stands.
 *
 * The 2026 list (2 Dec 2026) is read from the state portal's "Calendar -
 * 2026" page (27 general and 26 optional holidays, marked by colour), as
 * G.O.Rt.No.1715 itself was not online (not on the G.O. register or the
 * e-Gazette); its number and date are as Keka cites them and match the
 * Negotiable Instruments Act G.O.Rt.No.1716 of the same day, read in the
 * Gazette (No. 216, misdated 18 August 2025 on its masthead), from which
 * the two weekday bank-only days come (1 April; May Day). The Bakrid change
 * (G.O.Rt.No.717, 22 May 2026, Gazette No. 107) is applied to its row and
 * named in restrictedNote (19 Dec 2026). Left out: the Hyderabad-area holiday of
 * 25 September 2026 for the Ganesh immersion (G.O.Rt.No.1396), a local
 * holiday. Every date agrees with Keka and greytHR.
 *
 * The 2027 list (G.O.Rt.No.1743, 28 Nov 2026) is read on 8 Dec 2026 from the
 * G.O. as AscentHR published it (3 pages: the order, Annexure-I with 27
 * general holidays, Annexure-II with 25 optional), as it was not on the
 * G.O. register, the e-Gazette (newest issue 30 Nov 2026) or the state
 * portal that day; the monitor flagged AscentHR's post on 4 Dec 2026. The
 * G.O. prints the wrong weekday for five general holidays (Holi 23 March
 * "Monday", Muharram 16 June "Tuesday", Sri Krishna Astami 26 August
 * "Wednesday", Vijaya Dasami 9 October "Sunday", the day after 10 October
 * "Monday"); the dates agree with its own Saka-era column, so the dates
 * stand as notified. Every date agrees with Sakshi Post and Siasat (both
 * 1 Dec 2026). No 2027 Negotiable Instruments Act G.O. (for banks) was
 * found, so the list carries no bank-only days. Replace the source with
 * the government's copy once the e-Gazette or the portal posts it.
 *
 * The Rangareddy zone's 2027 orders for shops (s.31(1) of the Shops Act, nine
 * days) and factories (s.3 of the 1974 Act, eight), both Proc. No.
 * F/NFHA-2027(RRZ)/2026 of 17 Dec 2026, are read on 25 Dec 2026 from the
 * signed and stamped scan AscentHR published (2 pages); TeamLease RegTech
 * (22 Dec 2026) prints the same dates. They cover 16 districts; Hyderabad
 * is not one of them. Neither was in the e-Gazette on 25 Dec 2026.
 *
 * Left out: the other zones' 2027 orders (none found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "telangana",
  name: "Telangana",
  lists: {
    2027: {
      sourceId: "tg-hol-2027",
      notified: "General Administration (Spl.E) Department G.O.Rt.No.1743, 28 November 2026",
      restrictedNote: "State government employees may take up to five of the 25 optional holidays. General holidays on a Sunday or a second Saturday are listed as notified. The G.O. gives the wrong weekday for five general holidays; the dates here are the G.O.'s own. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year Day", kind: "restricted" },
        { date: "2027-01-06", name: "Shab-e-Meraj", kind: "restricted" },
        { date: "2027-01-14", name: "Bhogi", kind: "public" },
        { date: "2027-01-15", name: "Sankranti", kind: "public" },
        { date: "2027-01-16", name: "Kanumu", kind: "restricted" },
        { date: "2027-01-24", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Sri Panchami", kind: "restricted" },
        { date: "2027-02-28", name: "Shahadat Hzt Ali (R.A.)", kind: "restricted" },
        { date: "2027-03-05", name: "Jumatul-Wada", kind: "restricted" },
        { date: "2027-03-06", name: "Maha Shivaratri", kind: "public" },
        { date: "2027-03-07", name: "Shab-e-Qader", kind: "restricted" },
        { date: "2027-03-10", name: "Eidul Fitr (Ramzan)", kind: "public" },
        { date: "2027-03-11", name: "Following day of Ramzan", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-05", name: "Babu Jagjivan Ram's Birthday", kind: "public" },
        { date: "2027-04-07", name: "Ugadi", kind: "public" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2027-04-14", name: "Tamil New Year's Day", kind: "restricted" },
        { date: "2027-04-15", name: "Sri Rama Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahaveer Jayanthi", kind: "restricted" },
        { date: "2027-05-09", name: "Basava Jayanthi", kind: "restricted" },
        { date: "2027-05-17", name: "Eidul Azha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-05-25", name: "Eid-e-Ghadeer", kind: "restricted" },
        { date: "2027-06-14", name: "9th Moharram", kind: "restricted" },
        { date: "2027-06-16", name: "Shahadat Imam Hussain (R.A.), 10th Moharram", kind: "public" },
        { date: "2027-07-05", name: "Ratha Yathra", kind: "restricted" },
        { date: "2027-07-25", name: "Arbayeen", kind: "restricted" },
        { date: "2027-08-02", name: "Bonalu", kind: "public" },
        { date: "2027-08-13", name: "Varalakshmi Vratham", kind: "restricted" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Eid Miladun Nabi", kind: "public" },
        { date: "2027-08-15", name: "Parsi New Year's Day", kind: "restricted" },
        { date: "2027-08-17", name: "Sravana Purnima / Rakhi Purnima", kind: "restricted" },
        { date: "2027-08-26", name: "Sri Krishna Astami", kind: "public" },
        { date: "2027-09-04", name: "Vinayaka Chavithi", kind: "public" },
        { date: "2027-09-13", name: "Yaz Dahum Shareef", kind: "restricted" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanthi", kind: "public" },
        { date: "2027-10-07", name: "Saddula Bathukamma (Durgashtami)", kind: "public" },
        { date: "2027-10-08", name: "Maharnavami", kind: "restricted" },
        { date: "2027-10-09", name: "Vijaya Dasami / Dussehra", kind: "public" },
        { date: "2027-10-10", name: "Following day of Vijaya Dasami", kind: "public" },
        { date: "2027-10-15", name: "Birthday of Hzt. Syed Mohammed Juvanpuri Mahdi Ma'ud (A.S.)", kind: "restricted" },
        { date: "2027-10-28", name: "Naraka Chaturdhi", kind: "restricted" },
        { date: "2027-10-29", name: "Deepavali", kind: "public" },
        { date: "2027-11-14", name: "Kartika Purnima / Guru Nanak's Jayanthi", kind: "public" },
        { date: "2027-12-12", name: "Birthday of Hazrath Ali (R.A.)", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
        { date: "2027-12-26", name: "Following day of Christmas (Boxing Day)", kind: "public" },
      ],
      secondary: [
        { publisher: "Sakshi Post", url: "https://www.sakshipost.com/news/telangana/telangana-holidays-2027-check-complete-list-general-and-optional-holidays-483692", date: "2026-12-01", agrees: "all 27 general and 25 optional holidays" },
        { publisher: "Siasat", url: "https://www.siasat.com/list-of-general-optional-holidays-in-telangana-for-2027-3590701/", date: "2026-12-01", agrees: "all 27 general and 25 optional holidays" },
      ],
    },
    2026: {
      sourceId: "tg-hol-2026",
      notified: "General Administration (Spl.E) Department G.O.Rt.No.1715, 6 December 2025, and G.O.Rt.No.1716 of the same day for banks",
      restrictedNote: "26 optional holidays; Tamil New Year's Day falls on Dr Ambedkar's Birthday, already a general holiday. G.O.Rt.No.717 of 22 May 2026 moved Eid-ul-Azha (Bakrid) to Thursday, 28 May. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2026-01-01", name: "New Year", kind: "restricted" },
        { date: "2026-01-03", name: "Birthday of Hazrath Ali", kind: "restricted" },
        { date: "2026-01-14", name: "Bhogi", kind: "public" },
        { date: "2026-01-15", name: "Sankranti / Pongal", kind: "public" },
        { date: "2026-01-16", name: "Kanumu", kind: "restricted" },
        { date: "2026-01-17", name: "Shab-e-Meraj", kind: "restricted" },
        { date: "2026-01-23", name: "Sri Panchami", kind: "restricted" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-04", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2026-02-15", name: "Maha Shivaratri", kind: "public" },
        { date: "2026-03-03", name: "Holi", kind: "public" },
        { date: "2026-03-10", name: "Shahadat Hazrath Ali (R.A.)", kind: "restricted" },
        { date: "2026-03-13", name: "Jumatul-Vida", kind: "restricted" },
        { date: "2026-03-17", name: "Shab-e-Qader", kind: "restricted" },
        { date: "2026-03-19", name: "Ugadi", kind: "public" },
        { date: "2026-03-21", name: "Ramzan (Eid-ul-Fitr)", kind: "public" },
        { date: "2026-03-22", name: "Following day of Ramzan", kind: "public" },
        { date: "2026-03-27", name: "Sri Rama Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahaveer Jayanthi", kind: "restricted" },
        { date: "2026-04-01", name: "Annual closing of accounts", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-05", name: "Babu Jagjivan Ram's Birthday", kind: "public" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2026-04-14", name: "Tamil New Year's Day", kind: "restricted" },
        { date: "2026-04-20", name: "Basava Jayanthi", kind: "restricted" },
        { date: "2026-05-01", name: "May Day", kind: "bank" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "restricted" },
        { date: "2026-05-28", name: "Eid-ul-Azha (Bakrid) (moved from 27 May)", kind: "public" },
        { date: "2026-06-04", name: "Eid-e-Ghadeer", kind: "restricted" },
        { date: "2026-06-25", name: "9th Moharram", kind: "restricted" },
        { date: "2026-06-26", name: "Moharram", kind: "public" },
        { date: "2026-07-16", name: "Ratha Yathra", kind: "restricted" },
        { date: "2026-08-04", name: "Arbayeen", kind: "restricted" },
        { date: "2026-08-10", name: "Bonalu", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-15", name: "Parsi New Year", kind: "restricted" },
        { date: "2026-08-21", name: "Varalakshmi Vratham", kind: "restricted" },
        { date: "2026-08-26", name: "Eid Milad-un-Nabi", kind: "public" },
        { date: "2026-08-28", name: "Sravana Purnima / Rakhi Purnima", kind: "restricted" },
        { date: "2026-09-04", name: "Sri Krishna Ashtami", kind: "public" },
        { date: "2026-09-14", name: "Vinayaka Chavithi", kind: "public" },
        { date: "2026-09-23", name: "Yazdahum Shareef", kind: "restricted" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanthi", kind: "public" },
        { date: "2026-10-18", name: "Saddula Bathukamma", kind: "public" },
        { date: "2026-10-19", name: "Maharnavami", kind: "restricted" },
        { date: "2026-10-20", name: "Vijaya Dasami", kind: "public" },
        { date: "2026-10-21", name: "Following day of Vijaya Dasami", kind: "public" },
        { date: "2026-10-26", name: "Birthday of Hazrath Syed Mohammed Juvanpuri", kind: "restricted" },
        { date: "2026-11-08", name: "Deepavali", kind: "public" },
        { date: "2026-11-08", name: "Naraka Chaturdashi", kind: "restricted" },
        { date: "2026-11-24", name: "Kartika Purnima / Guru Nanak's Birthday", kind: "public" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
        { date: "2026-12-26", name: "Boxing Day", kind: "public" },
        { date: "2026-12-26", name: "Birthday of Hazrath Ali", kind: "restricted" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/telangana", agrees: "all 27 general and 26 optional holidays as first notified (Bakrid on 27 May) and the G.O. number" },
        { publisher: "greytHR", url: "https://www.greythr.com/wiki/acts/st-telangana/holidays/2026/", agrees: "every date it gives, as first notified: 23 general and 4 optional holidays" },
      ],
    },
  },
  terms: { main: "general", extra: "optional" },
  applies: [
    { who: "Factories", days: "8 paid holidays per year", text: "26 January, 1 May, 15 August, 2 October and 4 festival holidays notified for each zone by the Joint Commissioner of Labour. For 2027 the Rangareddy zone has 15 January (Sankranti), 10 March (Ramzan), 7 April (Ugadi) and 25 December. Work on a holiday: double wages, or normal wages and a compensatory off within 3 days before or after." },
    { who: "Shops and offices", days: "9 paid holidays in 2027 in the Rangareddy zone", text: "15 January, 26 January, 10 March, 7 April, 1 May, 2 June (Telangana Formation Day), 15 August, 2 October and 25 December. The zone has 16 districts, including Rangareddy, Medchal-Malkajgiri and Sangareddy. Hyderabad district is not in this order; each zone issues its own." },
  ],
  factory: { act: "Telangana Factories and Establishments (National, Festival and Other Holidays) Act, 1974", total: 8 },
  title: "Telangana Holiday List 2027: 27 Public Holidays, PDF",
  description: "Telangana holiday list 2027: 27 general holidays and 25 optional holidays with date and day, gazette notification PDF and paid holidays for factories and shops.",
  updatedFrom: "Telangana's 2027 and 2026 holiday G.O.s, the Rangareddy zone's 2027 orders and its Holidays Act and Rules",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and four festivals." },
        { label: "Who picks the festivals", text: "The Joint Commissioner of Labour for each zone notifies them by 10 December for the next year, after consulting employers' and workers' organisations. An employer may swap a festival holiday for another day with the workers' consent, informing the government." },
        { label: "Statement", text: "Other establishments send the Inspector a Form I statement of the year's holidays by registered post before the year starts, display it, and keep a Form III register. These rules do not apply to factories and manufacturing establishments." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Shops Act", text: "Under section 31(1) of the Telangana Shops and Establishments Act, 1988, the Joint Commissioner of Labour for each zone notifies the paid national and festival holidays for shops and establishments every year." },
        { label: "Rangareddy zone, 2027", text: "Nine paid holidays by the order of 17 December 2026, in Rangareddy, Medchal-Malkajgiri, Vikarabad, Medak, Siddipet, Sangareddy, Nizamabad, Kamareddy, Nalgonda, Yadadri-Bhongir, Suryapet, Mahabubnagar, Nagarkurnool, Wanaparthy, Jogulamba-Gadwal and Narayanpet. Factories in these districts have the same days except 2 June." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every holiday is paid, if the worker has worked at least 30 days in the 90 days before it. A worker already on paid leave gets no separate holiday wage." },
        { label: "Working a holiday", text: "The employer serves notice on the worker at least 24 hours ahead and sends a copy to the Inspector. The worker chooses twice the wages, or the day's wages and a substitute paid holiday on one of the three days before or after." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Telangana's 1974 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid holidays are compulsory for factories in Telangana?",
      answer: "Eight a year, all paid: 26 January, 1 May, 15 August, 2 October and four festivals notified for the zone by the Joint Commissioner of Labour. Shops follow their own zone notification under the Shops Act.",
    },
    {
      question: "What is the payment for working on a national or festival holiday in Telangana?",
      answer: "With 24 hours' notice the employer can ask them to work. The worker then chooses twice the day's wages, or the day's wages and a substitute paid holiday within three days either side.",
    },
  ],
  sourceIds: ["tg-hol-act-1974", "tg-hol-rules-1974", "tg-hol-zone-rr-2027", "tg-hol-shops-2021", "tg-hol-2027", "tg-hol-2026", "tg-hol-bank-2026", "tg-hol-2026-bakrid", "osh-code-2020"],
  sources: [
    {
      id: "tg-hol-act-1974",
      title: "Telangana Factories and Establishments (National, Festival and Other Holidays) Act, 1974, adapted by G.O.Ms.No.8 of 2016 (section 3: holidays; section 4: statement; section 5: wages and work on a holiday)",
      number: "Act No. 32 of 1974",
      date: "1974-08-28",
      authority: "Labour Department, Government of Telangana",
      url: "https://labour.telangana.gov.in/content/ActsRules/Act_32_of_1974.pdf",
    },
    {
      id: "tg-hol-rules-1974",
      title: "Telangana Factories and Establishments (National, Festival and Other Holidays) Rules, 1974 (rule 3: festivals notified by 10 December; rules 4 to 6: statement, notice, register; rule 6-A: factories)",
      number: "G.O.Ms.No. 966, Employment and Social Welfare",
      date: "1974-12-16",
      authority: "Labour Department, Government of Telangana",
      url: "https://labour.telangana.gov.in/content/ActsRules/TS_National_Festivals_other_holidays_rules_1974.pdf",
    },
    {
      id: "tg-hol-zone-rr-2027",
      title: "National, festival and other holidays with wages for 2027 in the Rangareddy zone: nine for shops and establishments, eight for factories (the signed orders, as AscentHR published them)",
      number: "Proc. No. F/NFHA-2027(RRZ)/2026",
      date: "2026-12-17",
      authority: "Joint Commissioner of Labour, Rangareddy Zone, Hyderabad",
      url: "https://ascent-hr.com/wp-content/uploads/2026/12/Telangana-Rangareddy-Labour-Department_List-of-Holidays-2027.pdf",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/telangana/tg-hol-zone-rr-2027-f6462015.pdf",
    },
    {
      id: "tg-hol-shops-2021",
      title: "Telangana Shops and Establishments Act, 1988, section 31: national, festival and other holidays notified by the Joint Commissioners of Labour for 2021",
      number: "Lr. No. H2/4860/2020",
      date: "2020-12-16",
      authority: "Commissioner of Labour, Telangana",
      url: "https://labour.telangana.gov.in/content/cos/CamScanner%2012-17-2020%2013.41.30.pdf",
    },
    {
      id: "tg-hol-2027",
      title: "General Holidays and Optional Holidays for the year 2027 (the G.O., as AscentHR published it; not on the G.O. register, the e-Gazette or the state portal on 8 December 2026)",
      number: "G.O.Rt.No.1743, General Administration (Spl.E)",
      date: "2026-11-28",
      authority: "General Administration Department, Government of Telangana",
      url: "https://ascent-hr.com/wp-content/uploads/2026/12/Telangana_List-of-Holidays-for-the-year-2027.pdf",
    },
    {
      id: "tg-hol-2026",
      title: "List of Holidays - 2026: general and optional holidays (Telangana State Portal, Calendar - 2026)",
      number: "G.O.Rt.No.1715, General Administration (Spl.E)",
      date: "2025-12-06",
      authority: "General Administration Department, Government of Telangana",
      url: "https://www.telangana.gov.in/downloads/calendar-2026/",
    },
    {
      id: "tg-hol-bank-2026",
      title: "Holidays under the Negotiable Instruments Act, 1881 for the year 2026 (Telangana Gazette, Part I Extraordinary, No. 216)",
      number: "G.O.Rt.No.1716, General Administration (Spl.E)",
      date: "2025-12-06",
      authority: "General Administration Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1769753367122",
    },
    {
      id: "tg-hol-2026-bakrid",
      title: "Change of the general holiday for Eid-ul-Azha (Bakrid) to 28 May 2026 (Thursday) from 27 May 2026 (Wednesday) (Telangana Gazette, Part I Extraordinary, No. 107)",
      number: "G.O.Rt.No.717, General Administration (Spl.E)",
      date: "2026-05-22",
      authority: "General Administration Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1780644988098",
    },
  ],
  hub: { factory: "8 a year: 4 national, 4 festival" },
  checked: "2026-12-25",
};
