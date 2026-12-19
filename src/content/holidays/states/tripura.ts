import type { HolidayStateDetail } from "../types";

/**
 * Tripura, read on 2 Dec 2026 against the Tripura Shops and Establishments
 * Act, 1970 (Tripura Act 8 of 1970) as the Labour Department hosts it,
 * updated to the Sixth Amendment of 2024 (ss.1, 2, 5, 11 and 13), and the
 * Seventh Amendment Act, 2025 (Tripura Act 11 of 2025, Tripura Gazette
 * Extraordinary of 6 Nov 2025; s.1(4): 20 or more persons) on the state
 * portal. The Act gives no paid national or festival holidays: section 5
 * covers the weekly holiday only, and section 13 counts work on a day the
 * State declares a national holiday as overtime. Tripura has no Act on
 * national and festival holidays in factories. The Seventh Amendment's
 * text calls itself the "(Seventh Amendment) Act, 2023" in its short title;
 * its cover and notification say 2025.
 *
 * Left out: the 2026 list. The state portal's "Holidays List -2026" page
 * (29 holidays, 14 restricted; no notification number) agrees date for
 * date with Keka only; greytHR, factoHR and PocketHRMS differ on Kharchi
 * Puja, Ker Puja, Diwali and others. The Tripura e-Gazette search needs a
 * captcha.
 *
 * Left out: the 2027 list. The General Administration (Secretariat
 * Administration) Department notified it by No. F.17(1)-GA(SA)/2026/1039
 * of 1 Dec 2026 ("Holiday 2027"; government offices and Revenue and
 * Executive Magistrate's Courts). Read on 19 Dec 2026 in the only copy
 * found, SGC Services' scan (published 11 Dec 2026): page 1 alone, which
 * ends "Contd...P/2" and carries an officer's initials dated 1.12.26 but
 * not the signature block. Its 29 rows are all weekdays, and no day falling
 * on a Saturday or Sunday appears (Netaji's birthday 23 Jan, Independence
 * Day 15 Aug, Gandhi Jayanti 2 Oct, Vijaya Dashami 9 Oct, Christmas
 * 25 Dec, all general holidays in 2026), so page 2 very likely carries more
 * general holidays as well as the restricted list; listing page 1 alone
 * would understate the year. SarkariJobs (13 Dec 2026) reads the same
 * page 1 and says so; no other publisher with the order was found. Not on
 * tripura.gov.in (/holidays-list-2027 and similar return 404; its
 * notifications and notice board pages and site search show only the 2026
 * list) or the e-Gazette (search behind a captcha); gad.tripura.gov.in did
 * not answer. Add the list once page 2 or a government copy is online.
 */
