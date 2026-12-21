import type { HolidayStateDetail } from "../types";

/**
 * Jammu and Kashmir, read on 2 Dec 2026. Factories: the Jammu and Kashmir
 * Industrial Establishments (National and Festival) Holidays Act, 1974
 * (ss.1 to 5, 10), in PRS Legislative Research's copy. It continues in the
 * Union territory: entry 47 of the Jammu and Kashmir Reorganisation
 * (Adaptation of State Laws) Order, 2020 (S.O. 1229(E), 31 Mar 2020, PIB's
 * copy) adapts only the preamble, s.1 and s.6, and entry 16 of the J&K Jan
 * Vishwas Second (Amendment of Provisions) Act, 2026 (Act VII of 2026,
 * 7 Apr 2026, Official Gazette No. 4 of 23 Apr 2026) replaces the
 * penalties in ss.8, 9 and 12. Section 3(2), the 13 July holiday, is
 * untouched by both. Rules under s.4 (form and time of the display) were
 * not found. Shops: the J&K Shops and Establishments (Licensing, Regulation
 * of Employment and Conditions of Service) Act, 2025 (Act VI of 2025,
 * ss.1, 5, 15(3), 16(6), 35; PRS copy of the Gazette), in force by S.O. 219
 * of 6 Aug 2026 (Labour and Employment Department, Law Department's copy).
 *
 * 2026: Government Order No. 1894-JK(GAD) of 2025, 12 Dec 2025 (Annexures A
 * and B), read in GAD's own copy (its order search; the obps.jk.gov.in scan
 * once cited now serves the 2025 Negotiable Instruments Act order, No.
 * 2194-JK(GAD) of 2024, so it was dropped on 19 Dec 2026), with
 * Orders No. 323-JK(GAD) of 2026 (12 Mar 2026: Jumat-ul-Vida to 13 March),
 * 1528-JK(GAD) of 2026 (16 Sep 2026: Mela Pat to 17 and 18 September) and
 * 1614-JK(GAD) of 2026 (7 Oct 2026: Urs Sheikh Noor-ud-Din Sahib to
 * 9 October), read in GAD's order search (jkgad.nic.in), whose results
 * open each file. Left out:
 * Order No. 1895-JK(GAD) of 2025 (holidays under the Negotiable Instruments
 * Act), not read.
 *
 * 2027 (22 Dec 2026): Government Order No. 2215-JK(GAD) of 2026, 21 Dec 2026
 * (No. GAD-ADMOIII/134/2026-09-GAD; Annexure A: 28 holidays throughout the
 * Union territory, Eid-ul-Azha on two days; Annexure B: 4 Kashmir and 3
 * Jammu provincial, 8 local and 4 restricted holidays), opened from GAD's
 * home page ("What's New"), whose link is a session postback, so our copy
 * is hosted on the CDN. Read from its OCR text layer, Annexure B against
 * the page image; every date checked against its printed weekday. Matches
 * Greater Kashmir (every row) and Kashmir Life (Annexure A, the provincial
 * and the restricted holidays) date for date. Left out: Order No.
 * 2216-JK(GAD) of 2026 (Negotiable Instruments Act, 25 days).
 */
