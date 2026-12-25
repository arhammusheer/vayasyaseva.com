import type { HolidayStateDetail } from "../types";

/**
 * Delhi, read on 1 Dec 2026. Factories: the Punjab Industrial Establishments
 * (National and Festival Holidays and Casual and Sick Leave) Act, 1965 and
 * its Rules of 1966, in force in Delhi from 1 Jan 1974 (Labour Department
 * page: three national and at least four festival holidays), read in the
 * Punjab Labour Department's copies (Act ss.3, 4, 5; Rules rr.3, 4, 7; the
 * sources on the Punjab page). Shops: the Delhi Shops and Establishments
 * Act, 1954, s.16(2), and the exemption of 24 Nov 2025 (Delhi Gazette
 * Extraordinary No. 359) from ss.15 and 16 for all shops and establishments
 * except liquor shops.
 *
 * The 2027 list (22 Dec 2026) is the offices notification of 11 Dec 2026,
 * File No. 53/866/GAD/CN/2026/7021-7064 (to be published in Delhi Gazette
 * Part IV), in the General Administration Department's own copy on
 * gad.delhi.gov.in: a scan with no text layer, read by OCR and every date
 * checked against its printed weekday (18 holidays, 31 restricted). The
 * separate Negotiable Instruments Act list (No. 53/866/GAD/CN/2026/
 * 7065-7108, 15 days and 1 April for banks) is not shown. ETV Bharat and
 * upuklive print that 15-day list, which matches the offices list date for
 * date less Ram Navami, Janmashtami and Maharishi Valmiki's Birthday; no
 * publisher found prints all 18 as text.
 * The courts' days (25 Dec 2026, owner) are the days the High Court and the
 * district courts close that the offices list does not have as a holiday,
 * read by eye from the High Court's calendar for 2027 (a one-page image) and
 * matched with the text of its first edition (27 Oct 2026) and Notifications
 * 102 to 106 of that day: 31 closing days for the High Court, 26 for the
 * district courts, and the vacations. Suggested by email by Advocate Kanisth
 * Manuja, whose page has the same dates. The High Court adds holidays during
 * the year at short notice (14 December 2026, announced the day before).
 * The 2026 list, read on 2 Dec 2026, is the GAD notification of 4 Dec 2025 in
 * the Directorate of Education's copy (18 holidays, 33 restricted; read
 * from the scan's text layer). Later GAD notifications, named
 * in the list's note and not added as rows: 14 Apr 2026 for Dr B.R.
 * Ambedkar's birthday (Delhi Gazette Extraordinary No. 99 of 13 Apr 2026)
 * and 16 Nov 2026 for Chhath Puja
 * (No. 53/876/GAD/CN/2026 of 9 Nov 2026, read in the Directorate's circular
 * list; its download link is a session URL, so it is not cited). The move
 * of Id-ul-Zuha to 28 May (No. 53/849/GAD/CN/2026 of 26 May 2026, the
 * Directorate of Education's copy) is applied to its row (19 Dec 2026).
 * Left out: the notification extending the 1965 Act to Delhi (not found),
 * the notification naming the three national holidays under s.16(2), and
 * who decides festival-holiday disputes in Delhi (the Rules name Punjab's
 * Labour Commissioner).
 */
