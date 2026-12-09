import type { HolidayStateDetail } from "../types";

/**
 * Kerala, read on 2 Dec 2026 against the Kerala Industrial Establishments
 * (National and Festival Holidays) Act, 1958 as amended by Acts 8 of 1969,
 * 35 of 1979 and 24 of 1990 (ss.2(e), 3, 4, 4A, 5, 8 and 10), in the Labour
 * Commissionerate's consolidated copy (the file is dated 20 July 2012; its
 * date stands in for the Act's, which the copy does not print). Section
 * 5(2) gives twice the wages and a substituted holiday, both.
 *
 * The 2026 list is G.O.(P) No. 14/2025/GAD (public offices) with G.O.(P)
 * No. 15/2025/GAD (Negotiable Instruments Act days), both of 31 Oct 2025,
 * in the General Administration Department's copy of Kerala Gazette
 * Extraordinary Nos. 3845 and 3846; the holidays are the public-offices
 * list, with 1 April from the NI Act list, which closes banks only. The
 * 2026 changes in restrictedNote are as TeamLease reports them (no
 * government copy found); left out, as no order number was found: a
 * revised Bakrid order making both 27 and 28 May holidays (Kerala Kaumudi,
 * 24 May 2026).
 *
 * Left out: the 2027 list. The state portal links it (document.kerala.gov.in,
 * notification of 19 Nov 2026 by its file name), but that host answers
 * automated requests with a browser check, so it was not read; secondaries
 * give its G.O. as 20/2026/GAD of 18 Sep 2026 or 22/2026/GAD of 1 Oct 2026.
 * Also left out: the 1959 Rules (no official copy found), and Bill No. 52
 * of the Fourteenth Kerala Legislative Assembly (2017), which would extend
 * the national holidays to every establishment, as no record that it was
 * enacted was found.
 */
