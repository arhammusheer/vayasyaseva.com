import type { HolidayStateDetail } from "../types";

/**
 * Tamil Nadu, read on 1 Dec 2026 against G.O.(Ms.) No. 613 of 6 Oct 2026
 * (the 2027 list, scanned; every row checked against the page image), the
 * Director of Industrial Safety and Health's citizen charter (ss.3 and 5 of
 * the 1958 Act, Forms I, II, IV and V-A) and G.O. Ms. No. 21 of 2019 (the
 * Act's present name). Left out: the deadline for Form I (not found), the
 * 30-day service rule for festival pay (seen only in a secondary copy of
 * s.5) and the 2027 restricted holidays (a separate G.O., not found).
 */
export const holidayState: HolidayStateDetail = {
  slug: "tamil-nadu",
  name: "Tamil Nadu",
  list: {
    sourceId: "tn-hol-2027",
    notified: "G.O.(Ms.) No. 613, Public (Miscellaneous) Department, 6 October 2026",
    holidays: [
      { date: "2027-01-01", name: "New Year's Day", kind: "public" },
      { date: "2027-01-15", name: "Pongal", kind: "public" },
      { date: "2027-01-16", name: "Thiruvalluvar Day", kind: "public" },
      { date: "2027-01-17", name: "Uzhavar Thirunal", kind: "public" },
      { date: "2027-01-22", name: "Thai Poosam", kind: "public" },
      { date: "2027-01-26", name: "Republic Day", kind: "public" },
      { date: "2027-03-10", name: "Ramzan (Idu'l Fitr)", kind: "public" },
      { date: "2027-03-26", name: "Good Friday", kind: "public" },
      { date: "2027-04-01", name: "Annual closing of Accounts for Commercial Banks & Co-operative Banks", kind: "bank" },
      { date: "2027-04-07", name: "Telugu New Year's Day", kind: "public" },
      { date: "2027-04-14", name: "Tamil New Year's Day / Dr. B.R. Ambedkar's Birthday", kind: "public" },
      { date: "2027-04-19", name: "Mahaveer Jayanthi", kind: "public" },
      { date: "2027-05-01", name: "May Day", kind: "public" },
      { date: "2027-05-17", name: "Bakrid (Idul Zuha)", kind: "public" },
      { date: "2027-06-15", name: "Muharram (Yaom-E-Shahadath)", kind: "public" },
      { date: "2027-08-15", name: "Independence Day", kind: "public" },
      { date: "2027-08-15", name: "Milad-un-Nabi (Prophet's Birthday)", kind: "public" },
      { date: "2027-08-25", name: "Krishna Jayanthi", kind: "public" },
      { date: "2027-09-04", name: "Vinayakar Chathurthi", kind: "public" },
      { date: "2027-10-02", name: "Gandhi Jayanthi", kind: "public" },
      { date: "2027-10-08", name: "Ayutha Pooja", kind: "public" },
      { date: "2027-10-09", name: "Vijaya Dasami", kind: "public" },
      { date: "2027-10-28", name: "Deepavali", kind: "public" },
      { date: "2027-12-25", name: "Christmas", kind: "public" },
    ],
  },
  factory: {
    act: "Tamil Nadu Industrial Establishments (National, Festival and Special Holidays) Act, 1958",
    national: 4,
    festival: 5,
    total: 9,
    compulsory: ["26 January", "1 May", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Tamil Nadu Holiday List 2027: Holidays, Factory Rules",
  description:
    "Tamil Nadu's 2027 holiday list: 24 days in G.O. 613, 1 April for banks only. Factories and shops give 9 paid holidays a year: 4 national and 5 festival days.",
  heading: "Holidays in Tamil Nadu, 2027.",
  lede: "The government's 2027 list has 24 days, one of them, 1 April, for banks only. Factories and shops give 9 paid holidays a year: the 4 national days and 5 festivals fixed for each establishment.",
  glance: [
    { label: "Days in the 2027 list", note: "1 April for banks only", value: "24" },
    { label: "Factory and shop holidays", note: "a year, with wages", value: "9", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 2 Oct", value: "4" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Tamil Nadu's G.O. and its Holidays Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Nine paid holidays a calendar year: 26 January, 1 May, 15 August and 2 October, and five festivals." },
        { label: "Who picks the festivals", text: "The employer proposes five festivals to the Inspector in Form I and puts up a Form II notice for the workers. Workers or their union can send objections to the Inspector within 15 days, and the Inspector specifies the festivals." },
        { label: "Changing them", text: "The employer, or the workers, propose a change to the Inspector in Form IV." },
        { label: "The Inspector", text: "For factories, the Directorate of Industrial Safety and Health; workers denied a holiday can complain to its Deputy or Joint Director." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Same Act", text: "The 1958 Act covers shops and establishments as well as factories, with the same 9 holidays. For shops, the Labour Department's inspectors deal with it." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every one of the 9 holidays is paid. Workers paid by the day or by the piece get their daily average wage." },
        { label: "Working a holiday", text: "The employer gives the worker notice in Form V-A. The worker chooses twice the wages, or the day's wages and a substitute paid holiday on one of the three days before or after." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Tamil Nadu's 1958 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many public holidays are there in Tamil Nadu in 2027?",
      answer: "24 days in G.O. 613: 23 for state government offices and banks, and 1 April for banks only. Independence Day and Milad-un-Nabi share Sunday 15 August. State offices are also closed every Saturday and Sunday in 2027.",
    },
    {
      question: "How many holidays must a factory give in Tamil Nadu?",
      answer: "Nine a year, all paid: 26 January, 1 May, 15 August, 2 October and five festivals specified by the Inspector for that factory. Shops and establishments give the same nine.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a substitute paid holiday on one of the three days before or after. The employer gives notice in Form V-A first.",
    },
  ],
  sourceIds: ["tn-hol-2027", "tn-hol-dish-charter", "tn-hol-rules-2019", "osh-code-2020"],
  sources: [
    {
      id: "tn-hol-2027",
      title: "Public holidays under the Negotiable Instruments Act, 1881 for State Government offices and all commercial and co-operative banks in Tamil Nadu for 2027",
      number: "G.O.(Ms.) No. 613, Public (Miscellaneous) Department",
      date: "2026-10-06",
      authority: "Government of Tamil Nadu, Public (Miscellaneous) Department",
      url: "https://cms.tn.gov.in/cms_migrated/document/GO/public_e_613_2026.pdf",
    },
    {
      id: "tn-hol-dish-charter",
      title: "Directorate of Industrial Safety and Health: citizen charter (Tamil Nadu Industrial Establishments (National and Festival Holidays) Act, 1958: sections 3 and 5, Forms I, II, IV and V-A)",
      number: "Citizen charter",
      date: "2015-08-25",
      authority: "Directorate of Industrial Safety and Health, Government of Tamil Nadu",
      url: "https://dish.tn.gov.in/assets/pdf/Citizen%20Charter%20DISH.pdf",
    },
    {
      id: "tn-hol-rules-2019",
      title: "Amendments to the Tamil Nadu Industrial Establishments (National and Festival Holidays) Rules, 1959, made under the Tamil Nadu Industrial Establishments (National, Festival and Special Holidays) Act, 1958 (Tamil Nadu Government Gazette No. 11, Part III, Section 1(a))",
      number: "G.O. Ms. No. 21, Labour and Employment (J-1); SRO A-11/2019",
      date: "2019-02-21",
      authority: "Labour and Employment Department, Government of Tamil Nadu",
      url: "https://stationeryprinting.tn.gov.in/gazette/2019/11_III_1a.pdf",
    },
  ],
  hub: { list: "24 holidays, notified 6 Oct 2026", factory: "9 a year: 4 national, 5 festival" },
  checked: "2026-12-01",
};
