import type { HolidayStateDetail } from "../types";

/**
 * Andhra Pradesh, read on 1 Dec 2026 against the Labour Department's text of
 * the Andhra Pradesh Factories and Establishments (National, Festival and
 * Other Holidays) Act, 1974 (a summary, without section numbers), the
 * Rules, 1974 (G.O.Ms.No.966; rr.3 to 6) and the Guntur zone's orders of
 * 3 Dec 2024 for 2025 (factories under s.3(1) of the Act; shops under
 * s.31(1) of the Shops Act, 1988). Rule 3 still speaks of five festival
 * holidays with 1 May optional; its footnote says to read it with the Act
 * as amended in 1980, which fixes 1 May and four festivals.
 *
 * The lists (2 Dec 2026) are read from the G.O.s' text on goir.ap.gov.in:
 * 2027, G.O.Rt.No.2231 of 30 Nov 2026 (23 general holidays, Independence
 * Day on a Sunday among them, and 32 optional; the G.O. numbers them to 31
 * as it uses 29 twice) with G.O.Rt.No.2232 for banks; 2026, G.O.Rt.No.2276
 * of 4 Dec 2025 (24 general, 21 optional) with G.O.Rt.No.2277 for banks.
 * Bank rows are the weekday days that are not office holidays (1 April;
 * May Day in 2026). The 2026 list applies the later G.O.s (19 Dec 2026):
 * four Muslim festivals moved by a day (Nos. 612, 1006, 1176, 1674; No. 1176
 * also moves the 9th Moharram optional holiday to 25 June) and Maharnavami
 * added (No. 2015); restrictedNote names them. Left out: the other 2026
 * changes to optional holidays (G.O.s 421, 553) and the bank-only Kanuma
 * order (G.O. 32). 2026 dates
 * agree with Sakshi Post and Oneindia; 2027 dates with APTeachers and SkyC
 * Media. Left out: 2026 and 2027 zone orders for factories and shops (none
 * found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "andhra-pradesh",
  name: "Andhra Pradesh",
  lists: {
    2027: {
      sourceId: "ap-hol-2027",
      notified: "General Administration (Political.B) Department G.O.Rt.No.2231, 30 November 2026, and G.O.Rt.No.2232 of the same day for banks",
      restrictedNote: "Employees may take up to five of the 32 optional holidays. Independence Day and Miladi-un-Nabi share Sunday, 15 August. If the moon moves Ramzan, Bakrid, Moharrum or Milad-un-Nabi, the government issues separate orders.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-06", name: "Shab-e-Meraj", kind: "restricted" },
        { date: "2027-01-14", name: "Bhogi", kind: "public" },
        { date: "2027-01-15", name: "Makara Sankranti", kind: "public" },
        { date: "2027-01-16", name: "Kanuma", kind: "public" },
        { date: "2027-01-24", name: "Shab-e-Barath", kind: "restricted" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Sree Panchami", kind: "restricted" },
        { date: "2027-02-13", name: "Radha Sapthami", kind: "restricted" },
        { date: "2027-02-17", name: "Bheeshma Ekadasi", kind: "restricted" },
        { date: "2027-03-01", name: "Shahadat Hazrath Ali", kind: "restricted" },
        { date: "2027-03-05", name: "Jamatul Veda", kind: "restricted" },
        { date: "2027-03-06", name: "Mahasivaratri", kind: "public" },
        { date: "2027-03-07", name: "Shab-e-Qadr", kind: "restricted" },
        { date: "2027-03-10", name: "Eid-ul-Fitr (Ramzan)", kind: "public" },
        { date: "2027-03-22", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-01", name: "Annual closing day", kind: "bank" },
        { date: "2027-04-05", name: "Babu Jagjivan Ram's Birthday", kind: "public" },
        { date: "2027-04-07", name: "Ugadi", kind: "public" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2027-04-15", name: "Srirama Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahaveer Jayanthi", kind: "restricted" },
        { date: "2027-05-09", name: "Basava Jayanthi", kind: "restricted" },
        { date: "2027-05-11", name: "Sri Sankara Jayanthi", kind: "restricted" },
        { date: "2027-05-17", name: "Eid-ul-Adha (Bakrid)", kind: "public" },
        { date: "2027-05-18", name: "Narasimha Jayanthi", kind: "restricted" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-05-25", name: "Eid-e-Gadeer", kind: "restricted" },
        { date: "2027-05-30", name: "Sri Hanuman Jayanthi", kind: "restricted" },
        { date: "2027-06-15", name: "9th Moharram", kind: "restricted" },
        { date: "2027-06-16", name: "10th Moharrum (Shahadat Imam Hussain)", kind: "public" },
        { date: "2027-07-05", name: "Ratha Yathra", kind: "restricted" },
        { date: "2027-07-14", name: "Tholi Ekadasi", kind: "restricted" },
        { date: "2027-07-25", name: "Arbayeen (Chahallum)", kind: "restricted" },
        { date: "2027-08-13", name: "Vara Lakshmi Vratham", kind: "public" },
        { date: "2027-08-15", name: "Independence Day / Miladi-un-Nabi", kind: "public" },
        { date: "2027-08-17", name: "Rakhi Pournami / Raksha Bandhan", kind: "restricted" },
        { date: "2027-08-24", name: "Sri Krishnaashtami", kind: "public" },
        { date: "2027-09-04", name: "Vinayaka Chavithi", kind: "public" },
        { date: "2027-09-13", name: "Yaz Dahum Shareef", kind: "restricted" },
        { date: "2027-09-29", name: "Mahalaya Amavasya", kind: "restricted" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanthi", kind: "public" },
        { date: "2027-10-07", name: "Durgashtami", kind: "public" },
        { date: "2027-10-08", name: "Maharnavami", kind: "restricted" },
        { date: "2027-10-09", name: "Vijaya Dasami", kind: "public" },
        { date: "2027-10-15", name: "Hazrath Syed Mohammed Juvanpuri Mahdi-e-Ma'ood", kind: "restricted" },
        { date: "2027-10-29", name: "Deepavali", kind: "public" },
        { date: "2027-11-02", name: "Nagula Chavithi", kind: "restricted" },
        { date: "2027-11-13", name: "Karthika Pournami / Guru Nanak Jayanthi", kind: "restricted" },
        { date: "2027-12-04", name: "Subramanya Shasti", kind: "restricted" },
        { date: "2027-12-09", name: "Vaikunta Ekadasi", kind: "restricted" },
        { date: "2027-12-12", name: "Birthday of Hazrat Ali", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
        { date: "2027-12-26", name: "Boxing Day", kind: "restricted" },
      ],
      secondary: [
        { publisher: "APTeachers", url: "https://www.apteachers.in/2026/11/ap-holidays-list-2027-public-holidays.html", date: "2026-11-30", agrees: "all 23 general and 32 optional holidays and the G.O. number" },
        { publisher: "SkyC Media", url: "https://skycmedia.com/en/andhra-pradesh/calendar-2027-holidays-released-ap-25911", date: "2026-11-30", agrees: "all 23 general holidays and the G.O. numbers" },
      ],
    },
    2026: {
      sourceId: "ap-hol-2026",
      notified: "General Administration (Political.B) Department G.O.Rt.No.2276, 4 December 2025, and G.O.Rt.No.2277 of the same day for banks",
      restrictedNote: "Employees could take up to five of the 21 optional holidays. The dates shown are as later G.O.s changed them: Ramzan to 21 March (No. 612), Bakrid to 28 May (No. 1006), Moharrum to 26 June and the 9th Moharram optional holiday to 25 June (No. 1176), Milad-un-Nabi to 26 August (No. 1674), and Maharnavami, 19 October, added as a general holiday (No. 2015), with the second Saturday, 14 November, a working day in its place.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2026-01-03", name: "Birthday of Hazrath Ali", kind: "restricted" },
        { date: "2026-01-14", name: "Bhogi", kind: "public" },
        { date: "2026-01-15", name: "Makara Sankranti", kind: "public" },
        { date: "2026-01-16", name: "Kanuma", kind: "public" },
        { date: "2026-01-16", name: "Shab-e-Meraj", kind: "restricted" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-03", name: "Shab-e-Barath", kind: "restricted" },
        { date: "2026-02-15", name: "Maha Sivaratri", kind: "public" },
        { date: "2026-03-03", name: "Holi", kind: "public" },
        { date: "2026-03-11", name: "Shahadat of Hazrath Ali", kind: "restricted" },
        { date: "2026-03-13", name: "Jamatul Veda", kind: "restricted" },
        { date: "2026-03-15", name: "Shab-e-Qadar", kind: "restricted" },
        { date: "2026-03-19", name: "Ugadi", kind: "public" },
        { date: "2026-03-21", name: "Eid-ul-Fitr (Ramzan) (moved from 20 March)", kind: "public" },
        { date: "2026-03-27", name: "Srirama Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahaveer Jayanthi", kind: "restricted" },
        { date: "2026-04-01", name: "Annual closing day", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-05", name: "Babu Jagjivan Ram's Birthday", kind: "public" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2026-04-20", name: "Basava Jayanthi", kind: "restricted" },
        { date: "2026-05-01", name: "May Day", kind: "bank" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "restricted" },
        { date: "2026-05-28", name: "Eid-ul-Adha (Bakrid) (moved from 27 May)", kind: "public" },
        { date: "2026-06-03", name: "Eid-e-Gadeer", kind: "restricted" },
                { date: "2026-06-25", name: "9th Moharram (moved from 16 June)", kind: "restricted" },
        { date: "2026-06-26", name: "Moharrum (Shahadat Imam Hussain) (moved from 25 June)", kind: "public" },
        { date: "2026-07-16", name: "Ratha Yatra", kind: "restricted" },
        { date: "2026-08-04", name: "Arbayeen (Chahallum)", kind: "restricted" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-15", name: "Parsi New Year's Day", kind: "restricted" },
        { date: "2026-08-21", name: "Vara Lakshmi Vratham", kind: "public" },
        { date: "2026-08-26", name: "Milad-un-Nabi (moved from 25 August)", kind: "public" },
        { date: "2026-09-04", name: "Sri Krishnaashtami", kind: "public" },
        { date: "2026-09-14", name: "Vinayaka Chavithi", kind: "public" },
        { date: "2026-09-22", name: "Yaz Dahum Shareef", kind: "restricted" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanthi", kind: "public" },
        { date: "2026-10-10", name: "Mahalaya Amavasya", kind: "restricted" },
        { date: "2026-10-18", name: "Durgashtami", kind: "public" },
        { date: "2026-10-19", name: "Maharnavami (added by G.O.Rt.No.2015)", kind: "public" },
        { date: "2026-10-20", name: "Vijaya Dasami", kind: "public" },
        { date: "2026-10-27", name: "Birthday of Hazrath Syed Mohammed Juvanpuri Mahdi", kind: "restricted" },
        { date: "2026-11-08", name: "Deepavali", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak Jayanthi", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
        { date: "2026-12-26", name: "Boxing Day", kind: "restricted" },
      ],
      secondary: [
        { publisher: "Sakshi Post", url: "https://www.sakshipost.com/news/andhrapradesh/andhra-pradesh-holiday-list-2026-general-optional-holidays-475533", date: "2025-12-13", agrees: "all 24 general and 21 optional holidays as G.O. 2276 first notified them, before the later G.O.s" },
        { publisher: "Oneindia", url: "https://www.oneindia.com/india/andhra-holidays-list-for-2026-full-list-of-state-govt-holidays-for-the-year-7944802.html", date: "2025-12-17", agrees: "all 24 general and 21 optional holidays as G.O. 2276 first notified them, before the later G.O.s" },
      ],
    },
  },
  factory: {
    act: "Andhra Pradesh Factories and Establishments (National, Festival and Other Holidays) Act, 1974",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Andhra Pradesh Holiday List 2027: Factory Rules",
  description:
    "Andhra Pradesh's 2027 list: 23 general and 32 optional holidays. Factories give 8 paid holidays a year, shops 9, and twice the wages to a worker who works one.",
  heading: "Holidays in Andhra Pradesh, 2027.",
  lede: "The state's 2027 list has 23 general holidays and 32 optional ones. Factories give 8 paid holidays a year, the 4 national days and 4 festivals the Joint Commissioner of Labour notifies for each zone in December, and shops give 9.",
  glance: [
    { label: "General holidays in 2027", note: "state offices", value: "23", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "8" },
    { label: "Shop holidays", note: "a year, Shops Act", value: "9" },
    { label: "Working one", note: "or wages and a day off within 3 days", value: "Twice the wages" },
  ],
  updatedFrom: "Andhra Pradesh's 2027 and 2026 holiday G.O.s, its Holidays Act and the Labour Department's orders",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and four festivals." },
        { label: "Who picks the festivals", text: "The Joint Commissioner of Labour for each zone meets employers' associations and unions and notifies the festivals for the next year; the rules set 10 December as the date. Guntur zone's order for 2025 came on 3 December 2024." },
        { label: "Swapping a festival", text: "An employer may give another day in place of a festival holiday, with the workers' consent and after informing the prescribed authority." },
        { label: "Statement", text: "Send the Inspector a Form I statement of the year's holidays by registered post before the year starts, and display a copy where workers can read it. Keep a Form III register in English and the local language, and keep each year's records for two more years." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Shops Act", text: "Section 31(1) of the Andhra Pradesh Shops and Establishments Act, 1988 gives 9 paid national and festival holidays. Each zone's order lists them; for 2025, Guntur zone gave five national days, AP Formation Day on 1 November among them, and four festivals." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "A worker with 30 days' service or more is paid for every holiday. Workers paid by the day or by the piece get their earnings over 12 worked days in the 30 days before the holiday, divided by 12." },
        { label: "Working a holiday", text: "The employer gives the worker notice in Form II at least 24 hours ahead. The worker chooses twice the wages, or the day's wages and a substitute paid holiday on one of the three days before or after." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Andhra Pradesh's 1974 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Andhra Pradesh?",
      answer: "Eight a year, all paid: 26 January, 1 May, 15 August, 2 October and four festivals notified for the zone by the Joint Commissioner of Labour. Shops and establishments give nine under the Shops Act.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "With 24 hours' notice the employer can ask them to work. The worker then chooses twice the day's wages, or the day's wages and a substitute paid holiday within three days either side.",
    },
    {
      question: "Is Andhra Pradesh's 2027 holiday list out?",
      answer: "Yes. G.O.Rt.No.2231 of 30 November 2026 lists 23 general holidays and 32 optional ones, of which an employee may take five; G.O.Rt.No.2232 lists the bank holidays. Each zone's factory and shop holidays for 2027 are due in December.",
    },
  ],
  sourceIds: ["ap-hol-act-1974", "ap-hol-rules-1974", "ap-hol-factories-2025", "ap-hol-shops-2025", "ap-hol-2027", "ap-hol-bank-2027", "ap-hol-2026", "ap-hol-bank-2026", "ap-hol-2026-ramzan", "ap-hol-2026-bakrid", "ap-hol-2026-moharrum", "ap-hol-2026-milad", "ap-hol-2026-maharnavami", "osh-code-2020"],
  sources: [
    {
      id: "ap-hol-act-1974",
      title: "Andhra Pradesh Factories and Establishments (National, Festival and Other Holidays) Act, 1974: the Labour Department's text (holidays, wages, work on a holiday)",
      number: "Act No. 32 of 1974",
      date: "1974-08-28",
      authority: "Labour Department, Government of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755842434800_TheAndhraPradeshFactoriesAndEstablishmnets(National,FestivalAndOtherHolidays)Act.pdf",
    },
    {
      id: "ap-hol-rules-1974",
      title: "Andhra Pradesh Factories and Establishments (National, Festival and Other Holidays) Rules, 1974 (rule 3: festivals notified by 10 December; rules 4 to 6: statement, notice, register)",
      number: "G.O.Ms.No. 966, Employment and Social Welfare (Labour-II)",
      date: "1974-12-16",
      authority: "Labour Department, Government of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755842389577_THEANDHRAPRADESHFACTORIESANDESTABLISHMENTS(NATIONAL,FESTIVALANDOTHERHOLIDAYS)RULES1974.pdf",
    },
    {
      id: "ap-hol-factories-2025",
      title: "National and festival holidays for 2025 for factories in Guntur zone, under section 3(1) of the Act of 1974",
      number: "Rc. No. B/1877/2024",
      date: "2024-12-03",
      authority: "Joint Commissioner of Labour, Guntur Zone, Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1756998117186_FACTORIESHOLIDAYSLIST2025zone3.pdf",
    },
    {
      id: "ap-hol-shops-2025",
      title: "National and festival holidays for 2025 for shops and establishments in Guntur zone, under section 31(1) of the Andhra Pradesh Shops and Establishments Act, 1988",
      number: "Rc. No. B/1877/2024",
      date: "2024-12-03",
      authority: "Joint Commissioner of Labour, Guntur Zone, Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1756998134928_SHOPSHOLIDAYSLIST2025zone3.pdf",
    },
    {
      id: "ap-hol-2027",
      title: "General Holidays and Optional Holidays for the year 2027 (Annexures I and II)",
      number: "G.O.Rt.No.2231",
      date: "2026-11-30",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=590743&fileType=E",
    },
    {
      id: "ap-hol-bank-2027",
      title: "Holidays under the Negotiable Instruments Act, 1881 for the year 2027",
      number: "G.O.Rt.No.2232",
      date: "2026-11-30",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=590746&fileType=E",
    },
    {
      id: "ap-hol-2026",
      title: "General Holidays and Optional Holidays for the year 2026 (Annexures I and II)",
      number: "G.O.Rt.No.2276",
      date: "2025-12-04",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=564939&fileType=E",
    },
    {
      id: "ap-hol-bank-2026",
      title: "Holidays under the Negotiable Instruments Act, 1881 for the year 2026",
      number: "G.O.Rt.No.2277",
      date: "2025-12-04",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=564941&fileType=E",
    },
    {
      id: "ap-hol-2026-ramzan",
      title: "General holiday for Eid-ul-Fitr (Ramzan) on 21 March 2026 in place of 20 March",
      number: "G.O.Rt.No.612",
      date: "2026-03-19",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=571809&fileType=E",
    },
    {
      id: "ap-hol-2026-bakrid",
      title: "General holiday for Eid-ul-Adha (Bakrid) on 28 May 2026 in place of 27 May",
      number: "G.O.Rt.No.1006",
      date: "2026-05-21",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=576332&fileType=E",
    },
    {
      id: "ap-hol-2026-moharrum",
      title: "Optional holiday for 9th Moharram on 25 June 2026 in place of 16 June, and general holiday for 10th Moharram on 26 June in place of 25 June",
      number: "G.O.Rt.No.1176",
      date: "2026-06-15",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=578241&fileType=E",
    },
    {
      id: "ap-hol-2026-milad",
      title: "General holiday for Milad-un-Nabi on 26 August 2026 in place of 25 August",
      number: "G.O.Rt.No.1674",
      date: "2026-08-20",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=583768&fileType=E",
    },
    {
      id: "ap-hol-2026-maharnavami",
      title: "General holiday for Maharnavami on 19 October 2026, with 14 November (second Saturday) a working day",
      number: "G.O.Rt.No.2015",
      date: "2026-10-16",
      authority: "General Administration (Political.B) Department, Government of Andhra Pradesh",
      url: "https://goir.ap.gov.in/dgo.ashx?gid=588211&fileType=E",
    },
  ],
  hub: { list: "23 holidays, notified 30 Nov 2026", factory: "8 a year: 4 national, 4 festival" },
  checked: "2026-12-19",
};
