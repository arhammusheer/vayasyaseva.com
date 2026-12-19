import type { HolidayStateDetail } from "../types";

/**
 * Kerala, read on 2 Dec 2026 against the Kerala Industrial Establishments
 * (National and Festival Holidays) Act, 1958 as amended by Acts 8 of 1969,
 * 35 of 1979 and 24 of 1990 (ss.2(e), 3, 4, 4A, 5, 8 and 10), in the Labour
 * Commissionerate's consolidated copy (the file is dated 20 July 2012; its
 * date stands in for the Act's, which the copy does not print). Section
 * 5(2) gives twice the wages and a substituted holiday, both.
 *
 * The 2027 list is two orders of the Government of Keralam, as the orders
 * now style the state (the page keeps "Kerala"), both in the Kerala Gazette
 * Extraordinary of 18 Oct 2026: No. 2800, G.O.(P) No. 22/2026/GAD of
 * 1 Oct 2026, public holidays for public offices (21 on working days and
 * Saturdays; 7 more on Sundays or second Saturdays, listed with "(Sunday)"
 * or "(second Saturday)"; 3 restricted community holidays), and No. 2801,
 * G.O.(P) No. 20/2026/GAD of 18 Sep 2026, Negotiable Instruments Act
 * holidays (18 days, 1 April among them; the same 7 on Sundays and second
 * Saturdays). Read on 19 Dec 2026 from the signed Gazettes on the Kerala
 * e-Gazette (compose.kerala.gov.in, Extraordinary Gazettes of 18 Oct 2026,
 * file ids 51753 and 51754; digital signature valid), text layer checked
 * against the page image; every printed weekday agrees with its date. The
 * e-Gazette's download link opens only inside a site session (a fresh visit
 * lands on its home page), so the source links hrinformative's copy of the
 * same two Gazettes, whose text is identical. The state portal's link
 * (document.kerala.gov.in, notification of 19 Nov 2026 by its file name) sits
 * behind a browser check and was not read; gad.kerala.gov.in had only the
 * 2026 list. The holidays are the public-offices list, with 1 April from the
 * NI Act list, which closes banks only; the NI Act list leaves out Muharram,
 * Karkadaka Vavu, Third Onam and Fourth Onam, on which banks open. Left out
 * as a row: 23 Mar 2027 (Holi), a holiday for the state's offices and public
 * sector undertakings in New Delhi only (in restrictedNote). Every row
 * agrees with Asianet News (21 Oct 2026) and Sarkari Jobs (13 Dec 2026);
 * the NI Act days also with TeamLease RegTech (26 Oct 2026).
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
 * Left out: the 1959 Rules (no official copy found), and Bill No. 52
 * of the Fourteenth Kerala Legislative Assembly (2017), which would extend
 * the national holidays to every establishment, as no record that it was
 * enacted was found.
 */
