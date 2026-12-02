import type { HolidayStateDetail } from "../types";

/**
 * Puducherry, read on 2 Dec 2026 against the Pondicherry Industrial
 * Establishments (National and Festival Holidays) Act, 1964 (Act 8 of 1964;
 * ss.2(e), 3, 4 and 5), in the Labour Department's scanned copy. That copy
 * is the 1964 text with later amendments entered by hand and a typed
 * proviso pasted in: 1 May added to the fixed days (26 January, 15 August,
 * 16 August and 2 October were printed), the festival holidays put at
 * three, and a national holiday on a weekly off paid as an extra day's
 * wages or another day off. The amending instruments are not named in it;
 * the counts (five fixed, three festival) match greytHR's text of s.3 and
 * Simpliance's matrix.
 *
 * Left out, for want of two other publishers agreeing date for date:
 * the 2027 list (G.O. Ms. No. 109, Home Department, 5 Nov 2026, Gazette
 * Extraordinary No. 192 of 6 Nov 2026) and the 2026 list (G.O. Ms. No. 73,
 * 11 Nov 2025). Both are in the government's copies on py.gov.in; the
 * copies found elsewhere either give no dates or differ from them (16
 * August 2026, which the G.O. dropped as a Sunday; estimated 2027 dates).
 * Also left out: the Rules under the Act (no official copy found) and the
 * penalty sections, which the scan does not show clearly.
 */
export const holidayState: HolidayStateDetail = {
  slug: "puducherry",
  name: "Puducherry",
  lists: {},
  expected: {
    lastNotified: "11 November 2025",
    note: "Puducherry notified its 2027 list on 5 November 2026 (G.O. Ms. No. 109). It will be added here once checked.",
  },
  factory: {
    act: "Pondicherry Industrial Establishments (National and Festival Holidays) Act, 1964",
    national: 5,
    festival: 3,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "16 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Puducherry Holidays 2027: Factory and Shop Rules",
  description:
    "Puducherry factories and shops give 8 paid holidays a year: 26 Jan, 1 May, 15 Aug, 16 Aug (De Jure Transfer Day), 2 Oct and 3 festivals the Inspector fixes.",
  heading: "Holidays in Puducherry, 2027.",
  lede: "Factories, shops, hotels and other establishments give eight paid holidays a year: five fixed days, De Jure Transfer Day on 16 August among them, and three festivals. A worker called in on one chooses twice the wages or another day off.",
  glance: [
    { label: "Factory and shop holidays", note: "a year, with wages", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 16 Aug, 2 Oct", value: "5" },
    { label: "Festival holidays", note: "fixed by the Inspector", value: "3" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Puducherry's Holidays Act, 1964",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August, 16 August (De Jure Transfer Day) and 2 October, and three festival holidays." },
        { label: "Who picks the festivals", text: "The Inspector specifies the festivals for each establishment, in consultation with the employer and the employees." },
        { label: "Statement", text: "Send the Inspector a statement of the year's holidays and display it in the establishment." },
        { label: "On a weekly off", text: "If a fixed holiday falls on the weekly off, the worker chooses an extra day's wages or another day off." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Same Act", text: "The 1964 Act covers shops, commercial establishments, restaurants, eating houses, residential hotels, theatres and places of entertainment as well as factories, with no minimum number of workers. They give the same eight holidays." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every one of the eight holidays is paid." },
        { label: "Calling workers in", text: "Serve the worker written notice at least 24 hours before the holiday, send a copy to the Inspector and display one in the establishment." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a paid substitute holiday on another day." },
        { label: "Service needed", text: "Daily and piece-rated workers are paid for the festival holidays only after 30 days' service in the 90 days before. Weekly offs and leave count. The fixed days are paid from the first day." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Puducherry's 1964 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory or shop give in Puducherry?",
      answer: "Eight paid holidays a year: 26 January, 1 May, 15 August, 16 August (De Jure Transfer Day), 2 October and three festivals the Inspector specifies. Shops, hotels and restaurants give the same eight.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "The worker chooses: twice the wages, or the day's wages and a paid substitute holiday on another day. The employer serves written notice at least 24 hours before and sends a copy to the Inspector.",
    },
    {
      question: "Is Puducherry's 2027 holiday list out?",
      answer: "Yes. The Home Department notified it on 5 November 2026 (G.O. Ms. No. 109), with separate lists for Puducherry and Karaikal, Mahe and Yanam. It closes government offices and banks; factories and shops follow the eight holidays above.",
    },
  ],
  sourceIds: ["py-hol-act-1964", "py-hol-2027", "osh-code-2020"],
  sources: [
    {
      id: "py-hol-act-1964",
      title: "Pondicherry Industrial Establishments (National and Festival Holidays) Act, 1964, with amendments entered by hand (section 3: five fixed and three festival holidays; section 4: statement to the Inspector; section 5: wages, and twice the wages or a substitute holiday for working one)",
      number: "Act No. 8 of 1964",
      date: "1964-04-30",
      authority: "Labour Department, Government of Puducherry",
      url: "https://labour.py.gov.in/sites/default/files/puducherryindustrialestablishmentsnational-and-festival-holidaysact1964.pdf",
    },
    {
      id: "py-hol-2027",
      title: "Holidays for Government offices and banks in the Union territory of Puducherry for 2027, by region, and restricted holidays (Gazette of Puducherry Extraordinary, Part I, No. 192)",
      number: "G.O. Ms. No. 109",
      date: "2026-11-05",
      authority: "Home Department, Government of Puducherry",
      url: "https://py.gov.in/sites/default/files/homepholiday2027_0.pdf",
    },
  ],
  hub: { list: "Notified 5 Nov 2026; not here yet", factory: "8 a year: 5 fixed, 3 festival" },
  checked: "2026-12-02",
};