export const holidayState: HolidayStateDetail = {
  slug: "jammu-and-kashmir",
  name: "Jammu and Kashmir",
  lists: {
    2027: {
      sourceId: "jk-hol-2027",
      notified: "General Administration Department Government Order No. 2215-JK(GAD) of 2026, 21 December 2026",
      restrictedNote:
        "Holidays marked with a province, district or tehsil apply there only, and Annexure B adds four restricted holidays. Dates of Islamic holidays depend on the moon. 13 July and 5 December are again not on the list.",
      holidays: [
        { date: "2027-01-06", name: "Shab-i-Miraj", kind: "public" },
        { date: "2027-01-08", name: "Friday following Shab-i-Miraj (Kashmir Province)", kind: "public" },
        { date: "2027-01-13", name: "Lohri (Jammu Province)", kind: "public" },
        { date: "2027-01-15", name: "Guru Gobind Singh Ji's Birthday", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-20", name: "Shri Guru Ravi Das Ji's Birthday (Jammu Province)", kind: "public" },
        { date: "2027-03-05", name: "Jumat-ul-Vida", kind: "public" },
        { date: "2027-03-06", name: "Mahashivratri", kind: "public" },
        { date: "2027-03-06", name: "Shab-i-Qadr", kind: "public" },
        { date: "2027-03-10", name: "Eid-ul-Fitr", kind: "public" },
        { date: "2027-03-21", name: "Nauroz", kind: "public" },
        { date: "2027-03-23", name: "Holi (Jammu Province)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday (Jammu District only)", kind: "public" },
        { date: "2027-04-07", name: "1st Navratra", kind: "public" },
        { date: "2027-04-14", name: "Baisakhi", kind: "public" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2027-04-15", name: "Ramnavami", kind: "public" },
        { date: "2027-04-15", name: "Mela Bahu Fort (Jammu District only)", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti (Jammu District only)", kind: "public" },
        { date: "2027-05-08", name: "Parshuram Jayanti (Jammu Province only)", kind: "restricted" },
        { date: "2027-05-13", name: "Urs Shah-i-Hamdan Sahib (Kashmir Province)", kind: "public" },
        { date: "2027-05-17", name: "Eid-ul-Azha", kind: "public" },
        { date: "2027-05-18", name: "Eid-ul-Azha (second day)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-11", name: "Mela Khir Bhawani (Kashmir Province)", kind: "public" },
        { date: "2027-06-16", name: "Ashoora", kind: "public" },
        { date: "2027-06-16", name: "Martyrdom Day of Guru Arjun Dev Ji", kind: "restricted" },
        { date: "2027-06-18", name: "Kabir Jayanti (Jammu Province only)", kind: "restricted" },
        { date: "2027-06-21", name: "Urs Shah Farid-ud-Din Sahib (Kishtwar District only)", kind: "public" },
        { date: "2027-07-05", name: "Guru Hargobind Ji's Birthday", kind: "public" },
        { date: "2027-07-11", name: "Sarthal Devi Ji Yatra (Kishtwar District only)", kind: "public" },
        { date: "2027-07-12", name: "Sarthal Devi Ji Yatra (Kishtwar District only)", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Eid-i-Milad-ul-Nabi", kind: "public" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2027-08-20", name: "Friday following Eid-i-Milad-ul-Nabi", kind: "public" },
        { date: "2027-08-25", name: "Janamashtami", kind: "public" },
        { date: "2027-08-30", name: "Kailash Yatra (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2027-08-31", name: "Kailash Yatra (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2027-09-05", name: "Mela Pat (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2027-09-06", name: "Mela Pat (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2027-09-23", name: "Birthday of Maharaja Hari Singh Ji", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2027-10-08", name: "Mahanavami", kind: "public" },
        { date: "2027-10-09", name: "Dussehra", kind: "public" },
        { date: "2027-10-26", name: "Accession Day", kind: "public" },
        { date: "2027-10-26", name: "Urs Sheikh Noor-ud-Din Sahib (Kashmir Province)", kind: "public" },
        { date: "2027-10-29", name: "Diwali", kind: "public" },
        { date: "2027-11-10", name: "Urs Shah Asrar-ud-Din Sahib (Kishtwar, Doda and Ramban districts only)", kind: "public" },
        { date: "2027-11-14", name: "Guru Nanak Dev Ji's Birthday", kind: "public" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "Greater Kashmir", url: "https://www.greaterkashmir.com/governance/lg-sinha-approves-2027-holiday-calendar-for-jk-12934507", date: "2026-12-21", agrees: "all 28 Union territory holidays and every provincial, local and restricted holiday, date for date" },
        { publisher: "Kashmir Life", url: "https://kashmirlife.net/jammu-kashmir-govt-notifies-2027-holiday-calendar-466350/", date: "2026-12-21", agrees: "all 28 Union territory holidays, the seven provincial holidays and the four restricted holidays" },
      ],
    },
    2026: {
      sourceId: "jk-hol-2026",
      notified: "General Administration Department Government Order No. 1894-JK(GAD) of 2025, 12 December 2025, as modified by Orders No. 323-JK(GAD) (12 March 2026), 1528-JK(GAD) (16 September 2026) and 1614-JK(GAD) of 2026 (7 October 2026)",
      restrictedNote:
        "Holidays marked with a province, district or tehsil apply there only, and Annexure B adds four restricted holidays. Dates of Islamic holidays depend on the moon.",
      holidays: [
        { date: "2026-01-05", name: "Guru Gobind Singh Ji's Birthday", kind: "public" },
        { date: "2026-01-13", name: "Lohri (Jammu Province)", kind: "public" },
        { date: "2026-01-17", name: "Shab-i-Miraj", kind: "public" },
        { date: "2026-01-23", name: "Friday following Shab-i-Miraj (Kashmir Province)", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-01", name: "Shri Guru Ravi Das's Birthday (Jammu Province)", kind: "public" },
        { date: "2026-02-15", name: "Mahashivratri", kind: "public" },
        { date: "2026-03-04", name: "Holi (Jammu Province)", kind: "public" },
        { date: "2026-03-13", name: "Jumat-ul-Vida", kind: "public" },
        { date: "2026-03-17", name: "Shab-i-Qadr", kind: "public" },
        { date: "2026-03-19", name: "1st Navratra", kind: "public" },
        { date: "2026-03-21", name: "Nauroz", kind: "public" },
        { date: "2026-03-21", name: "Eid-ul-Fitr", kind: "public" },
        { date: "2026-03-26", name: "Ramanavami", kind: "public" },
        { date: "2026-03-26", name: "Mela Bahu Fort (Jammu District only)", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti (Jammu District only)", kind: "public" },
        { date: "2026-04-03", name: "Good Friday (Jammu District only)", kind: "public" },
        { date: "2026-04-14", name: "Baisakhi", kind: "public" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2026-04-19", name: "Parshuram Jayanti (Jammu Province only)", kind: "restricted" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "public" },
        { date: "2026-05-23", name: "Urs Shah-i-Hamdan Sahib (Kashmir Province)", kind: "public" },
        { date: "2026-05-27", name: "Eid-ul-Azha", kind: "public" },
        { date: "2026-05-28", name: "Eid-ul-Azha (second day)", kind: "public" },
        { date: "2026-06-16", name: "Martyrdom Day of Guru Arjun Dev Ji", kind: "restricted" },
        { date: "2026-06-21", name: "Urs Shah Farid-ud-Din Sahib (Kishtwar District only)", kind: "public" },
        { date: "2026-06-22", name: "Mela Khir Bhawani (Kashmir Province)", kind: "public" },
        { date: "2026-06-26", name: "Ashoora", kind: "public" },
        { date: "2026-06-29", name: "Kabir Jayanti (Jammu Province only)", kind: "restricted" },
        { date: "2026-07-05", name: "Guru Hargobind Ji's Birthday", kind: "public" },
        { date: "2026-07-21", name: "Sarthal Devi Ji Yatra (Kishtwar District only)", kind: "public" },
        { date: "2026-07-22", name: "Sarthal Devi Ji Yatra (Kishtwar District only)", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Eid-i-Milad-ul-Nabi", kind: "public" },
        { date: "2026-08-28", name: "Friday following Eid-i-Milad-ul-Nabi", kind: "public" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2026-09-04", name: "Janamashtami", kind: "public" },
        { date: "2026-09-09", name: "Kailash Yatra (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2026-09-10", name: "Kailash Yatra (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2026-09-17", name: "Mela Pat (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2026-09-18", name: "Mela Pat (Bhaderwah and Bhalla tehsils only)", kind: "public" },
        { date: "2026-09-23", name: "Birthday of Maharaja Hari Singh Ji", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2026-10-09", name: "Urs Sheikh Noor-ud-Din Sahib (Kashmir Province)", kind: "public" },
        { date: "2026-10-20", name: "Mahanavami", kind: "public" },
        { date: "2026-10-20", name: "Dussehra", kind: "public" },
        { date: "2026-10-26", name: "Accession Day", kind: "public" },
        { date: "2026-11-08", name: "Diwali", kind: "public" },
        { date: "2026-11-10", name: "Urs Shah Asrar-ud-Din Sahib (Kishtwar, Doda and Ramban districts only)", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak Dev Ji's Birthday", kind: "public" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/jammu-and-kashmir", agrees: "all 28 Union territory holidays, the provincial, local and restricted holidays, and the three later changes" },
        { publisher: "Kashmir Despatch", url: "https://kashmirdespatch.com/jumat-ul-vida-holiday-preponed-in-jk-to-march-13/", date: "2026-03-12", agrees: "Order No. 323-JK(GAD) of 2026 and the move of Jumat-ul-Vida from 20 to 13 March" },
      ],
    },
  },
  factory: {
    act: "Jammu and Kashmir Industrial Establishments (National and Festival) Holidays Act, 1974",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "13 July", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Jammu and Kashmir Holidays 2027: Factory, Shop Rules",
  description:
    "Jammu and Kashmir factories give 8 paid holidays a year: 26 Jan, 13 Jul, 15 Aug, 2 Oct and 4 festivals the Inspector fixes. Shops give 8. The 2026 list in full.",
  heading: "Holidays in Jammu and Kashmir, 2027.",
  lede: "Factories give eight paid holidays a year: 26 January, 13 July, 15 August, 2 October and four festivals the Inspector fixes with the employer and the workers. Shops give eight. The Union territory's 2027 list for its offices, notified on 21 December 2026, has 28 holidays, with more in each province and district.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Fixed days", note: "and 4 festivals", value: "26 Jan, 13 Jul, 15 Aug, 2 Oct" },
    { label: "Shop holidays", note: "3 national, 5 agreed", value: "8" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "the 2027 and 2026 holiday orders, Jammu and Kashmir's Holidays Act of 1974 and its Shops Act of 2025",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 15 August and 2 October, four festival holidays, and 13 July, which section 3(2) of the 1974 Act adds to the others. 13 July is not on the government's 2026 or 2027 list for its offices." },
        { label: "Who picks the festivals", text: "The Inspector, in consultation with the employer and the employees, specifies the four festivals for each establishment." },
        { label: "Display", text: "Display a statement of the year's holidays at a conspicuous place in the establishment." },
        { label: "Who it covers", text: "Every employee of a factory, and of any other establishment the government declares, apprentices included. It leaves out employees in management, employees whose work involves travelling, establishments of the Central Government, the Reserve Bank, railways and cantonments, and mines and oil fields." },
        { label: "Still in force", text: "The Act carried over into the Union territory in 2020 with its holiday sections unchanged. In April 2026 the J&K Jan Vishwas Second Act replaced its penalties with fines." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Eight holidays", text: "The J&K Shops and Establishments Act, 2025, in force since August 2026, gives every worker eight paid festival holidays a year: Independence Day, Republic Day, Gandhi Jayanti and five festivals the employer and the workers agree before the year begins." },
        { label: "Which shops", text: "Every shop and establishment in the Union territory. Registration is optional below 20 employees, but the holidays apply to all. The 1966 Act is repealed." },
        { label: "Working one", text: "The Act sets no rate for working one of these holidays. Work on the weekly day of rest is paid at twice the ordinary rate." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every holiday under the 1974 Act is paid. Workers paid by the day or by the piece get the daily average of their wages for the days worked in the month before." },
        { label: "Service needed", text: "Workers paid by the day or by the piece are paid for a holiday only if on the rolls for the whole month before, and not while on paid leave." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a paid substitute holiday within six months." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Jammu and Kashmir's 1974 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Jammu and Kashmir?",
      answer: "Eight paid holidays a year: 26 January, 13 July, 15 August, 2 October and four festival holidays the Inspector fixes with the employer and the workers. Shops give eight under the 2025 Shops Act.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "In a factory the worker chooses twice the wages, or the day's wages and a paid substitute holiday within six months.",
    },
    {
      question: "Is Jammu and Kashmir's 2027 holiday list out?",
      answer: "Yes. The General Administration Department issued it on 21 December 2026 (Government Order No. 2215-JK(GAD)): 28 holidays across the Union territory, provincial and local holidays, and four restricted holidays. Factory holidays do not wait for it: they are fixed by the 1974 Act and the Inspector.",
    },
  ],
  sourceIds: [
    "jk-hol-2027",
    "jk-hol-2026",
    "jk-hol-act-1974",
    "jk-hol-adaptation-2020",
    "jk-hol-jan-vishwas-2026",
    "jk-hol-shops-act-2025",
    "jk-hol-shops-commencement-2026",
    "osh-code-2020",
  ],
  sources: [
    {
      id: "jk-hol-2027",
      title: "List of holidays for the calendar year 2027 (Annexure A: 28 holidays throughout the Union territory; Annexure B: provincial, local and restricted holidays), linked from the General Administration Department's home page under What's New",
      number: "Government Order No. 2215-JK(GAD) of 2026",
      date: "2026-12-21",
      authority: "General Administration Department, Government of Jammu and Kashmir",
      url: "https://jkgad.nic.in/",
      copy: "https://cdn.vayasyaseva.com/sources/holidays/jammu-and-kashmir/jk-hol-2027-d575a2a9.pdf",
    },
    {
      id: "jk-hol-2026",
      title: "List of holidays for the calendar year 2026 (Annexure A: 28 holidays throughout the Union territory; Annexure B: provincial, local and restricted holidays), on the General Administration Department's order search (search by order subject 'List of holidays for the calendar year-2026', order date 12/12/2025, then open the order)",
      number: "Government Order No. 1894-JK(GAD) of 2025",
      date: "2025-12-12",
      authority: "General Administration Department, Government of Jammu and Kashmir",
      url: "https://jkgad.nic.in/En/SearchOrder.aspx",
    },
    {
      id: "jk-hol-act-1974",
      title: "Jammu and Kashmir Industrial Establishments (National and Festival) Holidays Act, 1974 (section 3: 26 January, 15 August, 2 October, four festivals and 13 July; section 4: display; section 5: wages, and twice the wages or a substitute holiday for working one)",
      number: "Act No. XIII of 1974",
      date: "1974-04-25",
      authority: "Government of Jammu and Kashmir (PRS Legislative Research's copy)",
      url: "https://prsindia.org/files/bills_acts/acts_states/jammu-and-kashmir/1974/1974J&K13.pdf",
    },
    {
      id: "jk-hol-adaptation-2020",
      title: "Jammu and Kashmir Reorganisation (Adaptation of State Laws) Order, 2020 (entry 47: the 1974 Holidays Act continued in the Union territory, its preamble and sections 1 and 6 adapted)",
      number: "S.O. 1229(E)",
      date: "2020-03-31",
      authority: "Ministry of Home Affairs, Government of India (PIB's copy of the Gazette of India)",
      url: "https://static.pib.gov.in/WriteReadData/userfiles/01.04.2020%20J&K%20Reorg%20(Adaptation%20of%20State%20Laws)%20Order,%202020.pdf",
    },
    {
      id: "jk-hol-jan-vishwas-2026",
      title: "Jammu and Kashmir Jan Vishwas Second (Amendment of Provisions) Act, 2026 (Schedule, entry 16: fines in sections 8, 9 and 12 of the 1974 Holidays Act), in the Official Gazette No. 4 of 23 April 2026",
      number: "Act No. VII of 2026",
      date: "2026-04-07",
      authority: "Department of Law, Justice and Parliamentary Affairs, Government of Jammu and Kashmir",
      url: "https://rgp.jk.gov.in/pdf/GAZETTE%202014/2026/G.%20No.%20%204%20%20%202026%20%20%20PDF.pdf",
    },
    {
      id: "jk-hol-shops-act-2025",
      title: "Jammu and Kashmir Shops and Establishments (Licensing, Regulation of Employment and Conditions of Service) Act, 2025 (section 16(6): eight paid festival holidays; section 15(3): twice the wages for work on a day of rest; section 35: the 1966 Act repealed)",
      number: "Act No. VI of 2025",
      date: "2025-11-01",
      authority: "Government of Jammu and Kashmir (PRS Legislative Research's copy of the Official Gazette)",
      url: "https://prsindia.org/files/bills_acts/acts_states/jammu-and-kashmir/2025/Act6of2025JK.pdf",
    },
    {
      id: "jk-hol-shops-commencement-2026",
      title: "Commencement of the Jammu and Kashmir Shops and Establishments Act, 2025: in force from the notification's publication in the Official Gazette",
      number: "S.O. 219",
      date: "2026-08-06",
      authority: "Labour and Employment Department, Government of Jammu and Kashmir",
      url: "https://law.jk.gov.in/download.php?id=6468",
    },
  ],
  hub: { list: "28 holidays, notified 21 Dec 2026", factory: "8 a year: 4 fixed, 4 festival" },
  checked: "2026-12-22",
};