export const holidayState: HolidayStateDetail = {
  slug: "kerala",
  name: "Kerala",
  lists: {
    2026: {
      sourceId: "kl-hol-2026",
      notified: "G.O.(P) No. 14/2025/GAD and G.O.(P) No. 15/2025/GAD, General Administration (Co-ordination) Department, 31 October 2025",
      restrictedNote:
        "Three restricted holidays, each for employees of one community. Mahasivarathri, Easter and Deepavali fall on Sundays and add no day off. 4 March is a holiday for Kerala's offices in New Delhi only (Holi). Id-ul-Fitr, Bakrid, Muharram and Milad-i-Sherif depend on the moon. Later orders made 9 April, polling day, a public and NI Act holiday (G.O.(Rt) No. 1462/2026/GAD) and moved Muharram to 26 June (No. 3160/2026/GAD, 23 June 2026).",
      holidays: [
        { date: "2026-01-02", name: "Mannam Jayanthi", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-15", name: "Mahasivarathri (Sunday)", kind: "public" },
        { date: "2026-03-04", name: "Ayya Vaikunda Swami Jayanthi (Nadar community)", kind: "restricted" },
        { date: "2026-03-20", name: "Id-ul-Fitr (Ramzan)", kind: "public" },
        { date: "2026-04-01", name: "Annual closing of accounts of commercial and co-operative banks (banks only)", kind: "bank" },
        { date: "2026-04-02", name: "Maundy Thursday", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-05", name: "Easter (Sunday)", kind: "public" },
        { date: "2026-04-14", name: "Dr B. R. Ambedkar Jayanthi", kind: "public" },
        { date: "2026-04-15", name: "Vishu", kind: "public" },
        { date: "2026-05-01", name: "May Day", kind: "public" },
        { date: "2026-05-27", name: "Id-ul-Ad'ha (Bakrid)", kind: "public" },
        { date: "2026-06-25", name: "Muharram", kind: "public" },
        { date: "2026-08-12", name: "Karkadaka Vavu", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-25", name: "First Onam / Milad-i-Sherif", kind: "public" },
        { date: "2026-08-26", name: "Thiruvonam", kind: "public" },
        { date: "2026-08-27", name: "Third Onam", kind: "public" },
        { date: "2026-08-28", name: "Fourth Onam / Sree Narayana Guru Jayanthi / Ayyankali Jayanthi", kind: "public" },
        { date: "2026-08-28", name: "Avani Avittom (Brahmin community)", kind: "restricted" },
        { date: "2026-09-04", name: "Sreekrishna Jayanthi", kind: "public" },
        { date: "2026-09-17", name: "Vishwakarma Day (Vishwakarma community)", kind: "restricted" },
        { date: "2026-09-21", name: "Sree Narayana Guru Samadhi Day", kind: "public" },
        { date: "2026-10-02", name: "Gandhi Jayanthi", kind: "public" },
        { date: "2026-10-20", name: "Mahanavami", kind: "public" },
        { date: "2026-10-21", name: "Vijayadasami", kind: "public" },
        { date: "2026-11-08", name: "Deepavali (Sunday)", kind: "public" },
        { date: "2026-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "Onmanorama", url: "https://www.onmanorama.com/news/kerala/2025/10/29/kerala-public-holidays-2026-full-list.html", date: "2025-10-29", agrees: "all 22 holidays, the 3 on Sundays, the 3 restricted and 1 April for banks" },
        { publisher: "Goodreturns", url: "https://www.goodreturns.in/news/kerala-government-holidays-in-2026-check-full-list-here-from-vishu-to-onam-1477246.html", date: "2025-12-21", agrees: "all 22 holidays, the 3 on Sundays, the 3 restricted and 1 April for banks" },
      ],
    },
  },
  expected: {
    lastNotified: "31 October 2025",
    note: "Kerala notified its 2026 list on 31 October 2025. Its 2027 list has been notified and will be added here once read from the Gazette.",
  },
  factory: {
    act: "Kerala Industrial Establishments (National and Festival Holidays) Act, 1958",
    national: 4,
    festival: 9,
    total: 13,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-and-substitute",
  },
  title: "Kerala Holiday List 2027: Factory and Shop Rules",
  description:
    "Kerala factories and establishments of 20 or more workers give 13 paid holidays a year: 4 national, 9 festival. Working one earns twice the wages and a day off.",
  heading: "Holidays in Kerala, 2027.",
  lede: "Factories, plantations and establishments with 20 or more workers give 13 paid holidays a year: 26 January, 1 May, 15 August, 2 October and nine festivals. A worker called in on one gets twice the wages and another day off as well.",
  glance: [
    { label: "Factory and shop holidays", note: "a year, with wages", value: "13", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Festival holidays", note: "fixed by the Inspector", value: "9" },
    { label: "Working one", note: "and a substituted holiday", value: "Twice the wages" },
  ],
  updatedFrom: "Kerala's Holidays Act and the 2026 Gazette notifications",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Thirteen paid holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and nine festival holidays." },
        { label: "Who picks the festivals", text: "The Inspector specifies the nine festivals for each establishment, in consultation with the employer and the employees." },
        { label: "Starting mid-year", text: "An establishment that starts work after the year has begun gives festival holidays the Inspector fixes for the rest of the year: at least one for every three months or part of one left." },
        { label: "Display", text: "Display a statement of the year's holidays in the establishment." },
        { label: "Calling workers in", text: "The employer can require a worker to work on a holiday by written notice served on the worker. A copy goes to the Inspector and another on the notice board, at least 24 hours before the holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Who is covered", text: "The Act covers any establishment, industrial, commercial or otherwise, where 20 or more people work or worked on any day in the last 12 months, as well as every factory and plantation. Shops and offices of that size give the same 13 holidays." },
        { label: "Not covered", text: "Managers, employees whose work involves travelling, establishments under the central government, the Reserve Bank or a railway, and mines and oil fields." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every holiday is paid, including one that falls during a strike or an illegal lock-out. During a lay-off the worker gets half the basic wage and dearness allowance; a worker who joins an illegal strike gets nothing for holidays in it." },
        { label: "Working a holiday", text: "Twice the wages and a substituted holiday on another day, both." },
        { label: "Daily and piece-rated workers", text: "Paid at the daily average of their wages over the 30 working days before the holiday, twice that for working it, with a paid substituted holiday." },
        { label: "Service needed", text: "For festival holidays, daily and piece-rated workers need 30 days' service in the 90 days before. Weekly offs and leave count. The four national holidays are paid from the first day." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Kerala's 1958 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Kerala?",
      answer: "Thirteen paid holidays a year: 26 January, 1 May, 15 August, 2 October and nine festivals the Inspector specifies after consulting the employer and the workers. The same applies to any establishment with 20 or more workers.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "The worker gets twice the wages and a substituted holiday on another day. Kerala gives both; in many states the worker chooses one. The employer serves written notice at least 24 hours before and sends a copy to the Inspector.",
    },
    {
      question: "How many public holidays did Kerala have in 2026?",
      answer: "22 on working days and Saturdays, under G.O.(P) No. 14/2025/GAD of 31 October 2025, with three more on Sundays and three restricted holidays. The list closes government offices; private establishments follow the Holidays Act. The 2027 list has been notified and will be added here.",
    },
  ],
  sourceIds: ["kl-hol-act-1958", "kl-hol-2026", "osh-code-2020"],
  sources: [
    {
      id: "kl-hol-act-1958",
      title: "Kerala Industrial Establishments (National and Festival Holidays) Act, 1958, as amended up to Act 24 of 1990 (section 3: thirteen holidays; section 4A: notice to work; section 5: wages, and twice the wages and a substituted holiday for working one)",
      number: "Kerala Act 47 of 1958",
      date: "2012-07-20",
      authority: "Labour Commissionerate, Government of Kerala",
      url: "https://lc.kerala.gov.in/images/pdf/kienfh.pdf",
    },
    {
      id: "kl-hol-2026",
      title: "Public holidays to the public offices under the Government of Kerala, and public holidays under the Negotiable Instruments Act, for 2026 (Kerala Gazette Extraordinary Nos. 3845 and 3846)",
      number: "G.O.(P) No. 14/2025/GAD and G.O.(P) No. 15/2025/GAD",
      date: "2025-10-31",
      authority: "General Administration (Co-ordination) Department, Government of Kerala",
      url: "https://gad.kerala.gov.in/sites/default/files/inline-files/public-holidays-2026_0.pdf",
    },
  ],
  hub: { list: "Notified; not here yet", factory: "13 a year: 4 national, 9 festival" },
  checked: "2026-12-09",
};
