import type { HolidayStateDetail } from "../types";

/**
 * Uttar Pradesh, read on 1 Dec 2026 against the U.P. Industrial
 * Establishments (National Holidays) Rules, 1965 (rr.3 to 5, Forms I and II)
 * and the U.P. Dookan Aur Vanijya Adhishthan Niyamavali, 1963 (rule 5 as
 * substituted on 28 Nov 1995: eight public holidays), both in the Labour
 * Department's copies. The Act of 1961 (s.3: three national holidays; its
 * proviso: twice the wages, or wages and a substitute holiday in the next
 * month) is cited from India Code.
 *
 * The 2027 list (G.A.D. No. 705/तीन-2026-39(2)/2016, 17 Nov 2026) was seen
 * only as a scan hosted by a newspaper; shasanadesh.up.gov.in needs a
 * captcha and up.gov.in still carries 2026. Its dates are left out until the
 * government's own copy is found.
 *
 * Left out: rule 50(11) of the UP OSH Rules, 2026 (the State may notify
 * eight paid holidays), as no notification under it was found.
 */
export const holidayState: HolidayStateDetail = {
  slug: "uttar-pradesh",
  name: "Uttar Pradesh",
  expected: {
    lastYear: 2027,
    lastNotified: "17 November 2026",
    note: "Uttar Pradesh notified its 2027 list on 17 November 2026 (G.A.D. No. 705); the dates will appear here from the government's own copy.",
  },
  factory: {
    act: "UP Industrial Establishments (National Holidays) Act, 1961",
    national: 3,
    festival: 0,
    total: 3,
    compulsory: ["26 January", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Uttar Pradesh Holidays 2027: Factory and Shop Rules",
  description:
    "Uttar Pradesh factories give 3 paid national holidays, 26 Jan, 15 Aug and 2 Oct, and double pay for working one; shops observe 8 public holidays a year.",
  heading: "Holidays in Uttar Pradesh, 2027.",
  lede: "Factories give three paid national holidays a year: 26 January, 15 August and 2 October. Shops and commercial establishments observe eight public holidays. The state notified its 2027 list for its offices on 17 November 2026.",
  glance: [
    { label: "Factory holidays", note: "a year, with wages", value: "3", key: true },
    { label: "Fixed days", note: "Republic Day, Independence Day, Gandhi Jayanti", value: "26 Jan, 15 Aug, 2 Oct" },
    { label: "Shop public holidays", note: "under the Shops Rules", value: "8" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Uttar Pradesh's National Holidays Act and Rules and its Shops Rules",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Three paid national holidays a year: 26 January, 15 August and 2 October. The Act adds no festival holidays." },
        { label: "Calling workers in", text: "Where work is needed on a national holiday, give the workers at least three days' notice and take each worker's choice of pay in writing. Send the Inspector Form I at the same time as the notice." },
        { label: "Register", text: "Keep a register of national holidays in Form II: who had the day off, who worked, and who chose double wages or a substitute holiday." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Eight public holidays", text: "The Shops Rules list eight public holidays for shops and commercial establishments: Republic Day, Holi Parewa, Dr Ambedkar's birthday, Independence Day, Gandhi Jayanti, Diwali Parewa, Kartiki Poornima and Id-ul-Fitr." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each national holiday is paid. A worker paid by the day gets the average of the 12 full working days before it; a piece-rated worker, the average of the six weeks before it." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a paid substitute holiday." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Uttar Pradesh's 1961 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Uttar Pradesh?",
      answer: "Three paid national holidays a year: Republic Day (26 January), Independence Day (15 August) and Gandhi Jayanti (2 October). The 1961 Act sets no festival holidays.",
    },
    {
      question: "What if a worker works on a national holiday?",
      answer: "The worker chooses: twice the day's wages, or the day's wages and a paid substitute holiday. The employer gives three days' notice and tells the Inspector in Form I.",
    },
    {
      question: "Is Uttar Pradesh's 2027 holiday list out?",
      answer: "Yes. The General Administration Department notified it on 17 November 2026 (G.A.D. No. 705). It closes state government offices; the factory and shop holidays above apply whatever the list says.",
    },
  ],
  sourceIds: ["up-hol-act-1961", "up-hol-rules-1965", "up-hol-shops-rules-1963", "osh-code-2020"],
  sources: [
    {
      id: "up-hol-act-1961",
      title: "U.P. Industrial Establishments (National Holidays) Act, 1961 (section 3: three national holidays with wages; twice the wages, or wages and a substitute holiday, for working one)",
      number: "U.P. Act XVIII of 1961",
      date: "1961-08-11",
      authority: "Government of Uttar Pradesh (India Code)",
      url: "https://www.indiacode.nic.in/bitstream/123456789/17127/3/english_18_of_1961.pdf",
    },
    {
      id: "up-hol-rules-1965",
      title: "U.P. Industrial Establishments (National Holidays) Rules, 1965 (rule 3: daily average wage; rule 4: notice and Form I; rule 5: register in Form II)",
      number: "Notification No. 5227 (ST)/XXXVI-A-1036 (ST)-63",
      date: "1965-09-30",
      authority: "Labour Department, Government of Uttar Pradesh",
      url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2025/04/20250414584549547.pdf",
    },
    {
      id: "up-hol-shops-rules-1963",
      title: "U.P. Dookan Aur Vanijya Adhishthan Niyamavali, 1963 (rule 5, as substituted on 28 November 1995: eight public holidays)",
      number: "Notification No. 2084 (LL)/XXXVI-B-489(LL)-1962",
      date: "1963-05-01",
      authority: "Labour Department, Government of Uttar Pradesh",
      url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2025/04/202504141511261401.pdf",
    },
  ],
  hub: { list: "Notified 17 Nov 2026; dates to follow", factory: "3 a year: national days only" },
  checked: "2026-12-01",
};
