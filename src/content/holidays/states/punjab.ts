import type { HolidayStateDetail } from "../types";

/**
 * Punjab, read on 1 Dec 2026 against the Punjab Industrial Establishments
 * (National and Festival Holidays and Casual and Sick Leave) Act, 1965
 * (ss.3, 4, 5, 9, 13 and the Schedule) and its Rules of 1966 (rr.3, 4, 7),
 * in the Labour Department's compilation, and s.12 of the Punjab Shops and
 * Commercial Establishments Act, 1958. Rule 3 gives 21 December for the copy
 * to the Inspector and rule 7 gives 31 December for Form A, so the page says
 * "in December".
 *
 * The 2026 list (2 Dec 2026) is read from the page images of notification
 * No. 06/01/2025-2PP3/781 of 26 Nov 2025 on punjab.gov.in (a 9-page scan:
 * the Punjabi text, then the English): 31 public holidays, Saturdays and
 * Sundays among them as the notification lists them, and 27 restricted
 * (the Shaheedi Sabha one spans 26 and 27 December). Every date agrees with
 * Keka; Simpliance leaves out the 26 and 27 December restricted days. Both
 * give Id-ul-Zuha on 27 May, as notified. Notification No.
 * 06/01/2025-2PP3/248 of 25 May 2026 moved it to Thursday, 28 May, and the
 * row shows 28 May (19 Dec 2026). That notification was not found on the
 * e-Gazette, punjab.gov.in or a publisher's page on 19 Dec 2026, so it is
 * not cited as a source; TeamLease, Babushahi and PTC News report it, and
 * Haryana moved the day the same way. Left out: the four
 * second-half-day holidays for Nagar Kirtan (occasions without dates;
 * restrictedNote says so). The date for Sri Guru Gobind Singh Ji's birthday
 * was "to be announced later"; no later notification was read.
 * punjab.gov.in still linked the 2026 list on 2 Dec 2026.
 *
 * The 2027 list (No. 06/03/2026-2PP3/551, 15 Oct 2026, signed on 13 Oct
 * by K A P Sinha, Chief Secretary) is read on 19 Dec 2026 from the Punjab
 * Government Gazette, Part I, No. 44 of 30 Oct 2026, pp. 2029-2035 (an
 * 8-page file: the contents page, the English text on pp. 2029-2031, the
 * Punjabi on pp. 2032-2035), the page images read at 400 dpi with the
 * Punjabi tables checked against the English. The Department of Printing
 * and Stationery's e-Gazette (dsa.punjab.gov.in/EGazette) lists it as
 * request 92869 and serves the file only through its search screen, with
 * no link a reader can open; the Indian Gazettes archive (Servants of
 * Knowledge) mirrors it, byte for byte the same file, and that copy is
 * cited. punjab.gov.in had no 2027 list on 19 Dec 2026. The schedule
 * lists all Saturdays and Sundays and 32 holidays, 11 of them on a
 * Saturday or Sunday, all listed as notified; Note 1 gives 27 restricted
 * holidays (the Shaheedi Sabha one spans 26, 27 and 29 December), two of
 * which an employee may take. Every printed weekday agrees with its date.
 * Left out, and named in restrictedNote: Note 2's four second-half-day
 * holidays for a Nagar Kirtan or Shobha Yatra on 15 occasions without
 * dates, and Note 3, which opens offices at 11 AM on Raksha Bandhan,
 * Tuesday 17 August. Every date agrees with Simpliance; Sarkari Jobs
 * (13 Dec 2026) has every public holiday and the restricted ones up to
 * 16 October, where its table stops. No 2027 Negotiable Instruments Act
 * notification for banks was found.
 *
 * Left out: the 2025 Shops Act amendment (20 or more workers), whose text
 * was not read, and the exemption of continuous-process industries from the
 * 1965 Act, seen only in secondary sources.
 */