export const holidayState: HolidayStateDetail = {
  slug: "tripura",
  name: "Tripura",
  lists: {},
  expected: {
    lastNotified: "January 2026",
    note: "Tripura notified its 2027 list on 1 December 2026 (No. F.17(1)-GA(SA)/2026/1039), but only the first of its two pages is online, on a payroll publisher's site (SGC Services), and no government copy was online on 19 December 2026. The 2026 list was on the State Portal by 2 January 2026.",
  },
  factory: {
    act: "Tripura Shops and Establishments Act, 1970",
    national: 0,
    festival: 0,
    total: 0,
    compulsory: [],
    workRule: "none",
  },
  title: "Tripura Holidays 2027: Factory and Shop Rules",
  description:
    "Tripura's Shops Act sets no paid festival holidays: shops give a day and a half off each week, 12 days' casual leave, and twice the wages for overtime work.",
  heading: "Holidays in Tripura, 2027.",
  lede: "Tripura's Shops and Establishments Act sets no paid national or festival holidays. It gives a weekly day and a half of rest and twelve days' casual leave, and pays work on a notified national holiday as overtime, at twice the wages. The state's 2027 list for its offices was notified on 1 December 2026, but the full order is not online yet.",
  glance: [
    { label: "Weekly rest", note: "one full day and a half day", value: "1½ days", key: true },
    { label: "Paid festival holidays", note: "under the Shops Act", value: "None set" },
    { label: "Casual leave", note: "a year, on full pay", value: "12 days" },
    { label: "Working a national holiday", note: "one the State notifies, paid as overtime", value: "Twice the wages" },
  ],
  updatedFrom: "Tripura's Shops and Establishments Act, 1970, as amended up to 2025",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "No holidays Act", text: "Tripura has no Act giving factory workers national and festival holidays. The Shops Act covers a factory's clerical department, as a commercial establishment, but not its shop floor." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "No festival holidays", text: "The Act sets no paid national or festival holidays. Section 5 deals with the weekly holiday only." },
        { label: "Weekly holiday", text: "A shop or establishment may open every day of the week, but each person employed gets at least one full day and another half day of rest a week. A worker denied it gets compensatory leave within two months." },
        { label: "Who is covered", text: "Shops, commercial establishments and hotels, restaurants, cinemas and other places of public entertainment. Since the Seventh Amendment of 2025 the Act applies to those employing 20 or more persons." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Working a rest day", text: "A person made to work on the weekly day of rest gets twice the ordinary rate of wages, once employed for six days or more." },
        { label: "Working a national holiday", text: "Work on a day the State declares a national holiday by notification counts as overtime, paid at twice the ordinary rate." },
        { label: "Leave", text: "Fifteen days' privilege leave for each year of service, 14 days' sick leave on half pay and 12 days' casual leave on full pay a year." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Tripura's 1970 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many paid festival holidays must a shop give in Tripura?",
      answer: "The Tripura Shops and Establishments Act sets none. It requires a weekly day and a half of rest and 12 days' casual leave a year, and pays work on a day the State notifies as a national holiday at twice the wages.",
    },
    {
      question: "What if a shop worker works on the weekly holiday?",
      answer: "The worker gets twice the ordinary rate of wages for that day, once employed for six days or more, and compensatory leave within two months if the weekly holiday was denied.",
    },
    {
      question: "Is Tripura's 2027 holiday list out?",
      answer: "The General Administration Department notified it on 1 December 2026 (No. F.17(1)-GA(SA)/2026/1039) for government offices and Revenue and Executive Magistrate's Courts, but on 19 December 2026 only its first page was online, on a payroll publisher's site, and the government had not posted it. Tripura's Shops Act sets no festival holidays for private employers in any case.",
    },
  ],
  sourceIds: ["tr-shops-act-1970", "tr-shops-amend-7-2025", "osh-code-2020"],
  sources: [
    {
      id: "tr-shops-act-1970",
      title: "Tripura Shops and Establishments Act, 1970, updated to the Sixth Amendment, in force from 10 March 2025 (section 5: weekly holiday; section 11: leave; section 13: overtime at twice the wages, including work on a notified national holiday)",
      number: "Tripura Act No. 8 of 1970",
      date: "2025-03-10",
      authority: "Labour Department, Government of Tripura",
      url: "https://labour.tripura.gov.in/sites/default/files/2026-01/The%20Tripura%20Shops%20and%20Establishments%20Act%2C%201970%20%28Updated%20to%206th%20Amendment%29.pdf",
    },
    {
      id: "tr-shops-amend-7-2025",
      title: "Tripura Shops and Establishments (Seventh Amendment) Act, 2025 (section 2: the Act applies where 20 or more persons are employed), Tripura Gazette Extraordinary, 6 November 2025",
      number: "Tripura Act No. 11 of 2025",
      date: "2025-11-03",
      authority: "Law and Parliamentary Affairs Department, Government of Tripura",
      url: "https://tripura.gov.in/sites/default/files/TSE%207th%20Amendment%20Act.pdf",
    },
  ],
  hub: { list: "Notified 1 Dec 2026, not online", factory: "None set: weekly rest only" },
  checked: "2026-12-19",
};
