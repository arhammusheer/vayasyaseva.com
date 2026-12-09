import type { HolidayStateDetail } from "../types";

/**
 * Rajasthan, read on 2 Dec 2026 against the Rajasthan Shops and Commercial
 * Establishments Act, 1958 (s.12: one weekly holiday, the establishment
 * closed that day and the wages not cut; s.14: annual leave, exclusive of
 * holidays; nothing on national or festival holidays) and the Labour
 * Department's exemption of 19 Jun 2026 (S.O. 20, Rajasthan Gazette
 * Extraordinary: registered shops exempted from ss.11(1) and 12(1) on
 * condition of one paid weekly rest day in rotation and a 10-hour day). Both
 * read in the Labour Department's copies, which its Acts and Rules page
 * serves only through a form button, so the page itself is cited. No
 * Rajasthan Act giving factory or shop workers national and festival
 * holidays was found.
 *
 * The lists are the General Administration (Group-6) Department's
 * notifications in the department's copies (e-signed scans in Hindi, read
 * from the page images, each date checked against its printed weekday):
 * No. प.6(1)सा.प्र.वि./6/2026-5646 of 4 Dec 2026 for 2027 (33 public and
 * 20 optional holidays; read 10 Dec 2026) and the notification of 16 Oct
 * 2025 for 2026 (31 public and 19 optional).
 *
 * Left out: the bank holidays, which the Finance Department notifies
 * separately, the two local holidays each Collector declares, and note 4's
 * swap for Kota district (the day after Janmashtami instead), repeated in
 * the 2027 notification.
 */