export const holidayState: HolidayStateDetail = {
  slug: "punjab",
  name: "Punjab",
  lists: {
    2027: {
      sourceId: "pb-hol-2027",
      notified: "Department of Personnel notification No. 06/03/2026-2PP3/551, 15 October 2026, Punjab Government Gazette Part I, 30 October 2026",
      restrictedNote: "All Saturdays and Sundays are holidays too, and 11 of the 32 public holidays fall on one. Each employee may take any two of the 27 restricted holidays, and four second-half-day holidays to join a Nagar Kirtan or Shobha Yatra on occasions the notification names, from the birthday of Sri Guru Gobind Singh Ji to Christmas. On Raksha Bandhan, Tuesday 17 August, offices open at 11 AM. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-13", name: "Lohri", kind: "restricted" },
        { date: "2027-01-15", name: "Birthday of Sri Guru Gobind Singh Ji", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-01-27", name: "Nirvan Diwas of Bhagwan Adinath Ji", kind: "restricted" },
        { date: "2027-02-11", name: "Basant Panchami / Birthday of Satguru Ram Singh Ji", kind: "restricted" },
        { date: "2027-02-20", name: "Birthday of Sri Guru Ravidas Ji", kind: "public" },
        { date: "2027-03-06", name: "Maha Shivaratri", kind: "public" },
        { date: "2027-03-08", name: "International Women's Day", kind: "restricted" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-23", name: "Shaheedi Diwas of Shaheed-e-Azam Bhagat Singh, Sukhdev and Rajguru", kind: "public" },
        { date: "2027-03-23", name: "Hola Mohalla", kind: "restricted" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-08", name: "Birthday of Sri Guru Nabha Dass Ji", kind: "public" },
        { date: "2027-04-14", name: "Vaisakhi", kind: "public" },
        { date: "2027-04-14", name: "Birthday of Dr B.R. Ambedkar", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-01", name: "May Day", kind: "public" },
        { date: "2027-05-08", name: "Birthday of Lord Parshuram Ji", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-06-08", name: "Martyrdom Day of Sri Guru Arjan Dev Ji", kind: "public" },
        { date: "2027-06-14", name: "Nirjala Ekadashi", kind: "restricted" },
        { date: "2027-06-16", name: "Muharram", kind: "restricted" },
        { date: "2027-06-18", name: "Kabir Jayanti", kind: "public" },
        { date: "2027-06-29", name: "Death Anniversary of Maharaja Ranjit Singh Ji", kind: "restricted" },
        { date: "2027-07-31", name: "Martyrdom Day of Shaheed Udham Singh", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Birthday of Prophet Mohammad Sahib (Milad-un-Nabi or Id-e-Milad)", kind: "restricted" },
        { date: "2027-08-25", name: "Janam Ashtami", kind: "public" },
        { date: "2027-09-01", name: "Pehla Parkash Utsav Sri Guru Granth Sahib Ji", kind: "restricted" },
        { date: "2027-09-04", name: "Samvatsari Diwas", kind: "restricted" },
        { date: "2027-09-05", name: "Birthday of Baba Jiwan Singh Ji", kind: "restricted" },
        { date: "2027-09-09", name: "Birthday of Baba Sri Chand Ji", kind: "restricted" },
        { date: "2027-09-12", name: "Saragarhi Day", kind: "restricted" },
        { date: "2027-09-14", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2027-09-28", name: "Birthday of S. Bhagat Singh Ji", kind: "restricted" },
        { date: "2027-09-30", name: "Maharaja Agrasen Jayanti", kind: "public" },
        { date: "2027-10-02", name: "Birthday of Mahatma Gandhi Ji", kind: "public" },
        { date: "2027-10-09", name: "Dussehra", kind: "public" },
        { date: "2027-10-15", name: "Birthday of Maharishi Valmiki Ji", kind: "public" },
        { date: "2027-10-16", name: "Birthday of Baba Banda Singh Ji Bahadur", kind: "restricted" },
        { date: "2027-10-17", name: "Birthday of Sri Guru Ram Dass Ji", kind: "restricted" },
        { date: "2027-10-18", name: "Karva Chauth", kind: "restricted" },
        { date: "2027-10-29", name: "Diwali", kind: "public" },
        { date: "2027-10-30", name: "Vishwakarma Day", kind: "public" },
        { date: "2027-10-30", name: "Goverdhan Puja", kind: "restricted" },
        { date: "2027-10-31", name: "Guru Gaddi Diwas Sri Guru Granth Sahib Ji", kind: "restricted" },
        { date: "2027-11-01", name: "New Punjab Day", kind: "restricted" },
        { date: "2027-11-04", name: "Chhath Puja", kind: "restricted" },
        { date: "2027-11-10", name: "Birthday of Sant Namdev Ji", kind: "restricted" },
        { date: "2027-11-14", name: "Birthday of Sri Guru Nanak Dev Ji", kind: "public" },
        { date: "2027-11-16", name: "Martyrdom Day of S. Kartar Singh Sarabha Ji", kind: "public" },
        { date: "2027-12-03", name: "Martyrdom Day of Sri Guru Tegh Bahadur Ji", kind: "public" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
        { date: "2027-12-26", name: "Shaheedi Sabha, Sri Fatehgarh Sahib", kind: "restricted" },
        { date: "2027-12-27", name: "Shaheedi Sabha, Sri Fatehgarh Sahib", kind: "restricted" },
        { date: "2027-12-28", name: "Shaheedi Sabha, Sri Fatehgarh Sahib", kind: "public" },
        { date: "2027-12-29", name: "Shaheedi Sabha, Sri Fatehgarh Sahib", kind: "restricted" },
      ],
      secondary: [
        { publisher: "Simpliance", url: "https://www.simpliance.in/India/LEI/holiday_list/punjab/2027", agrees: "all 32 public and 27 restricted holidays, the Shaheedi Sabha days of 26, 27 and 29 December among them" },
        { publisher: "Sarkari Jobs", url: "https://www.sarkarijobs.com/government-holidays/india-2027/punjab/", date: "2026-12-13", agrees: "all 32 public holidays, the notification number and the restricted holidays up to 16 October, where its table stops" },
      ],
    },
    2026: {
      sourceId: "pb-hol-2026",
      notified: "Department of Personnel notification No. 06/01/2025-2PP3/781, 26 November 2025",
      restrictedNote: "Each employee may take any two of the 27 restricted holidays, and four second-half-day holidays to join a Nagar Kirtan or Shobha Yatra on occasions the notification names. The date for the birthday of Sri Guru Gobind Singh Ji was to be announced later. Notification No. 06/01/2025-2PP3/248 of 25 May 2026 moved Id-ul-Zuha from Wednesday, 27 May to Thursday, 28 May.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2026-01-13", name: "Lohri", kind: "restricted" },
        { date: "2026-01-17", name: "Nirvan Diwas of Bhagwan Adinath Ji", kind: "restricted" },
        { date: "2026-01-23", name: "Basant Panchami / Birthday of Satguru Ram Singh Ji", kind: "restricted" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-01", name: "Birthday of Sri Guru Ravidas Ji", kind: "public" },
        { date: "2026-02-15", name: "Maha Shivaratri", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-04", name: "Hola Mohalla", kind: "restricted" },
        { date: "2026-03-08", name: "International Women's Day", kind: "restricted" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-23", name: "Shaheedi Diwas of Shaheed-e-Azam Bhagat Singh, Sukhdev and Rajguru", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-08", name: "Birthday of Sri Guru Nabha Dass Ji", kind: "public" },
        { date: "2026-04-14", name: "Vaisakhi", kind: "public" },
        { date: "2026-04-14", name: "Birthday of Dr B.R. Ambedkar", kind: "public" },
        { date: "2026-04-19", name: "Birthday of Lord Parshuram Ji", kind: "public" },
        { date: "2026-05-01", name: "May Day", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "restricted" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid) (moved from 27 May)", kind: "public" },
        { date: "2026-06-18", name: "Martyrdom Day of Sri Guru Arjan Dev Ji", kind: "public" },
        { date: "2026-06-25", name: "Nirjala Ekadashi", kind: "restricted" },
        { date: "2026-06-26", name: "Muharram", kind: "restricted" },
        { date: "2026-06-29", name: "Kabir Jayanti", kind: "public" },
        { date: "2026-06-29", name: "Death Anniversary of Maharaja Ranjit Singh Ji", kind: "restricted" },
        { date: "2026-07-31", name: "Martyrdom Day of Shaheed Udham Singh", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Birthday of Prophet Mohammad Sahib (Milad-un-Nabi or Id-e-Milad)", kind: "restricted" },
        { date: "2026-09-04", name: "Janam Ashtami", kind: "public" },
        { date: "2026-09-05", name: "Birthday of Baba Jiwan Singh Ji", kind: "restricted" },
        { date: "2026-09-12", name: "Pehla Parkash Utsav Sri Guru Granth Sahib Ji", kind: "restricted" },
        { date: "2026-09-12", name: "Saragarhi Day", kind: "restricted" },
        { date: "2026-09-15", name: "Samvatsari Diwas", kind: "restricted" },
        { date: "2026-09-20", name: "Birthday of Baba Sri Chand Ji", kind: "restricted" },
        { date: "2026-09-25", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2026-09-28", name: "Birthday of S. Bhagat Singh Ji", kind: "restricted" },
        { date: "2026-10-02", name: "Birthday of Mahatma Gandhi Ji", kind: "public" },
        { date: "2026-10-11", name: "Maharaja Agrasen Jayanti", kind: "public" },
        { date: "2026-10-16", name: "Birthday of Baba Banda Singh Ji Bahadur", kind: "restricted" },
        { date: "2026-10-20", name: "Dussehra", kind: "public" },
        { date: "2026-10-26", name: "Birthday of Maharishi Valmiki Ji", kind: "public" },
        { date: "2026-10-27", name: "Birthday of Sri Guru Ram Dass Ji", kind: "restricted" },
        { date: "2026-10-29", name: "Karva Chauth", kind: "restricted" },
        { date: "2026-11-01", name: "New Punjab Day", kind: "restricted" },
        { date: "2026-11-08", name: "Diwali", kind: "public" },
        { date: "2026-11-09", name: "Vishwakarma Day", kind: "public" },
        { date: "2026-11-09", name: "Goverdhan Puja", kind: "restricted" },
        { date: "2026-11-11", name: "Guru Gaddi Diwas Sri Guru Granth Sahib Ji", kind: "restricted" },
        { date: "2026-11-15", name: "Chhath Puja", kind: "restricted" },
        { date: "2026-11-16", name: "Martyrdom Day of S. Kartar Singh Sarabha Ji", kind: "public" },
        { date: "2026-11-20", name: "Birthday of Sant Namdev Ji", kind: "restricted" },
        { date: "2026-11-24", name: "Birthday of Sri Guru Nanak Dev Ji", kind: "public" },
        { date: "2026-12-14", name: "Martyrdom Day of Sri Guru Tegh Bahadur Ji", kind: "public" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
        { date: "2026-12-26", name: "Shaheedi Sabha, Sri Fatehgarh Sahib", kind: "restricted" },
        { date: "2026-12-27", name: "Shaheedi Sabha, Sri Fatehgarh Sahib", kind: "restricted" },
        { date: "2026-12-28", name: "Shaheedi Sabha, Sri Fatehgarh Sahib", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/punjab", agrees: "all 31 public and 27 restricted holidays and the notification number, with Id-ul-Zuha on 27 May, the date before notification No. 06/01/2025-2PP3/248 moved it" },
        { publisher: "Simpliance", url: "https://www.simpliance.in/India/LEI/holiday_list/punjab/2026", agrees: "every public date, with Id-ul-Zuha on 27 May as first notified, and every restricted date but the Shaheedi Sabha days of 26 and 27 December" },
      ],
    },
  },
  factory: {
    act: "Punjab Industrial Establishments Act, 1965",
    national: 3,
    festival: 4,
    total: 7,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Punjab Holiday List 2027: 32 Holidays, Factories",
  description:
    "Punjab's 2027 list: 32 public and 27 restricted holidays. Factories give 7 paid holidays: 26 Jan, 15 Aug, 2 Oct and 4 festivals fixed with the workers.",
  heading: "Holidays in Punjab, 2027.",
  lede: "The state's 2027 list closes its offices on 32 public holidays, with 27 restricted ones. Factories follow a different rule: seven paid holidays a year, 26 January, 15 August, 2 October and four festivals the employer settles with the workers before 30 November. Shops give six.",
  glance: [
    { label: "Public holidays in 2027", note: "state offices", value: "32", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "7" },
    { label: "Fixed days", note: "and 4 festivals", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Punjab's 2027 and 2026 notifications, its Holidays Act and Rules and its Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Seven paid holidays a calendar year: three national holidays on 26 January, 15 August and 2 October, and four festival holidays from the Act's Schedule, which runs from Baisakhi and Diwali to Guru Nanak's birthday, Id-ul-Fitr and May Day." },
        { label: "Who picks the festivals", text: "The employer settles them with the workers' representatives before 30 November for the next year: the Works Committee, or representatives the workers elect in October where there is none." },
        { label: "Notice", text: "Put the list on a notice board where most workers enter before 31 December, and send it to the area Inspector in Form A, in December." },
        { label: "No agreement", text: "The employer refers the matter to the area Conciliation Officer by 1 December. If there is no settlement in 15 days, the Labour Commissioner, Punjab decides before 31 December, and that decision is final." },
        { label: "Half days", text: "If at least 10% of the workers ask in writing by 31 October, they can take two half-day holidays on festivals of their choice in place of a festival holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Six holidays", text: "The Punjab Shops and Commercial Establishments Act, 1958 gives every employee paid holidays on Independence Day, Republic Day and Gandhi Jayanti, and on three festivals the government notifies." },
        { label: "Working one", text: "An employee who works on one of these holidays is paid double the normal hourly rate." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each factory holiday is paid at the worker's average daily wage: full-time wages over the last three calendar months, without overtime. For workers paid by the day or by the piece, the wages for the days worked in the month before." },
        { label: "Service needed", text: "Festival holidays are paid only to workers on the rolls for the whole month before. National holidays are paid from the first day." },
        { label: "Working a holiday", text: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days." },
        { label: "Leave", text: "The same Act gives seven days' casual leave and 14 days' sick leave at half pay a year. Workers who get sickness benefit under ESI are not paid for sick leave under it." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Punjab's 1965 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Punjab?",
      answer: "Seven paid holidays a year: 26 January, 15 August, 2 October and four festival holidays the employer settles with the workers' representatives before 30 November. Shops give six.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days. In a shop the employee is paid double the normal hourly rate.",
    },
    {
      question: "How many government holidays are there in Punjab in 2027?",
      answer: "32 public holidays, 11 of them on a Saturday or Sunday, and 27 restricted holidays, of which an employee may take two, with four second-half days for a Nagar Kirtan or Shobha Yatra. The Department of Personnel notified them by No. 06/03/2026-2PP3/551 of 15 October 2026. The list closes state government offices; factories follow the seven holidays above.",
    },
  ],
  sourceIds: ["pb-hol-act-1965", "pb-hol-rules-1966", "pb-hol-shops-act-1958", "pb-hol-2027", "pb-hol-2026", "osh-code-2020"],
  sources: [
    {
      id: "pb-hol-act-1965",
      title: "Punjab Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Act, 1965 (section 3: three national and four festival holidays; section 5: wages, and twice the wage or a substitute holiday for working one; Schedule: festivals)",
      number: "Punjab Act 14 of 1965",
      date: "1965-06-22",
      authority: "Labour Department, Government of Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/eb9fedcd-f805-43d6-ae94-efda9694cf61_punjab_industrial_establishments_national_and_festival_holiday.pdf",
    },
    {
      id: "pb-hol-rules-1966",
      title: "Punjab Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Rules, 1966 (rule 3: festivals fixed before 30 November and displayed; rule 4: workers' representatives; rule 7: Form A to the Inspector)",
      number: "G.S.R. 72/P.A.-14/65/S.15/66",
      date: "1966-04-05",
      authority: "Labour Department, Government of Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/730f1aff-e0b1-4604-8cc2-7388a0937d1d_punjab_industrial_establishments_national_and_festival_hol_1.pdf",
    },
    {
      id: "pb-hol-shops-act-1958",
      title: "Punjab Shops and Commercial Establishments Act, 1958 (section 12: three national and three festival holidays, double pay for working one)",
      number: "Punjab Act 15 of 1958",
      date: "1958-05-01",
      authority: "Labour Department, Government of Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/c1399003-2f18-47f7-aa68-40816537d97c_punjab_shops_and_commercial_establishments_act_1958.pdf",
    },
    {
      id: "pb-hol-2027",
      title: "Public holidays in offices under the Punjab Government during 2027, with the restricted holidays (English and Punjabi), Punjab Government Gazette Part I, No. 44 of 30 October 2026, pp. 2029-2035 (the Gazette as the Indian Gazettes archive mirrors it; the same file the Department of Printing and Stationery's e-Gazette serves without a direct link)",
      number: "No. 06/03/2026-2PP3/551",
      date: "2026-10-15",
      authority: "Department of Personnel, Government of Punjab",
      url: "https://egazette.servantsofknowledge.in/details/in.gazette.punjabdsa.2026-10-30.92869/pdf/",
    },
    {
      id: "pb-hol-2026",
      title: "Public holidays in offices under the Punjab Government during 2026, with the restricted holidays (Punjabi and English)",
      number: "No. 06/01/2025-2PP3/781",
      date: "2025-11-26",
      authority: "Department of Personnel, Government of Punjab",
      url: "https://punjab.gov.in/wp-content/uploads/2025/12/Calender-2026.pdf",
    },
  ],
  hub: { list: "32 holidays, notified 15 Oct 2026", factory: "7 a year: 3 national, 4 festival" },
  checked: "2026-12-19",
};
