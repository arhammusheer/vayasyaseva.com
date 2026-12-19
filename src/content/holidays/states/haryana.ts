import type { HolidayStateDetail } from "../types";

/**
 * Haryana, read on 1 Dec 2026. Factories: the Punjab Industrial
 * Establishments (National and Festival Holidays and Casual and Sick Leave)
 * Act, 1965 as it applies in Haryana (five festival holidays; the Labour
 * Department's summary) and the Rules of 1966 with Haryana's 1973 change to
 * rule 3, read in the Punjab Labour Department's compilation, which marks
 * the Haryana text (Act ss.3, 5; Rules rr.3, 4, 7; the sources on the Punjab
 * page). The compilation gives 21 December for the copy to the Inspector and
 * 31 December for Form A, so the page says "in December". Shops: s.12 of the
 * Punjab Shops and Commercial Establishments Act, 1958 as applicable in
 * Haryana (five festival holidays, declared by Notification No. 9046-3
 * Lab-70 of 23 Nov 1970), in the Labour Department's copy.
 *
 * The 2026 list (2 Dec 2026) is read from the page images of notification
 * No. 28/67/2008-1HR-I of 16 Dec 2025 on csharyana.gov.in (a 4-page scan):
 * Schedule I's 20 gazetted holidays on working days, Schedule II's 13
 * restricted, and the two weekday Schedule III days that are not office
 * holidays (1 April; Buddha Purnima, 1 May). Left out, as the notification
 * excludes them: the eight festivals falling on a Saturday or Sunday
 * (named in restrictedNote), and Schedule IV's special days, which are not
 * holidays. Id-ul-Zuha is listed on 28 May (19 Dec 2026), the date the
 * notification of 25 May 2026 (hr-hol-2026-bakrid) moved it to from
 * 27 May; restrictedNote says so. Every date agrees with greytHR and
 * Simpliance, which both keep Id-ul-Zuha on 27 May as first notified.
 *
 * The 2027 list (No. 28/67/2008-1HR-I, 16 Dec 2026) is read on 19 Dec 2026
 * from the government's scan on csharyana.gov.in (5 pages, listed on the
 * chief secretary's Notifications and Orders page on 16 Dec 2026; signed
 * by Anurag Rastogi, Chief Secretary, on 15 Dec, the endorsements by the
 * Superintendent, Human Resources-I, on 16 Dec), the page images read
 * directly. Listed, as for 2026: Schedule I's 18 gazetted holidays on
 * working days, Schedule II's 14 restricted, and the one weekday Schedule
 * III day that is not an office holiday (1 April). Left out, as the
 * notification excludes them: the ten festivals falling on a Saturday or
 * Sunday (named in restrictedNote), and Schedule IV's 21 special days,
 * which are not holidays. Every printed weekday agrees with its date.
 * Every date agrees with Simpliance and with Karmasandhan (16 Dec 2026),
 * which also hosts a scan of the same notification.
 *
 * Left out: casual and sick leave (the department's summary and the Act's
 * text differ on sick leave), and the 20-worker threshold for shops (seen
 * only in the 2025 Bill).
 */