export const holidayState: HolidayStateDetail = {
  slug: "delhi",
  name: "Delhi",
  lists: {
    2027: {
      sourceId: "dl-hol-2027",
      notified: "General Administration Department notification No. F.53/866/GAD/CN/2026/7021-7064, 11 December 2026",
      holidays: [
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-16", name: "Muharram", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Milad-un-Nabi or Id-e-Milad (Birthday of Prophet Mohammad)", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami (Vaishnav)", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2027-10-09", name: "Dussehra (Vijaya Dashmi)", kind: "public" },
        { date: "2027-10-15", name: "Maharishi Valmiki's Birthday", kind: "public" },
        { date: "2027-10-29", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2027-11-14", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-14", name: "Makar Sankranti / Magha Bihu", kind: "restricted" },
        { date: "2027-01-15", name: "Pongal, Guru Gobind Singh's Birthday", kind: "restricted" },
        { date: "2027-02-11", name: "Sri Panchami, Basant Panchami", kind: "restricted" },
        { date: "2027-02-19", name: "Shivaji Jayanti", kind: "restricted" },
        { date: "2027-02-20", name: "Guru Ravi Das's Birthday", kind: "restricted" },
        { date: "2027-03-02", name: "Birthday of Swami Dayananda Saraswati", kind: "restricted" },
        { date: "2027-03-05", name: "Jamat-ul-Vida", kind: "restricted" },
        { date: "2027-03-06", name: "Maha Shivratri", kind: "restricted" },
        { date: "2027-03-22", name: "Holika Dahan, Dolyatra", kind: "restricted" },
        { date: "2027-03-28", name: "Easter Sunday", kind: "restricted" },
        { date: "2027-04-07", name: "Chaitra Sukladi / Gudi Padava / Ugadi / Cheti Chand / 1st Navratra", kind: "restricted" },
        { date: "2027-04-14", name: "Vaisakhi / Vishu / Meshadi (Tamil New Year's Day)", kind: "restricted" },
        { date: "2027-04-15", name: "Vaisakhadi (Bengal) / Bahag Bihu (Assam)", kind: "restricted" },
        { date: "2027-05-09", name: "Birthday of Guru Rabindranath Tagore", kind: "restricted" },
        { date: "2027-07-05", name: "Rath Yatra", kind: "restricted" },
        { date: "2027-08-15", name: "Parsi New Year's Day / Navroz", kind: "restricted" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2027-09-04", name: "Ganesh Chaturthi / Vinayaka Chaturthi", kind: "restricted" },
        { date: "2027-09-12", name: "Onam or Thiru Onam Day", kind: "restricted" },
        { date: "2027-10-06", name: "Dussehra (Saptami)", kind: "restricted" },
        { date: "2027-10-07", name: "Dussehra (Mahashtami)", kind: "restricted" },
        { date: "2027-10-08", name: "Dussehra (Mahanavmi)", kind: "restricted" },
        { date: "2027-10-18", name: "Karaka Chaturthi (Karva Chauth)", kind: "restricted" },
        { date: "2027-10-28", name: "Naraka Chaturdasi", kind: "restricted" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "restricted" },
        { date: "2027-10-31", name: "Bhai Duj", kind: "restricted" },
        { date: "2027-11-04", name: "Pratihar Shashthi or Surya Shashthi (Chhath Puja)", kind: "restricted" },
        { date: "2027-11-24", name: "Guru Teg Bahadur's Martyrdom Day", kind: "restricted" },
        { date: "2027-12-12", name: "Hazarat Ali's Birthday", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-01-01", name: "New Year's Day", kind: "court" },
        { date: "2027-01-15", name: "Guru Gobind Singh's Birthday", kind: "court" },
        { date: "2027-03-06", name: "Maha Shivratri", kind: "court" },
        { date: "2027-03-24", name: "Local holiday", kind: "court" },
        { date: "2027-03-25", name: "Local holiday", only: "High Court", kind: "court" },
        { date: "2027-04-16", name: "Local holiday", kind: "court" },
        { date: "2027-04-17", name: "Local holiday", kind: "court" },
        { date: "2027-08-16", name: "Local holiday", kind: "court" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "court" },
        { date: "2027-10-05", name: "Local holiday", only: "High Court", kind: "court" },
        { date: "2027-10-06", name: "Local holiday", kind: "court" },
        { date: "2027-10-07", name: "Dussehra (Mahashtami)", kind: "court" },
        { date: "2027-10-08", name: "Dussehra (Mahanavmi)", kind: "court" },
        { date: "2027-10-25", name: "Local holiday", only: "High Court", kind: "court" },
        { date: "2027-10-26", name: "Local holiday", only: "High Court", kind: "court" },
        { date: "2027-10-27", name: "Local holiday", only: "High Court", kind: "court" },
        { date: "2027-10-28", name: "Local holiday", kind: "court" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "court" },
        { date: "2027-05-31", to: "2027-06-29", name: "Summer vacation", only: "High Court", kind: "court" },
        { date: "2027-06-14", to: "2027-06-29", name: "Summer vacation (magistrates' courts to 23 June)", only: "District courts", kind: "court" },
        { date: "2027-12-27", to: "2027-12-31", name: "Winter vacation (not magistrates' courts)", kind: "court" },
      ],
      restrictedNote: "Each employee can take any two of the 31 restricted holidays.",
      courts: { sourceId: "dl-hol-courts-2027", suggestedBy: { name: "Advocate Kanisth Manuja, Manuja Law Partners", href: "https://manujalawpartners.com/delhi-court-holidays/" } },
      secondary: [
        { publisher: "ETV Bharat", url: "https://www.etvbharat.com/hi/state/delhi-holiday-list-2027-government-releases-notification-diwali-on-friday-many-holidays-coinciding-with-weekend-dls26121104798", date: "2026-12-11", agrees: "15 of the 18 holidays, date for date (it leaves out Ram Navami, Janmashtami and Maharishi Valmiki's Birthday)" },
        { publisher: "upuklive", url: "https://upuklive.com/national/delhi-holidays-list-2027-15-chhuttiyan-diwali-long-weekend-191747.html", date: "2026-12-12", agrees: "the same 15 holidays, date for date, as the Negotiable Instruments Act list" },
      ],
    },
    2026: {
      sourceId: "dl-hol-2026",
      notified: "General Administration Department notification No. F.53/812/GAD/CN/2025/4540-4576, 4 December 2025",
      holidays: [
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "public" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid) (moved from 27 May)", kind: "public" },
        { date: "2026-06-26", name: "Muharram", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Milad-un-Nabi or Id-e-Milad (Birthday of Prophet Mohammad)", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami (Vaishnav)", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2026-10-20", name: "Dussehra", kind: "public" },
        { date: "2026-10-26", name: "Maharishi Valmiki's Birthday", kind: "public" },
        { date: "2026-11-08", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
        { date: "2026-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2026-01-03", name: "Hazarat Ali's Birthday", kind: "restricted" },
        { date: "2026-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2026-01-14", name: "Magh Bihu / Pongal", kind: "restricted" },
        { date: "2026-01-23", name: "Sri Panchami, Basant Panchami", kind: "restricted" },
        { date: "2026-02-01", name: "Guru Ravi Das's Birthday", kind: "restricted" },
        { date: "2026-02-12", name: "Birthday of Swami Dayananda Saraswati", kind: "restricted" },
        { date: "2026-02-15", name: "Maha Shivratri", kind: "restricted" },
        { date: "2026-02-19", name: "Shivaji Jayanti", kind: "restricted" },
        { date: "2026-03-03", name: "Holika Dahan", kind: "restricted" },
        { date: "2026-03-03", name: "Dolyatra", kind: "restricted" },
        { date: "2026-03-19", name: "Chaitra Sukladi / Gudi Padava / Ugadi / Cheti Chand", kind: "restricted" },
        { date: "2026-03-20", name: "Jamat-ul-Vida", kind: "restricted" },
        { date: "2026-04-05", name: "Easter Sunday", kind: "restricted" },
        { date: "2026-04-14", name: "Vaisakhi / Visu / Meshadi (Tamil New Year's Day)", kind: "restricted" },
        { date: "2026-04-15", name: "Vaisakhadi (Bengal) / Bahag Bihu (Assam)", kind: "restricted" },
        { date: "2026-05-09", name: "Birthday of Guru Rabindranath Tagore", kind: "restricted" },
        { date: "2026-07-16", name: "Rath Yatra", kind: "restricted" },
        { date: "2026-08-15", name: "Parsi New Year's Day / Nauraj", kind: "restricted" },
        { date: "2026-08-26", name: "Onam or Thiru Onam Day", kind: "restricted" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2026-09-14", name: "Ganesh Chaturthi / Vinayaka Chaturthi", kind: "restricted" },
        { date: "2026-10-18", name: "Dussehra (Saptami)", kind: "restricted" },
        { date: "2026-10-19", name: "Dussehra (Mahashtami)", kind: "restricted" },
        { date: "2026-10-20", name: "Dussehra (Mahanavmi)", kind: "restricted" },
        { date: "2026-10-29", name: "Karaka Chaturthi (Karva Chauth)", kind: "restricted" },
        { date: "2026-11-08", name: "Naraka Chaturdasi", kind: "restricted" },
        { date: "2026-11-09", name: "Govardhan Puja", kind: "restricted" },
        { date: "2026-11-11", name: "Bhai Duj", kind: "restricted" },
        { date: "2026-11-15", name: "Pratihar Shashthi or Surya Shashthi (Chhath Puja)", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Teg Bahadur's Martyrdom Day", kind: "restricted" },
        { date: "2026-12-23", name: "Hazarat Ali's Birthday", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
      ],
      restrictedNote:
        "Each employee can take any two of the 33 restricted holidays. Later notifications added holidays on 14 April (Dr B.R. Ambedkar's birthday) and 16 November (Chhath Puja), and moved Id-ul-Zuha to 28 May.",
      secondary: [
        { publisher: "MySarkariNaukri", url: "https://www.mysarkarinaukri.com/en/delhi-government-holiday-list/", date: "2026-09-01", agrees: "all 18 holidays as first notified (Id-ul-Zuha on 27 May) and the 17 restricted holidays it lists" },
        { publisher: "Hono", url: "https://www.hono.ai/holiday/delhi-holiday-2026", agrees: "all 18 holidays as first notified (Id-ul-Zuha on 27 May) and the 16 restricted holidays it lists" },
      ],
    },
  },
  terms: { main: "public", extra: "restricted" },
  applies: [
    { who: "Factories", days: "7 paid holidays per year", text: "26 January, 15 August, 2 October and 4 festival holidays settled with the workers before 30 November. Work on a holiday: double wages, or normal wages and a compensatory off within 90 days." },
    { who: "Shops and offices", days: "No fixed holidays now", text: "Since 24 November 2025 shops and commercial establishments, except liquor shops, are exempt from closing on the 3 national holidays." },
  ],
  factory: { act: "Punjab Industrial Establishments Act, 1965, as in force in Delhi", total: 7 },
  title: "Delhi Holiday List 2027: 18 Public Holidays, PDF",
  description: "Delhi government holiday list 2027: 18 public holidays and 31 restricted holidays with date and day, notification PDF and paid holidays for factories and shops.",
  updatedFrom: "Delhi's 2027 and 2026 holiday notifications, the Punjab Holidays Act as in force in Delhi, and Delhi's Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Seven paid holidays a calendar year: three national holidays on 26 January, 15 August and 2 October, and at least four festival holidays from the Act's Schedule. The Act and its Rules have applied to Delhi's factories since 1 January 1974." },
        { label: "Who picks the festivals", text: "The employer settles them with the workers' representatives before 30 November for the next year: the Works Committee, or representatives the workers elect in October where there is none." },
        { label: "Notice", text: "Put the list on a notice board where most workers enter, and send it to the area Inspector in Form A, in December." },
        { label: "Half days", text: "If at least 10% of the workers ask in writing by 31 October, they can take two half-day holidays on festivals of their choice in place of a festival holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "National holidays", text: "The Delhi Shops and Establishments Act, 1954 closes shops and commercial establishments on three national holidays a year that the government notifies." },
        { label: "Since 24 November 2025", text: "Every shop and commercial establishment except liquor shops is exempt from that closing rule and from the opening hours rule." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each holiday is paid at the worker's average daily wage: full-time wages over the last three calendar months, without overtime. For workers paid by the day or by the piece, the wages for the days worked in the month before." },
        { label: "Service needed", text: "Festival holidays are paid only to workers on the rolls for the whole month before. National holidays are paid from the first day." },
        { label: "Working a holiday", text: "The worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days." },
        { label: "Leave", text: "The same Act gives seven days' casual leave and 14 days' sick leave at half pay a year. Workers who get sickness benefit under ESI are not paid for sick leave under it." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. The 1965 Act still applies in Delhi." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid holidays are compulsory for factories in Delhi?",
      answer: "Seven paid holidays a year: 26 January, 15 August, 2 October and at least four festival holidays the employer settles with the workers' representatives before 30 November.",
    },
    {
      question: "What is the payment for working on a national or festival holiday in Delhi?",
      answer: "The worker chooses: twice the average daily wage, or that wage and a paid substitute holiday within 90 days.",
    },
  ],
  sourceIds: ["dl-hol-2027", "dl-hol-courts-2027", "dl-hol-2026", "dl-hol-2026-ambedkar", "dl-hol-2026-bakrid", "dl-hol-act-1965", "pb-hol-act-1965", "pb-hol-rules-1966", "dl-hol-shops-act-1954", "dl-hol-shops-exemption-2025", "osh-code-2020"],
  sources: [
    {
      id: "dl-hol-act-1965",
      title: "The Punjab Industrial Establishments Act, 1965 in Delhi: in force with its Rules from 1 January 1974, for factories; three national and at least four festival holidays",
      number: "Punjab Act 14 of 1965",
      date: "1974-01-01",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://labour.delhi.gov.in/labour/punjab-industrial-establishment-act-1965-0",
    },
    {
      id: "dl-hol-shops-act-1954",
      title: "Delhi Shops and Establishments Act, 1954 (section 16(2): closed on three national holidays a year)",
      number: "Delhi Act 7 of 1954",
      date: "1954-06-19",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://labour.delhi.gov.in/labour/delhi-shops-act-1954",
    },
    {
      id: "dl-hol-shops-exemption-2025",
      title: "Exemption of all shops and commercial establishments except liquor shops from sections 15 and 16 of the Delhi Shops and Establishments Act, 1954 (Delhi Gazette Extraordinary No. 359)",
      number: "F.No.28/Addl.LC/Exemp./S&E,Act/2021/4304-4310",
      date: "2025-11-24",
      authority: "Labour Department, Government of NCT of Delhi",
      url: "https://egazette.gov.in/WriteReadData/2025/268064.pdf",
    },
    {
      id: "dl-hol-2027",
      title: "Declaration of holidays in the National Capital Territory of Delhi during 2027 (18 holidays and 31 restricted holidays; the General Administration Department's scanned copy)",
      number: "F. No. 53/866/GAD/CN/2026/7021-7064",
      date: "2026-12-11",
      authority: "General Administration Department, Government of NCT of Delhi",
      url: "https://gad.delhi.gov.in/sites/default/files/gad/circulars-orders/holidays_2027_gnctd_1.pdf",
    },
    {
      id: "dl-hol-courts-2027",
      title: "High Court of Delhi, calendar for 2027: holidays and vacations of the High Court and the courts subordinate to it",
      number: "Calendar for the year 2027, with Notifications 102 to 106",
      date: "2026-10-27",
      authority: "High Court of Delhi",
      url: "https://delhihighcourt.nic.in/files/2026-12/calender/calendar_2027.pdf",
    },
    {
      id: "dl-hol-2026",
      title: "Declaration of holidays in the National Capital Territory of Delhi during 2026 (the General Administration Department's notification, forwarded by the Directorate of Education)",
      number: "F.53/812/GAD/CN/2025/4540-4576",
      date: "2025-12-04",
      authority: "General Administration Department, Government of NCT of Delhi",
      url: "https://edudel.nic.in/upload/upload_2025_26/344_349_dt_10122025.PDF",
    },
    {
      id: "dl-hol-2026-ambedkar",
      title: "Declaration of 14 April 2026, birthday of Dr B.R. Ambedkar, as a holiday in all offices, autonomous bodies and public sector undertakings of the Government of NCT of Delhi (Delhi Gazette Extraordinary No. 99, Part IV)",
      number: "F. No. 53/841/GAD/CN/2026/2191-2233",
      date: "2026-04-13",
      authority: "General Administration Department, Government of NCT of Delhi",
      url: "https://egazette.gov.in/WriteReadData/2026/271790.pdf",
    },
    {
      id: "dl-hol-2026-bakrid",
      title: "Change in the date of the holiday for Id-ul-Zuha (Bakrid) to 28 May 2026 (the General Administration Department's notification, forwarded by the Directorate of Education)",
      number: "F. No. 53/849/GAD/CN/2026/3175-3218",
      date: "2026-05-26",
      authority: "General Administration Department, Government of NCT of Delhi",
      url: "https://www.edudel.nic.in/upload/upload_2025_26/CoOrdinationBranch_ChangeintheDateofHoliday_dt_26052026_109_13.pdf",
    },
  ],
  hub: { factory: "7 a year: 3 national, 4 festival" },
  checked: "2026-12-25",
};