export const holidayState: HolidayStateDetail = {
  slug: "kerala",
  name: "Kerala",
  lists: {
    2027: {
      sourceId: "kl-hol-2027",
      notified: "G.O.(P) No. 22/2026/GAD, 1 October 2026, and G.O.(P) No. 20/2026/GAD, 18 September 2026, General Administration (Co-ordination) Department, Government of Keralam",
      restrictedNote:
        "Three restricted holidays, each for employees of one community. Seven festivals fall on a Sunday or a second Saturday and add no day off. 23 March is a holiday for Kerala's offices and public sector undertakings in New Delhi only (Holi). Id-ul-Fitr, Bakrid and Muharram depend on the moon. The Negotiable Instruments Act list for banks adds 1 April and leaves out Muharram, Karkadaka Vavu, Third Onam and Fourth Onam.",
      holidays: [
        { date: "2027-01-02", name: "Mannam Jayanthi", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-04", name: "Ayya Vaikunda Swami Jayanthi (Nadar community)", kind: "restricted" },
        { date: "2027-03-06", name: "Maha Sivarathri", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr (Ramzan)", kind: "public" },
        { date: "2027-03-25", name: "Maundy Thursday", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-03-28", name: "Easter (Sunday)", kind: "public" },
        { date: "2027-04-01", name: "Annual closing of accounts of commercial and co-operative banks (banks only)", kind: "bank" },
        { date: "2027-04-14", name: "Dr B. R. Ambedkar Jayanthi", kind: "public" },
        { date: "2027-04-15", name: "Vishu", kind: "public" },
        { date: "2027-05-01", name: "May Day", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Ad'ha (Bakrid)", kind: "public" },
        { date: "2027-06-15", name: "Muharram", kind: "public" },
        { date: "2027-08-02", name: "Karkadaka Vavu", kind: "public" },
        { date: "2027-08-14", name: "Milad-i-Sherif (second Saturday)", kind: "public" },
        { date: "2027-08-15", name: "Independence Day (Sunday)", kind: "public" },
        { date: "2027-08-17", name: "Avani Avittam (Brahmin community)", kind: "restricted" },
        { date: "2027-08-24", name: "Sreekrishna Jayanthi", kind: "public" },
        { date: "2027-08-28", name: "Ayyan Kali Jayanthi", kind: "public" },
        { date: "2027-09-11", name: "First Onam (second Saturday)", kind: "public" },
        { date: "2027-09-12", name: "Thiruvonam (Sunday)", kind: "public" },
        { date: "2027-09-13", name: "Third Onam", kind: "public" },
        { date: "2027-09-14", name: "Fourth Onam", kind: "public" },
        { date: "2027-09-15", name: "Sree Narayana Guru Jayanthi", kind: "public" },
        { date: "2027-09-17", name: "Vishwakarma Day (Vishwakarma community)", kind: "restricted" },
        { date: "2027-09-22", name: "Sree Narayana Guru Samadhi", kind: "public" },
        { date: "2027-10-02", name: "Gandhi Jayanthi", kind: "public" },
        { date: "2027-10-09", name: "Mahanavami (second Saturday)", kind: "public" },
        { date: "2027-10-10", name: "Vijayadasami (Sunday)", kind: "public" },
        { date: "2027-10-28", name: "Deepavali", kind: "public" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
      ],
      secondary: [
        { publisher: "Asianet News", url: "https://www.asianetnews.com/kerala-news/number-of-public-holidays-next-year-will-be-21-complete-holiday-list-of-2027-articleshow-tvzh14o", date: "2026-10-21", agrees: "all 21 holidays, the 7 on Sundays and second Saturdays and the 3 restricted" },
        { publisher: "Sarkari Jobs", url: "https://www.sarkarijobs.com/government-holidays/india-2027/kerala/", date: "2026-12-13", agrees: "all 21 holidays, the 7 on Sundays and second Saturdays, the 3 restricted and 1 April for banks" },
        { publisher: "TeamLease RegTech", url: "https://teamleaseregtech.com/updates/article/60696/government-of-kerala-public-holidays-under-the-negotiable-instruments-/", date: "2026-10-26", agrees: "all 18 Negotiable Instruments Act holidays, 1 April among them, and the 7 on Sundays and second Saturdays" },
      ],
    },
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
  factory: {
    act: "Kerala Industrial Establishments (National and Festival Holidays) Act, 1958",
    national: 4,
    festival: 9,
    total: 13,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-and-substitute",
  },
  title: "Kerala Holiday List 2027: 21 Holidays, Factories",
  description:
    "Kerala's 2027 list: 21 public holidays and 3 restricted. Factories and establishments of 20 or more workers give 13 paid holidays: 4 national and 9 festival.",
  heading: "Holidays in Kerala, 2027.",
  lede: "The state's 2027 list closes its offices on 21 public holidays, with seven more festivals on a Sunday or second Saturday and three restricted holidays. Factories, plantations and establishments with 20 or more workers follow a different rule: 13 paid holidays a year, the 4 national days and nine festivals, and twice the wages and another day off for working one.",
  glance: [
    { label: "Public holidays in 2027", note: "state offices, and 3 restricted", value: "21", key: true },
    { label: "Factory and shop holidays", note: "a year, with wages", value: "13" },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Working one", note: "and a substituted holiday", value: "Twice the wages" },
  ],
  updatedFrom: "Kerala's 2027 and 2026 Gazette notifications and its Holidays Act",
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
      question: "How many government holidays are there in Kerala in 2027?",
      answer: "21 public holidays on working days and Saturdays, under G.O.(P) No. 22/2026/GAD of 1 October 2026, with seven more festivals on a Sunday or a second Saturday and three restricted holidays for employees of particular communities. Banks follow a separate list under the Negotiable Instruments Act (G.O.(P) No. 20/2026/GAD), which adds 1 April and leaves out four office holidays. The list closes government offices; private establishments follow the Holidays Act.",
    },
  ],
  sourceIds: ["kl-hol-act-1958", "kl-hol-2027", "kl-hol-2026", "osh-code-2020"],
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
      id: "kl-hol-2027",
      title: "Public Holiday to the Public Offices under the Government of Keralam during the Calendar year 2027, and Public Holidays under Negotiable Instruments Act in Keralam for the Calendar Year 2027 (Kerala Gazette Extraordinary Nos. 2800 and 2801, 18 October 2026: the signed Gazettes as hrinformative published them; the Kerala e-Gazette holds the same files, but its download link opens only inside a site session)",
      number: "G.O.(P) No. 22/2026/GAD and G.O.(P) No. 20/2026/GAD",
      date: "2026-10-01",
      authority: "General Administration (Co-ordination) Department, Government of Kerala",
      url: "https://hrinformative.com/wp-content/uploads/2026/11/Keralam-State-Holidays-List-2027-Notification.pdf",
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
  hub: { list: "21 holidays, notified 1 Oct 2026", factory: "13 a year: 4 national, 9 festival" },
  checked: "2026-12-19",
};