export const holidayState: HolidayStateDetail = {
  slug: "haryana",
  name: "Haryana",
  lists: {
    2027: {
      sourceId: "hr-hol-2027",
      notified: "Human Resources Department notification No. 28/67/2008-1HR-I, 16 December 2026",
      restrictedNote: "Employees, outsourced employees among them, may take any three of the 14 restricted holidays. Ten festivals fall on a Saturday or Sunday, when offices are closed, and are not listed: Guru Ravidas Jayanti, Maha Shivratri, Parshuram Jayanti, Shaheed Udham Singh's Martyrdom Day, Independence Day, Mahatma Gandhi Jayanti, Dussehra, Vishvakarma Day, Guru Nanak Dev Ji's Gurpurab and Christmas. Banks also close on 1 April. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2027-01-15", name: "Shri Guru Gobind Singh's Jayanti", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Basant Panchami / Sir Chhotu Ram Jayanti", kind: "public" },
        { date: "2027-03-02", name: "Maharishi Dayanand Saraswati Jayanti (with State Celebration)", kind: "restricted" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-23", name: "Holi / Shaheedi Diwas (Martyrdom Day of Bhagat Singh, Rajguru and Sukhdev)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "restricted" },
        { date: "2027-04-01", name: "Annual closing of bank accounts", kind: "bank" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar Jayanti / Vaisakhi", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-05-24", name: "Maharishi Kashyap Jayanti", kind: "restricted" },
        { date: "2027-06-07", name: "Maharana Pratap Jayanti", kind: "public" },
        { date: "2027-06-08", name: "Guru Arjan Dev's Martyrdom Day", kind: "restricted" },
        { date: "2027-06-16", name: "Muharram", kind: "restricted" },
        { date: "2027-06-18", name: "Sant Kabir Jayanti", kind: "public" },
        { date: "2027-08-04", name: "Hariyali Teej", kind: "restricted" },
        { date: "2027-08-15", name: "Milad-un-Nabi (Id-e-Milad)", kind: "restricted" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami", kind: "public" },
        { date: "2027-09-23", name: "Shaheedi Diwas / Haryana War Heroes' Martyrdom Day", kind: "public" },
        { date: "2027-09-30", name: "Maharaja Agrasen Jayanti", kind: "public" },
        { date: "2027-10-15", name: "Maharishi Valmiki Jayanti", kind: "public" },
        { date: "2027-10-18", name: "Karva Chauth", kind: "restricted" },
        { date: "2027-10-29", name: "Diwali", kind: "public" },
        { date: "2027-10-30", name: "Goverdhan Puja", kind: "restricted" },
        { date: "2027-11-01", name: "Haryana Day", kind: "public" },
        { date: "2027-11-04", name: "Chhath Puja", kind: "restricted" },
        { date: "2027-12-03", name: "Guru Tegh Bahadur's Martyrdom Day", kind: "restricted" },
        { date: "2027-12-24", name: "Guru Brahmanand Jayanti", kind: "restricted" },
        { date: "2027-12-26", name: "Shaheed Udham Singh Jayanti", kind: "restricted" },
      ],
      secondary: [
        { publisher: "Simpliance", url: "https://www.simpliance.in/India/LEI/holiday_list/haryana/2027", agrees: "all 18 gazetted holidays on working days, the 14 restricted and 1 April" },
        { publisher: "Karmasandhan", url: "https://www.karmasandhan.com/haryana-holiday-list-2027/", date: "2026-12-16", agrees: "all 18 gazetted holidays on working days, the 14 restricted, 1 April and the notification number" },
      ],
    },
    2026: {
      sourceId: "hr-hol-2026",
      notified: "Human Resources Department notification No. 28/67/2008-1HR-I, 16 December 2025",
      restrictedNote: "Employees may take any three of the 13 restricted holidays. Eight festivals fall on a Saturday or Sunday, when offices are closed, and are not listed: Guru Ravidas Jayanti, Maha Shivratri, Id-ul-Fitr, Parshuram Jayanti, Independence Day, Maharaja Agrasen Jayanti, Haryana Day and Diwali. A notification of 25 May 2026 moved Id-ul-Zuha from Wednesday, 27 May to Thursday, 28 May, for offices and under the Negotiable Instruments Act.",
      holidays: [
        { date: "2026-01-23", name: "Sir Chhotu Ram Jayanti / Basant Panchami", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-12", name: "Guru Brahmanand Jayanti / Maharishi Dayanand Saraswati Jayanti", kind: "restricted" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-23", name: "Shaheedi Diwas (Martyrdom Day of Bhagat Singh, Rajguru and Sukhdev)", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-01", name: "Annual closing of bank accounts", kind: "bank" },
        { date: "2026-04-03", name: "Good Friday", kind: "restricted" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar Jayanti / Vaisakhi", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "restricted" },
        { date: "2026-05-01", name: "Buddha Purnima (Negotiable Instruments Act)", kind: "bank" },
        { date: "2026-05-25", name: "Maharishi Kashyap Jayanti", kind: "restricted" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid) (moved from 27 May)", kind: "public" },
        { date: "2026-06-17", name: "Maharana Pratap Jayanti", kind: "public" },
        { date: "2026-06-18", name: "Guru Arjan Dev's Martyrdom Day", kind: "restricted" },
        { date: "2026-06-26", name: "Muharram", kind: "restricted" },
        { date: "2026-06-29", name: "Sant Kabir Jayanti", kind: "public" },
        { date: "2026-07-31", name: "Shaheed Udham Singh Martyrdom Day", kind: "public" },
        { date: "2026-08-15", name: "Hariyali Teej", kind: "restricted" },
        { date: "2026-08-26", name: "Milad-un-Nabi (Id-e-Milad)", kind: "restricted" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-23", name: "Shaheedi Diwas / Haryana War Heroes' Martyrdom Day", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2026-10-20", name: "Dussehra", kind: "public" },
        { date: "2026-10-26", name: "Maharishi Valmiki Jayanti", kind: "public" },
        { date: "2026-10-29", name: "Karva Chauth", kind: "restricted" },
        { date: "2026-11-09", name: "Vishvakarma Day", kind: "public" },
        { date: "2026-11-09", name: "Goverdhan Puja", kind: "restricted" },
        { date: "2026-11-15", name: "Chhath Puja", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Nanak Dev Jayanti", kind: "public" },
        { date: "2026-12-14", name: "Guru Tegh Bahadur's Martyrdom Day", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
        { date: "2026-12-26", name: "Shaheed Udham Singh Jayanti", kind: "restricted" },
      ],
      secondary: [
        { publisher: "greytHR", url: "https://www.greythr.com/wiki/acts/st-haryana/holidays/2026/", agrees: "all 20 gazetted holidays on working days, the 13 restricted and 1 April, with Id-ul-Zuha on 27 May, the date before the notification of 25 May 2026 moved it" },
        { publisher: "Simpliance", url: "https://www.simpliance.in/India/LEI/holiday_list/haryana/2026", agrees: "all 20 gazetted holidays on working days, the 13 restricted and 1 April, with Id-ul-Zuha on 27 May, the date before the notification of 25 May 2026 moved it" },
      ],
    },
  },
  factory: {
    act: "Punjab Industrial Establishments Act, 1965, as in Haryana",
    national: 3,
    festival: 5,
    total: 8,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Haryana Holiday List 2027: 18 Holidays, Factories",
  description:
    "Haryana's 2027 list: 18 gazetted holidays on working days and 14 restricted. Factories and shops give 8 paid holidays: 26 Jan, 15 Aug, 2 Oct and 5 festivals.",
  heading: "Holidays in Haryana, 2027.",
  lede: "The state's 2027 list closes its offices on 18 gazetted holidays that fall on working days, with 14 restricted ones. Factories follow a different rule: eight paid holidays a year, 26 January, 15 August, 2 October and five festivals the employer settles with the workers before 30 November. Shops give eight as well.",
  glance: [
    { label: "Gazetted holidays in 2027", note: "state offices, on working days", value: "18", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "8" },
    { label: "Fixed days", note: "and 5 festivals", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Haryana's 2027 and 2026 notifications and the Punjab Holidays Act and Shops Act as they apply in Haryana",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: three national holidays on 26 January, 15 August and 2 October, and five festival holidays from the Act's Schedule. Haryana raised the festivals from the Punjab Act's four to five." },
        { label: "Who picks the festivals", text: "The employer settles them with the workers' representatives before 30 November for the next year: the Works Committee, or representatives the workers elect in October where there is none." },
        { label: "Notice", text: "Put the list on a notice board where most workers enter, and send it to the area Inspector in Form A, in December." },
        { label: "No agreement", text: "The employer refers the matter to the area Conciliation Officer by 1 December. If there is no settlement in 15 days, the Labour Commissioner decides before 31 December, and that decision is final." },
        { label: "Half days", text: "If at least 10% of the workers ask in writing by 31 October, they can take two half-day holidays on festivals of their choice in place of a festival holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Eight holidays", text: "The Shops Act gives every employee paid holidays on Independence Day, Republic Day and Gandhi Jayanti, and on five festivals the State declares." },
        { label: "Working one", text: "An employee who works on one of these holidays is paid double the normal hourly rate." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each factory holiday is paid at the worker's average daily wage: full-time wages over the last three calendar months, without overtime. For workers paid by the day or by the piece, the wages for the days worked in the month before." },
        { label: "Service needed", text: "Festival holidays are paid only to workers on the rolls for the whole month before. National holidays are paid from the first day." },
        { label: "Working a holiday", text: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. The 1965 Act still applies in Haryana." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Haryana?",
      answer: "Eight paid holidays a year: 26 January, 15 August, 2 October and five festival holidays the employer settles with the workers' representatives before 30 November. Shops give eight too.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days. In a shop the employee is paid double the normal hourly rate.",
    },
    {
      question: "How many government holidays are there in Haryana in 2027?",
      answer: "18 gazetted holidays on working days, and 14 restricted holidays, of which an employee may take three. Ten more festivals fall on a Saturday or Sunday and are not counted. The Human Resources Department notified them by No. 28/67/2008-1HR-I of 16 December 2026. The list closes state government offices; factories follow the eight holidays above.",
    },
  ],
  sourceIds: ["hr-hol-act-1965", "pb-hol-act-1965", "pb-hol-rules-1966", "hr-hol-shops-act", "hr-hol-2027", "hr-hol-2026", "hr-hol-2026-bakrid", "osh-code-2020"],
  sources: [
    {
      id: "hr-hol-act-1965",
      title: "The Punjab Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Act, 1965 in Haryana: three national holidays and five festival holidays a year, for factories",
      number: "Punjab Act 14 of 1965",
      date: "1965-06-22",
      authority: "Labour Department, Government of Haryana",
      url: "https://hrylabour.gov.in/staticdocs/labourActpdfdocs/THE%20PUNJAB%20INDUSTRIAL%20ESTABLISHMENTS.pdf",
    },
    {
      id: "hr-hol-shops-act",
      title: "Punjab Shops and Commercial Establishments Act, 1958 and Rules, as applicable in Haryana (section 12: three national and five festival holidays; Notification No. 9046-3 Lab-70 of 23 November 1970: the festivals)",
      number: "Punjab Act 15 of 1958",
      date: "1958-05-01",
      authority: "Labour Department, Government of Haryana",
      url: "https://hrylabour.gov.in/staticdocs/labourActpdfdocs/The_Punjab_Shops_and_Commercial_Establishments_Act_and_Rules.doc",
    },
    {
      id: "hr-hol-2027",
      title: "Public holidays in Haryana Government offices during 2027 (Schedule I: gazetted; II: restricted; III: Negotiable Instruments Act; IV: special days)",
      number: "No. 28/67/2008-1HR-I",
      date: "2026-12-16",
      authority: "Human Resources Department, Government of Haryana",
      url: "https://csharyana.gov.in/wp-content/uploads/2026/12/Declaration-of-Holidays.pdf",
    },
    {
      id: "hr-hol-2026",
      title: "Public holidays in Haryana Government offices during 2026 (Schedule I: gazetted; II: restricted; III: Negotiable Instruments Act)",
      number: "No. 28/67/2008-1HR-I",
      date: "2025-12-16",
      authority: "Human Resources Department, Government of Haryana",
      url: "https://csharyana.gov.in/WriteReadData/Notifications-%26-Orders/Human-Resources-I/15669.pdf",
    },
    {
      id: "hr-hol-2026-bakrid",
      title: "Id-ul-Zuha (Bakrid) 2026: gazetted holiday on Thursday, 28 May, in place of Wednesday, 27 May, also under section 25 of the Negotiable Instruments Act, 1881",
      number: "No. 28/67/2008-1HR-I",
      date: "2026-05-25",
      authority: "Human Resources Department, Government of Haryana",
      url: "https://csharyana.gov.in/WriteReadData/Notifications-%26-Orders/Human-Resources-I/15990.pdf",
    },
  ],
  hub: { list: "18 holidays, notified 16 Dec 2026", factory: "8 a year: 3 national, 5 festival" },
  checked: "2026-12-19",
};
