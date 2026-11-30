import type { HolidayStateDetail } from "../types";

/**
 * Odisha, read on 1 Dec 2026 against the Revenue and Disaster Management
 * Department's notification 44027 of 30 Oct 2026 (Annexure I: 29 holidays;
 * Annexure II: 4 optional; Annexure III: festivals falling on a Sunday or
 * second or fourth Saturday, not declared as holidays) and its NI Act list
 * 44019 of the same date (every weekday bank holiday is also an office
 * holiday, so no bank-only rows), the Orissa Industrial Establishments
 * (National and Festival) Holidays Act, 1969 (ss.2(e), 3, 4, 5) and the
 * Rules, 1972 (rr.3 to 9). Annexure I misspells "Maha Shvaratri"; shown
 * as Maha Shivaratri. Left out: a polling-day holiday
 * (s.3(2) not in the copy read).
 */
export const holidayState: HolidayStateDetail = {
  slug: "odisha",
  name: "Odisha",
  list: {
    sourceId: "od-hol-2027",
    notified: "Revenue and Disaster Management Department notification No. RDM-Reg-MISC-0014-2026-44027, 30 October 2026",
    holidays: [
      { date: "2027-01-14", name: "Makar Sankranti", kind: "public" },
      { date: "2027-01-15", name: "Guru Gobind Singh's Birthday", kind: "restricted" },
      { date: "2027-01-26", name: "Republic Day", kind: "public" },
      { date: "2027-02-11", name: "Basanta Panchami", kind: "public" },
      { date: "2027-03-06", name: "Maha Shivaratri", kind: "public" },
      { date: "2027-03-10", name: "Id-ul-Fitre", kind: "public" },
      { date: "2027-03-22", name: "Dola Purnima", kind: "public" },
      { date: "2027-03-23", name: "Holi", kind: "public" },
      { date: "2027-03-26", name: "Good Friday", kind: "public" },
      { date: "2027-04-01", name: "Utkal Divas", kind: "public" },
      { date: "2027-04-14", name: "Dr. B. R. Ambedkar Jayanti / Maha Visuva Sankranti", kind: "public" },
      { date: "2027-04-15", name: "Shree Rama Navami", kind: "public" },
      { date: "2027-05-17", name: "Id-ul-Zuha", kind: "public" },
      { date: "2027-05-20", name: "Budhadev Jayanti / Baisakha Purnima / Birthday of Pt. Raghunath Murmu", kind: "public" },
      { date: "2027-06-04", name: "Sabitri Amabasya", kind: "public" },
      { date: "2027-06-14", name: "Pahili Raja", kind: "public" },
      { date: "2027-06-15", name: "Raja Sankranti", kind: "public" },
      { date: "2027-06-16", name: "Muharram", kind: "public" },
      { date: "2027-07-05", name: "Rath Yatra", kind: "public" },
      { date: "2027-07-13", name: "Bahuda Yatra", kind: "restricted" },
      { date: "2027-08-17", name: "Jhulana Purnima", kind: "public" },
      { date: "2027-08-20", name: "Foundation Day of Bramho Samaj", kind: "restricted" },
      { date: "2027-08-24", name: "Janmasthami", kind: "public" },
      { date: "2027-09-04", name: "Ganesh Puja", kind: "public" },
      { date: "2027-09-06", name: "Day following Nuakhai", kind: "public" },
      { date: "2027-09-30", name: "Mahalaya", kind: "public" },
      { date: "2027-10-02", name: "Gandhi Jayanti", kind: "public" },
      { date: "2027-10-06", name: "Maha Saptami", kind: "public" },
      { date: "2027-10-07", name: "Maha Asthami", kind: "public" },
      { date: "2027-10-08", name: "Maha Navami", kind: "public" },
      { date: "2027-10-15", name: "Kumar Purnima", kind: "public" },
      { date: "2027-10-29", name: "Diwali", kind: "public" },
      { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
    ],
    restrictedNote: "A state government employee may take one of the four optional holidays (Annexure II).",
  },
  factory: {
    act: "Orissa Industrial Establishments (National and Festival) Holidays Act, 1969",
    national: 4,
    festival: 4,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Odisha Holiday List 2027: Holidays, Factory Rules",
  description:
    "Odisha's 2027 holiday list: 29 public holidays and 4 optional ones. Factories and shops give 8 paid holidays a year, with festivals approved by the Inspector.",
  heading: "Holidays in Odisha, 2027.",
  lede: "The state's 2027 list has 29 public holidays and 4 optional ones. Factories and shops give 8 paid holidays a year: the 4 national days and 4 festivals the Inspector approves.",
  glance: [
    { label: "Public holidays in 2027", note: "and 4 optional", value: "29" },
    { label: "Factory and shop holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Festival list to the Inspector", note: "Form I", value: "By 30 Nov" },
    { label: "Working one", note: "or wages and a day off within 6 months", value: "Twice the wages" },
  ],
  updatedFrom: "Odisha's notification and its Holidays Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and four festivals." },
        { label: "Who picks the festivals", text: "The employer sends the Inspector its list of festivals in Form I before the end of November for the next year, or within 30 days of starting. The Inspector sends it to the registered union, which has 10 days to object, or has it put up on the notice board for the workers, and then approves it." },
        { label: "Display", text: "Before 31 December, put up the next year's holidays in Form IV, in the language most of the workers understand." },
        { label: "Return and muster roll", text: "File the annual return in Form V before 31 January for the year just ended, and keep a muster roll in Form VI." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Same Act", text: "The 1969 Act covers establishments under the Odisha Shops and Commercial Establishments Act, 1956 as well as factories, so shops give the same 8 holidays." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every one of the 8 holidays is paid. Workers paid by the day or by the piece get the daily average of the previous month, and only if they have been on the rolls for the month before the holiday." },
        { label: "On leave", text: "A worker already on paid leave gets no separate holiday wage." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a substitute paid holiday within six months." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Odisha's 1969 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many public holidays are there in Odisha in 2027?",
      answer: "29, with 4 optional holidays of which an employee may take one. Six more days, Independence Day among them, fall on a Sunday or a second or fourth Saturday and are not declared separately. Banks follow their own list under the Negotiable Instruments Act, notified the same day.",
    },
    {
      question: "How many holidays must a factory give in Odisha?",
      answer: "Eight a year, all paid: 26 January, 1 May, 15 August, 2 October and four festivals the Inspector approves. The employer sends the festival list before the end of November.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a substitute paid holiday within six months.",
    },
  ],
  sourceIds: ["od-hol-2027", "od-hol-bank-2027", "od-hol-act-1969", "od-hol-rules-1972", "osh-code-2020"],
  sources: [
    {
      id: "od-hol-2027",
      title: "List of holidays for State Government offices and Revenue and Magisterial Courts (Executive) for 2027, with optional holidays (Annexures I to III)",
      number: "RDM-Reg-MISC-0014-2026-44027",
      date: "2026-10-30",
      authority: "Revenue and Disaster Management Department, Government of Odisha",
      url: "https://revenue.odisha.gov.in/sites/default/files/2026-10/44027_1.pdf",
    },
    {
      id: "od-hol-bank-2027",
      title: "Holidays for banks under section 25 of the Negotiable Instruments Act, 1881, for 2027",
      number: "RDM-Reg-MISC-0014-2026-44019",
      date: "2026-10-30",
      authority: "Revenue and Disaster Management Department, Government of Odisha",
      url: "https://revenue.odisha.gov.in/sites/default/files/2026-10/44019_1.pdf",
    },
    {
      id: "od-hol-act-1969",
      title: "Orissa Industrial Establishments (National and Festival) Holidays Act, 1969 (section 2(e): industrial establishment; section 3: holidays; section 5: wages)",
      number: "Orissa Act XXII of 1969",
      date: "1969-12-08",
      authority: "Labour Directorate, Government of Odisha",
      url: "https://labourdirectorate.odisha.gov.in/sites/default/files/2022-03/The%20OIE%20%28N%26F%29%20Holidays%20Act%2C%201969.pdf",
    },
    {
      id: "od-hol-rules-1972",
      title: "Orissa Industrial Establishments (National and Festival) Holidays Rules, 1972 (rules 3 to 9: festival list, approval, display, annual return, muster roll)",
      number: "Notification of 23 February 1973",
      date: "1973-02-23",
      authority: "Labour Directorate, Government of Odisha",
      url: "https://labourdirectorate.odisha.gov.in/sites/default/files/2022-03/The%20OIE%20%28N%26F%29%20Holidays%20Rules%2C%201972.pdf",
    },
  ],
  hub: { list: "29 holidays, notified 30 Oct 2026", factory: "8 a year: 4 national, 4 festival" },
  checked: "2026-12-01",
};
