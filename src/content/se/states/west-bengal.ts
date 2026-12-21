import type { SeStateDetail } from "../types";

/**
 * West Bengal, read on 10 Dec 2026 against the West Bengal Shops and
 * Establishments Act, 1963 in the Labour Department's copy (a scan of the
 * West Bengal Labour Gazette, 2011, read by OCR: s.2 definitions; s.4
 * exemptions; s.5 weekly closing and holiday; ss.6 and 7 hours, overtime,
 * rest and spread-over; s.10 women; s.11 leave; s.13 overtime pay; s.14
 * wages; s.16 registration, changes, closure and renewal; ss.17 and 18
 * records and appointment letters; s.21 penalties) and the Rules, 1964 in
 * the same series (r.4 registration within thirty days in Form B; r.5
 * changes in Form C; r.6 renewal; r.7 winding up; r.9 transfer; Schedules I
 * and II, fees). The 2015 amendments (West Bengal Act XXI of 2015) are read
 * from Bill No. 23 of 2015 as published in the Kolkata Gazette of 10 June
 * 2015 (PRS copy): commercial establishment widened, s.4(1)(b) narrowed to
 * government-run services, shops open 8 a.m. to 10 p.m. with transport,
 * s.17 registers, s.21 fines raised. The enacted text was not found on a
 * government site; Indian Kanoon's consolidation shows the same s.21.
 *
 * Labour Department notifications, from its notice list
 * (labour.wb.gov.in/labour_main_api/api/notice-list): Labr/175/IT&EoDB of
 * 28 Dec 2018 (deemed renewal, renewal fee dispensed with); Labr/353 of
 * 31 Dec 2019 (certificate in real time); Labr/108/IT&EoDB of 24 Aug 2022
 * (one application with the municipal trade licence); Labr/173/IT&EoDB of
 * 27 Dec 2022 (services only through Silpasathi); I/97/2025 of 3 Dec 2025
 * (written orders exempting from s.10(b), women 7 p.m. to 6 a.m.);
 * I/775073 and I/775074 of 29 May 2026 (12 hours with overtime and 144
 * hours a quarter; 24x7 for 20 or more persons), as published in the
 * Kolkata Gazette of 19 June and 8 July 2026.
 *
 * Left out: the 1964 Rules' maternity leave rules and the Rules' list of
 * registers (not read in full); the 2026 hours exemption is read as it
 * says, an exemption from s.7(2), which governs establishments; whether it
 * reaches shops under s.6(2) is not settled by its text. Labr/1697 of
 * 1 Dec 2020 (auto-renewal) covers factories and contract labour licences,
 * not this Act.
 */