export const holidayState: HolidayStateDetail = {
  slug: "rajasthan",
  name: "Rajasthan",
  lists: {
    2027: {
      sourceId: "rj-hol-2027",
      notified: "General Administration (Group-6) Department notification No. P.6(1)Sa.Pra.Vi./6/2026-5646, 4 December 2026",
      restrictedNote: "Each employee may take any two of the 20 optional holidays. Every Saturday and Sunday is also a public holiday for state offices, and each District Collector declares two local holidays. Muslim holidays depend on the moon.",
      holidays: [
        { date: "2027-01-15", name: "Guru Gobind Singh Jayanti", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-13", name: "Devnarayan Jayanti", kind: "public" },
        { date: "2027-03-06", name: "Mahashivratri", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-22", name: "Holika Dahan", kind: "public" },
        { date: "2027-03-23", name: "Dhulandi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-07", name: "Cheti Chand", kind: "public" },
        { date: "2027-04-11", name: "Mahatma Jyotiba Phule Jayanti", kind: "public" },
        { date: "2027-04-14", name: "Dr Ambedkar Jayanti", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti (Mahavir Janma Kalyanak)", kind: "public" },
        { date: "2027-05-08", name: "Parshuram Jayanti", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha", kind: "public" },
        { date: "2027-06-07", name: "Maharana Pratap Jayanti", kind: "public" },
        { date: "2027-06-16", name: "Muharram (Tazia)", kind: "public" },
        { date: "2027-08-09", name: "World Tribal Day (Vishwa Adivasi Diwas)", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Barawafat (Id Milad-un-Nabi)", kind: "public" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "public" },
        { date: "2027-08-25", name: "Shri Krishna Janmashtami", kind: "public" },
        { date: "2027-09-04", name: "Ganesh Chaturthi", kind: "public" },
        { date: "2027-09-10", name: "Ramdev Jayanti, Teja Dashami and Khejarli Shaheed Diwas", kind: "public" },
        { date: "2027-09-30", name: "Navratra Sthapana and Maharaja Agrasen Jayanti", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2027-10-07", name: "Durgashtami", kind: "public" },
        { date: "2027-10-09", name: "Vijaya Dashami (Dussehra)", kind: "public" },
        { date: "2027-10-29", name: "Deepawali", kind: "public" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "public" },
        { date: "2027-10-31", name: "Bhai Dooj", kind: "public" },
        { date: "2027-11-14", name: "Guru Nanak Jayanti", kind: "public" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
        { date: "2027-01-01", name: "Christian New Year's Day", kind: "restricted" },
        { date: "2027-01-02", name: "Parshvanath Jayanti", kind: "restricted" },
        { date: "2027-01-13", name: "Lohri", kind: "restricted" },
        { date: "2027-01-23", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2027-02-19", name: "Vishwakarma Jayanti", kind: "restricted" },
        { date: "2027-02-20", name: "Swami Ramcharan Jayanti", kind: "restricted" },
        { date: "2027-02-20", name: "Guru Ravidas Jayanti", kind: "restricted" },
        { date: "2027-02-23", name: "Gadge Maharaj Jayanti", kind: "restricted" },
        { date: "2027-03-02", name: "Maharshi Dayanand Saraswati Jayanti", kind: "restricted" },
        { date: "2027-03-05", name: "Jumat-ul-Vida", kind: "restricted" },
        { date: "2027-04-14", name: "Vaisakhi", kind: "restricted" },
        { date: "2027-05-03", name: "Sain Jayanti", kind: "restricted" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-07-18", name: "Guru Purnima", kind: "restricted" },
        { date: "2027-08-24", name: "Thadri", kind: "restricted" },
        { date: "2027-09-05", name: "Samvatsari", kind: "restricted" },
        { date: "2027-09-14", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2027-10-08", name: "Mahanavami", kind: "restricted" },
        { date: "2027-10-18", name: "Karwa Chauth", kind: "restricted" },
        { date: "2027-12-22", name: "Parshvanath Jayanti", kind: "restricted" },
      ],
      secondary: [
        { publisher: "Patrika", url: "https://www.patrika.com/jaipur-news/rajasthan-government-holiday-calendar-2027-public-and-optional-holidays-list-21133106", date: "2026-12-09", agrees: "all 33 public and all 20 optional holidays" },
        { publisher: "KollegeApply", url: "https://news.kollegeapply.com/news/rajasthan-government-holiday-calendar-2027-check-public-and-optional-holidays-pdf-here", date: "2026-12-05", agrees: "all 33 public and all 20 optional holidays, and the notification date" },
      ],
    },
    2026: {
      sourceId: "rj-hol-2026",
      notified: "General Administration (Group-6) Department notification No. P.6(1)Sa.Pra.Vi./6/2024-4471, 16 October 2025",
      restrictedNote: "Each employee may take any two of the 19 optional holidays. Every Saturday and Sunday is also a public holiday for state offices, and each District Collector declares two local holidays. Muslim holidays depend on the moon.",
      holidays: [
        { date: "2026-01-25", name: "Devnarayan Jayanti", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-15", name: "Mahashivratri", kind: "public" },
        { date: "2026-03-02", name: "Holika Dahan", kind: "public" },
        { date: "2026-03-03", name: "Dhulandi", kind: "public" },
        { date: "2026-03-20", name: "Cheti Chand", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti (Mahavir Janma Kalyanak)", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-11", name: "Mahatma Jyotiba Phule Jayanti", kind: "public" },
        { date: "2026-04-14", name: "Dr Ambedkar Jayanti", kind: "public" },
        { date: "2026-04-19", name: "Parshuram Jayanti", kind: "public" },
        { date: "2026-05-28", name: "Id-ul-Zuha", kind: "public" },
        { date: "2026-06-17", name: "Maharana Pratap Jayanti", kind: "public" },
        { date: "2026-06-26", name: "Muharram (Tazia)", kind: "public" },
        { date: "2026-08-09", name: "World Tribal Day (Vishwa Adivasi Diwas)", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Barawafat", kind: "public" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "public" },
        { date: "2026-09-04", name: "Shri Krishna Janmashtami", kind: "public" },
        { date: "2026-09-21", name: "Ramdev Jayanti, Teja Dashami and Khejarli Shaheed Diwas", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", kind: "public" },
        { date: "2026-10-11", name: "Navratra Sthapana and Maharaja Agrasen Jayanti", kind: "public" },
        { date: "2026-10-19", name: "Durgashtami", kind: "public" },
        { date: "2026-10-20", name: "Vijaya Dashami", kind: "public" },
        { date: "2026-11-08", name: "Deepawali", kind: "public" },
        { date: "2026-11-09", name: "Govardhan Puja", kind: "public" },
        { date: "2026-11-11", name: "Bhai Dooj", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak Jayanti", kind: "public" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
        { date: "2026-01-01", name: "Christian New Year's Day", kind: "restricted" },
        { date: "2026-01-13", name: "Lohri", kind: "restricted" },
        { date: "2026-01-31", name: "Vishwakarma Jayanti", kind: "restricted" },
        { date: "2026-01-31", name: "Swami Ramcharan Jayanti", kind: "restricted" },
        { date: "2026-02-01", name: "Guru Ravidas Jayanti", kind: "restricted" },
        { date: "2026-02-03", name: "Shab-e-Barat", kind: "restricted" },
        { date: "2026-02-12", name: "Maharshi Dayanand Saraswati Jayanti", kind: "restricted" },
        { date: "2026-02-23", name: "Gadge Maharaj Jayanti", kind: "restricted" },
        { date: "2026-03-20", name: "Jumat-ul-Vida", kind: "restricted" },
        { date: "2026-04-14", name: "Vaisakhi", kind: "restricted" },
        { date: "2026-04-14", name: "Sain Jayanti", kind: "restricted" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "restricted" },
        { date: "2026-07-29", name: "Guru Purnima", kind: "restricted" },
        { date: "2026-09-03", name: "Thadri", kind: "restricted" },
        { date: "2026-09-14", name: "Ganesh Chaturthi", kind: "restricted" },
        { date: "2026-09-16", name: "Samvatsari", kind: "restricted" },
        { date: "2026-09-25", name: "Anant Chaturdashi", kind: "restricted" },
        { date: "2026-10-20", name: "Mahanavami", kind: "restricted" },
        { date: "2026-10-29", name: "Karwa Chauth", kind: "restricted" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/rajasthan", agrees: "all 31 public and all 19 optional holidays, and the notification number" },
        { publisher: "TeamLease RegTech", url: "https://teamleaseregtech.com/updates/article/49338/government-of-rajasthan-declaration-of-public-and-optional-holidays-in-rajasthan-for-2026/", agrees: "the 12 dates it names, the notification number and date, and the two optional holidays per employee" },
      ],
    },
  },
  factory: {
    act: "Rajasthan Shops and Commercial Establishments Act, 1958",
    national: 0,
    festival: 0,
    total: 0,
    compulsory: [],
    workRule: "none",
  },
  title: "Rajasthan Holiday List 2027: Factory and Shop Rules",
  description:
    "Rajasthan's 2027 list: 33 public and 20 optional holidays. No state law sets festival holidays for factories or shops; the Shops Act gives a weekly day off.",
  heading: "Holidays in Rajasthan, 2027.",
  lede: "Rajasthan has no law that gives factory or shop workers national and festival holidays; its Shops Act gives one paid weekly holiday. The state's 2027 list closes its offices on 33 holidays, 13 of them on a Saturday or Sunday, and has 20 optional holidays.",
  glance: [
    { label: "Public holidays in 2027", note: "state offices", value: "33", key: true },
    { label: "Optional holidays", note: "any two per employee", value: "20" },
    { label: "Factory and shop holidays by law", note: "national and festival", value: "None" },
    { label: "Weekly holiday", note: "for shop employees, with wages", value: "1 day" },
  ],
  updatedFrom: "Rajasthan's 2027 notification and its Shops and Commercial Establishments Act",
  rules: [
    {
      heading: "Shops and establishments",
      rows: [
        { label: "No festival holidays", text: "The Rajasthan Shops and Commercial Establishments Act, 1958 gives employees no national or festival holidays. Holidays beyond the weekly day off follow the employer's terms, a settlement or an award." },
        { label: "Weekly holiday", text: "Every employee gets at least one whole day off a week, with no cut in wages; a daily-rated employee is still paid for it. The employer fixes the day at the start of the year, tells the Inspector and displays it." },
        { label: "Exemption of June 2026", text: "Since 19 June 2026, registered shops need not close on the weekly day, on condition that each employee gets one paid weekly rest day in rotation and works no more than ten hours a day and 48 a week." },
      ],
    },
    {
      heading: "Factories",
      rows: [
        { label: "No state Act", text: "No Rajasthan Act giving factory workers national and festival holidays was found. Their holidays follow standing orders, settlements or contracts, besides the weekly holiday under the OSH Code." },
      ],
    },
    {
      heading: "The state's list",
      rows: [
        { label: "Who it binds", text: "The yearly list applies to state government offices only. Bank holidays are notified separately by the Finance Department." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Rajasthan's 1958 Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory or shop give in Rajasthan?",
      answer: "No Rajasthan law sets national or festival holidays for factories or shops. The Shops Act gives one paid weekly holiday; other holidays come from the employer's terms, standing orders or a settlement.",
    },
    {
      question: "Do private employers have to follow the state's holiday list?",
      answer: "No. The notification says it applies to state government offices only. Many employers adopt some of its days, such as Republic Day, Independence Day and Gandhi Jayanti, by their own terms.",
    },
    {
      question: "Is Rajasthan's 2027 holiday list out?",
      answer: "Yes. The General Administration Department notified it on 4 December 2026: 33 public holidays, from Guru Gobind Singh Jayanti on 15 January to Christmas, and 20 optional holidays, of which each employee may take two. The 2026 list came on 16 October 2025.",
    },
  ],
  sourceIds: ["rj-hol-2027", "rj-hol-2026", "rj-hol-shops-act-1958", "osh-code-2020"],
  sources: [
    {
      id: "rj-hol-2027",
      title: "Public and optional holidays in Rajasthan for calendar year 2027 (33 public, 20 optional)",
      number: "No. P.6(1)Sa.Pra.Vi./6/2026-5646",
      date: "2026-12-04",
      authority: "General Administration (Group-6) Department, Government of Rajasthan",
      url: "https://gad.rajasthan.gov.in/writereaddata/OrdersCirculars/202612040240009977110Holidayorder-2027.pdf",
    },
    {
      id: "rj-hol-2026",
      title: "Public and optional holidays in Rajasthan for calendar year 2026 (31 public, 19 optional)",
      number: "No. P.6(1)Sa.Pra.Vi./6/2024-4471",
      date: "2025-10-16",
      authority: "General Administration (Group-6) Department, Government of Rajasthan",
      url: "https://gad.rajasthan.gov.in/writereaddata/OrdersCirculars/202510160241503725523NotificationRegardingPublicandRestrictedHolidaysfortheyear2026.pdf",
    },
    {
      id: "rj-hol-shops-act-1958",
      title: "Rajasthan Shops and Commercial Establishments Act, 1958 (section 12: weekly holidays; no national or festival holidays) and the exemption of 19 June 2026 (S.O. 20), on the Labour Department's Acts and Rules page",
      number: "Rajasthan Act 31 of 1958",
      date: "1958-07-24",
      authority: "Labour Department, Government of Rajasthan",
      url: "https://labour.rajasthan.gov.in/ActsAndRules.aspx",
    },
  ],
  hub: { list: "33 holidays, notified 4 Dec 2026", factory: "None set by law; weekly day off" },
  checked: "2026-12-10",
};