export const seState: SeStateDetail = {
  slug: "west-bengal",
  name: "West Bengal",
  act: "West Bengal Shops and Establishments Act, 1963",
  registration: {
    tiers: [
      { from: 0, to: 0, action: "register", fee: "₹25", feeAmount: 25 },
      { from: 1, to: 5, action: "register", fee: "₹30", feeAmount: 30 },
      { from: 6, to: 20, action: "register", fee: "₹40 for a shop, ₹50 for an establishment" },
      { from: 21, action: "register", fee: "₹100 for a shop, ₹250 for an establishment" },
    ],
    counts: "persons employed; not the owner or the owner's dependent family living with them",
    within: "Within 30 days of starting business",
    validity: "Three-year terms, deemed renewed with no renewal fee since 28 December 2018",
    portal: { name: "Silpasathi, West Bengal's single-window portal", url: "https://silpasathi.wb.gov.in/" },
  },
  day: {
    dailyHours: 8.5,
    weeklyHours: 48,
    restAfterHours: 5.5,
    restMinutes: 60,
    spreadOverHours: 10.5,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "120 hours a year; 144 a quarter under the 2026 exemption",
    weeklyHoliday: "One and a half days a week, with wages",
  },
  title: "Shop Registration in West Bengal 2026: Fee, Renewal",
  description:
    "West Bengal shops and establishments register within 30 days whatever their size: ₹25 to ₹250 by headcount, deemed renewed with no renewal fee since 2018.",
  heading: "Shop and establishment registration in West Bengal.",
  lede: "Every shop and establishment in West Bengal registers within 30 days of starting business, whatever its headcount, for a fee of ₹25 to ₹250. The certificate runs in three-year terms and has been deemed renewed, with no renewal fee, since December 2018.",
  glance: [
    { label: "Register within", note: "of starting business", value: "30 days", key: true },
    { label: "Fee", note: "by headcount and type", value: "₹25 to ₹250" },
    { label: "Renewal fee", note: "deemed renewed since 2018", value: "Nil" },
    { label: "Working day", note: "up to 12 with overtime", value: "8½ hours" },
  ],
  updatedFrom: "West Bengal's Shops and Establishments Act, its Rules and the Labour Department's notifications",
  figure: {
    heading: "8½ hours a day, 48 a week.",
    intro: "The Act's day for an adult: no more than 5½ hours before an hour's rest, and the whole day within 10½ hours. From 29 May 2026, registered shops and establishments can work up to 12 hours a day, including overtime.",
  },
  calculatorNote:
    "Apply on Silpasathi in Form B with the fee; the certificate is issued as soon as the application is complete and the fee paid. In municipal areas one application can cover the trade licence as well.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "Every shopkeeper and employer of a shop, commercial establishment, hotel, restaurant, café, cinema or theatre, whether or not anyone is employed. Government, Reserve Bank and local authority offices, hospitals and care homes, charity fairs, and stalls at stations, docks and airports are outside the Act." },
        { label: "Since 2015", text: "Clinics, computer and vocational training centres, BPOs, courier firms, cable and internet providers, gyms and rented ceremony halls count as commercial establishments. Transport, power and water undertakings are outside the Act only when run by the government or a public sector undertaking." },
        { label: "When", text: "Within 30 days of starting business, in Form B on Silpasathi. Since 31 December 2019 the certificate is issued in real time once the application is complete and the fee paid." },
        { label: "Fee", text: "₹25 with no employees, ₹30 for one to five, ₹40 for a shop or ₹50 for an establishment with six to twenty, and ₹100 for a shop or ₹250 for an establishment with more than twenty." },
        { label: "Renewal", text: "The Act sets three-year terms, renewed within 30 days after each term ends. Since 28 December 2018 licences are deemed renewed after the term, and the renewal fee is dispensed with." },
        { label: "Changes and closure", text: "Report a change in the registered particulars within 7 days, in Form C with a fee of ₹10 to ₹50. On winding up, tell the registering authority and the employees in writing within 15 days. A new owner applies afresh within 30 days of a transfer." },
        { label: "Trade licence", text: "Since 24 August 2022 one online application can obtain both the municipal trade licence and the shops and establishments registration certificate." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "8½ hours a day and 48 a week, with no work after closing time. No more than 5½ hours before a rest of at least an hour; the day, rest included, ends within 10½ hours." },
        { label: "Overtime", text: "Up to 10 hours a day in all and 120 hours of overtime a year. In a shop, overtime is only for stock-taking, accounts and similar work. Since 29 May 2026 registered shops and establishments may work up to 12 hours a day including overtime, with no more than 144 hours of overtime a quarter." },
        { label: "Overtime pay", text: "Twice the ordinary rate of wages, or a higher rate an agreement, award or custom gives. Work on a day the State notifies as a national holiday counts as overtime." },
        { label: "Weekly holiday", text: "Every shop and commercial establishment closes for a day and a half each week, and every employee gets a day and the half day next to it off, with wages. The days are shown on a notice and changed at most once a year." },
        { label: "Opening hours", text: "Shops open no earlier than 8 a.m. and close by 10 p.m., with transport for staff working until 10 p.m. Hotels, restaurants, eating houses and cafés close by 11 p.m." },
        { label: "24 hours", text: "For three years from 8 July 2026, registered shops and establishments with 20 or more persons may open round the clock on every day. They take on staff so each employee gets the weekly holiday, post the day's holidays, give every employee an appointment letter with a copy to the Inspector, and keep overtime within 144 hours a quarter." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Privilege leave", text: "14 days on full pay for every completed year of service, accumulated up to 28 days. Leave due is paid when the employer ends the service." },
        { label: "Sick leave", text: "14 days a year on half pay, on a medical certificate, accumulated up to 56 days." },
        { label: "Casual leave", text: "10 days a year on full pay, not carried forward." },
        { label: "Holidays", text: "No West Bengal Act fixes paid national or festival holidays for shops and establishments. Work on a day the State notifies as a national holiday is paid at the overtime rate." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "The Act", text: "No woman works after 8 p.m. in a shop or commercial establishment, or after 6 p.m. in a hotel, restaurant or other place of entertainment other than a cinema or theatre." },
        { label: "Exemption", text: "Since 3 December 2025 the State may, by a written order for a particular shop or establishment, allow women to work night shifts between 7 p.m. and 6 a.m., on the safety and security arrangements the order sets." },
        { label: "Round the clock", text: "An establishment open 24 hours under the 2026 permission provides transport for women working shifts, posts a notice of it at the main entrance, and constitutes an Internal Committee under the POSH Act." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Display", text: "The registration certificate, the notice of the weekly closing day (Form G) and the notice of weekly holidays (Form H), in a conspicuous place." },
        { label: "Registers", text: "A register of employees and the other registers and notices the Rules prescribe, produced to the Inspector on demand. Employees may inspect them and get authenticated copies." },
        { label: "Letters and wages", text: "Every employee gets a letter of appointment. Wages are paid by the 10th of the following month." },
        { label: "Notice", text: "An employee with a year's continuous service gets a month's written notice, with reasons, or a month's wages in place of it." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "First offence", text: "A fine of ₹100 to ₹2,000 for breaking any provision of the Act, registration included." },
        { label: "Later offences", text: "Up to six months' imprisonment, a fine of up to ₹5,000, or both. The same applies to false entries in registers, records or notices." },
        { label: "Rules", text: "Up to ₹100 for breaking the Rules, and up to ₹25 a day while it continues. Courts act only on an Inspector's complaint." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop and establishment registration required in West Bengal if I have no employees?",
      answer: "Yes. The Act requires every shopkeeper and employer to register, with or without employees, within 30 days of starting business. With no employees the fee is ₹25.",
    },
    {
      question: "Do I need to renew my West Bengal shop and establishment registration?",
      answer: "The Act sets three-year terms, but since the Labour Department's notification of 28 December 2018 licences are deemed renewed after each term and no renewal fee is charged. Changes still have to be reported within 7 days.",
    },
    {
      question: "Can a shop in West Bengal stay open 24 hours?",
      answer: "Yes, if it is registered and employs 20 or more persons, for three years from 8 July 2026. It must give every employee the weekly holiday, keep overtime within 144 hours a quarter, and provide transport for women on shifts.",
    },
  ],
  sourceIds: [
    "wb-hol-shops-act-1963",
    "wb-hol-shops-rules-1964",
    "wb-se-amendment-2015",
    "wb-se-deemed-renewal-2018",
    "wb-se-real-time-2019",
    "wb-se-trade-licence-2022",
    "wb-se-silpasathi-2022",
    "wb-se-women-night-2025",
    "wb-se-hours-2026",
    "wb-se-24x7-2026",
  ],
  sources: [
    {
      id: "wb-se-amendment-2015",
      title: "West Bengal Shops and Establishments (Amendment) Bill, 2015, enacted as West Bengal Act XXI of 2015 (clause 2: commercial establishment widened; clause 3: section 4(1)(b); clause 4: shops open 8 a.m. to 10 p.m.; clause 8: registers; clause 10: fines in section 21) (Kolkata Gazette, PRS copy)",
      number: "Bill No. 23 of 2015 (Notification No. 747-L)",
      date: "2015-06-10",
      authority: "Law Department, Government of West Bengal",
      url: "https://prsindia.org/files/bills_acts/bills_states/west-bengal/2015/Bill_2015_23WB.pdf",
    },
    {
      id: "wb-se-deemed-renewal-2018",
      title: "Deemed renewal of licences under the West Bengal Shops and Establishments Act, 1963 after the licence period; renewal fees dispensed with",
      number: "No. Labr/175/IT&EoDB",
      date: "2018-12-28",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/SAR_736_Labour_Department_No._175.pdf",
    },
    {
      id: "wb-se-real-time-2019",
      title: "Registration certificates under the West Bengal Shops and Establishments Act, 1963 issued in real time once the application is complete and the fee paid (West Bengal Right to Public Services Act, 2013)",
      number: "No. Labr/353/Gen (RTI/RTPS)",
      date: "2019-12-31",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/RTPS_Shops_Real%20Time.pdf",
    },
    {
      id: "wb-se-trade-licence-2022",
      title: "One online application for the municipal certificate of enlistment (trade licence) and the shops and establishments registration certificate",
      number: "No. Labr./108/IT & EoDB",
      date: "2022-08-24",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/Gazette_Notification%20on%20CRF%20%26%20CRC_S%20%26%20E_UD%20%26%20MA_Labr-108-IT%20%26%20EoDB.pdf",
    },
    {
      id: "wb-se-silpasathi-2022",
      title: "Labour Department services, registration under the Shops and Establishments Act among them, delivered only through the Silpasathi single-window portal",
      number: "No. Labr./173/IT & EoDB",
      date: "2022-12-27",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/Signed%20Notification%20for%20Departmental%20services%20to%20deliver%20mandatory%20through%20Silpasathi%20portal.pdf",
    },
    {
      id: "wb-se-women-night-2025",
      title: "Written orders exempting a shop or establishment from section 10(b) for women on night shifts between 7 p.m. and 6 a.m., subject to safety arrangements (Kolkata Gazette Extraordinary)",
      number: "No. I/97/2025/LABR-25099/31/2025-LWMW",
      date: "2025-12-03",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/I_97_2025_dated_03_12_2025_0.pdf",
    },
    {
      id: "wb-se-hours-2026",
      title: "Registered shops and establishments exempted from section 7(2)(i) and (ii): 8½ hours a day and 48 a week, up to 12 hours with overtime, overtime within 144 hours a quarter (Kolkata Gazette Extraordinary, 19 June 2026)",
      number: "No. I/775073/2026/Labr-25099/140/2026-LWMW",
      date: "2026-05-29",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/a47f61be-db7c-4124-a0d1-506897055f6d.pdf",
    },
    {
      id: "wb-se-24x7-2026",
      title: "Registered shops and establishments with 20 or more persons may open 24x7 on all days for three years from publication, on conditions (Kolkata Gazette Extraordinary, 8 July 2026)",
      number: "No. I/775074/2026/Labr-25099/140/2026-LWMW",
      date: "2026-05-29",
      authority: "Labour Department, Government of West Bengal",
      url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/0b6f2ad3-2302-4d68-8828-ce5d38af3a99.pdf",
    },
  ],
  hub: { register: "Every shop and establishment", fee: "₹25 to ₹250 by headcount", validity: "Deemed renewed; no renewal fee" },
  checked: "2026-12-10",
};
