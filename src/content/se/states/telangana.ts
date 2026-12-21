import type { SeStateDetail } from "../types";

/**
 * Telangana, read on 10 Dec 2026 against the Telangana Shops and
 * Establishments Act, 1988 (Act 20 of 1988) in the Labour Department's text
 * (s.2(8) employee, s.3 registration within thirty days, certificate to
 * 31 December, changes and closure within fifteen days; s.4 renewal; ss.9 to
 * 12 and 16 to 19 hours, rest, spread-over, weekly holiday; s.23 women; s.30
 * leave; s.31 holidays; s.37 overtime; s.61 penalties; s.68 records; s.73
 * exemptions). That text still reads "Andhra Pradesh"; the Telangana
 * adaptation order, G.O.Ms.No.5 of 1 Feb 2016, puts 2 June (Telangana
 * Formation Day) in s.31 and allows digital registers. Fees from G.O.Ms.No.54
 * of 3 Aug 2016 (Schedule I amounts ₹100 to ₹10,000 plus ₹5,000 for every
 * further 50 persons; ₹100 and ₹200 for a notice of change), read with the
 * bands on the Labour Department's procedure checklist (the same seven bands
 * as Schedule I of the 1990 Rules). No renewal from G.O.Ms.No.17 of 13 Jun
 * 2019 (annual fee by 1 December); the 25% and 50% late fee from the
 * checklist. Self-registration on intimation from G.O.Ms.No.8 of 23 Jun 2026.
 * Exemptions under s.73(4), all from the Telangana Gazette: G.O.Rt.No.383
 * (up to ten employees, from 24 Sep 2025), G.O.Rt.No.282 (commercial
 * establishments, ten hours, from 8 Jul 2025), G.O.Rt.No.298 (women at night,
 * 29 Jul 2025) and G.O.Rt.No.64 (shops open every day, three years from
 * 16 Jun 2025). Left out: the 24x7 order of April 2023 and its ₹10,000 fee
 * (no government copy found), the IT/ITES exemption (G.O.Ms.No.5 of 2024,
 * one sector), and s.61's amounts beyond the Labour Department's text (no
 * amending Act found in the Gazette's Labour list).
 */
export const seState: SeStateDetail = {
  slug: "telangana",
  name: "Telangana",
  act: "Telangana Shops and Establishments Act, 1988",
  knownAs: "labour licence",
  registration: {
    tiers: [
      { from: 0, to: 0, action: "register", fee: "₹100 a year", feeAmount: 100 },
      { from: 1, to: 5, action: "register", fee: "₹500 a year", feeAmount: 500 },
      { from: 6, to: 10, action: "register", fee: "₹1,000 a year", feeAmount: 1000 },
      { from: 11, to: 20, action: "register", fee: "₹2,000 a year", feeAmount: 2000 },
      { from: 21, to: 50, action: "register", fee: "₹5,000 a year", feeAmount: 5000 },
      { from: 51, to: 100, action: "register", fee: "₹10,000 a year", feeAmount: 10000 },
      { from: 101, action: "register", fee: "₹10,000 a year, plus ₹5,000 for every further 50 or part" },
    ],
    counts: "employees, apprentices included; not unpaid family members who live with the employer",
    within: "Within 30 days of starting work",
    validity: "No renewal: an annual fee, paid by 1 December, keeps it valid",
    portal: { name: "Labour Department, Telangana", url: "https://labour.telangana.gov.in/" },
  },
  day: {
    dailyHours: 8,
    weeklyHours: 48,
    restAfterHours: 5,
    restMinutes: 60,
    spreadOverHours: 12,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "6 hours a week; 144 a quarter in commercial establishments",
    weeklyHoliday: "One whole day a week, with wages",
  },
  title: "Labour Licence in Telangana 2026: Fee, Validity",
  description:
    "Telangana labour licence: every shop and establishment registers within 30 days, for ₹100 to ₹10,000 or more by headcount, then pays the same fee each year.",
  heading: "Labour licence in Telangana.",
  lede: "Every shop and establishment in Telangana registers within 30 days of starting work, even with no employees, for a fee of ₹100 to ₹10,000 or more by headcount. There is no renewal: the same fee, paid each year by 1 December, keeps the certificate valid.",
  glance: [
    { label: "Register within", note: "of starting work", value: "30 days" },
    { label: "Fee", note: "a year, 1 to 5 employees", value: "₹500", key: true },
    { label: "Annual fee due date", note: "25% more in December, 50% after", value: "1 Dec" },
    { label: "Working week", note: "8 hours a day, 10 in offices", value: "48 hours" },
  ],
  updatedFrom: "Telangana's Act, its fee orders, the Labour Department and the Telangana Gazette",
  figure: {
    heading: "48 hours a week.",
    intro: "As per the Act, the working day is 8 hours (shown below), with one hour of rest after five hours of work and the whole day within 12 hours. From 8 July 2025, offices and other commercial establishments can work 10 hours a day within the same 48 hours a week.",
  },
  calculatorNote:
    "Apply online on the Labour Department's portal in Form I; the certificate (Form II) is issued at once. Pay the annual fee there between 1 November and 1 December each year.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "Every shop, office, restaurant, hotel, theatre and other establishment, with or without employees. Offices of the Central and State Governments and local authorities, the Reserve Bank, railways, mines and oil fields, and stalls at a fair of up to a month are outside the Act." },
        { label: "When", text: "Within 30 days of starting work, online in Form I with the fee. Since 23 June 2026 registration is on intimation: the certificate is issued at once, online." },
        { label: "Fee", text: "₹100 with no employees, ₹500 for 1 to 5, ₹1,000 for 6 to 10, ₹2,000 for 11 to 20, ₹5,000 for 21 to 50, ₹10,000 for 51 to 100, and ₹10,000 plus ₹5,000 for every further 50 employees or part above 100." },
        { label: "Renewal", text: "The certificate runs to 31 December. Since June 2019 it is not renewed: the employer pays the fee for the next year between 1 November and 1 December. Paid from 2 to 31 December it costs 25% more, and after 31 December, 50% more." },
        { label: "Changes and closure", text: "Report a change in the particulars within 15 days, with a fee of ₹100 (no employees) or ₹200 and any difference in fee for more employees. Report a closure within 15 days." },
        { label: "Up to 10 employees", text: "Since 24 September 2025 an establishment with up to ten employees is exempt from most of the Act. Registration, hours of work, the weekly holiday, leave, holidays, overtime pay, payment of wages and the rules on termination still apply." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "8 hours a day and 48 a week, with no more than five hours before a rest of at least an hour. The day, rest included, ends within 12 hours." },
        { label: "Overtime", text: "Twice the ordinary rate of wages, up to 6 hours a week. Up to 24 more hours a year, on no more than six days, for stock-taking and accounts, with notice to the Inspector." },
        { label: "Commercial establishments", text: "Since 8 July 2025, commercial establishments other than shops may work 10 hours a day within 48 a week, with 30 minutes' rest after six hours and a 12-hour spread-over. Overtime above 48 hours a week is limited to 144 hours a quarter." },
        { label: "Open every day", text: "Shops may open every day of the year, between 9 a.m. and 11 p.m., under a permission running to 15 June 2028. Each employee still gets a weekly holiday by rota, and works no more than 10 hours a day and 48 a week before overtime." },
        { label: "Weekly holiday", text: "Shops close on Sunday or another notified day, and every employee gets one whole day off a week with wages." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Earned leave", text: "15 days with wages after 240 days' work in 12 months, carried forward up to 60 days. Eight days a year may be encashed." },
        { label: "Sick and casual leave", text: "12 days of sick leave and 12 days of casual leave a year, with wages." },
        { label: "Holidays", text: "Nine paid national and festival holidays a year: 26 January, 1 May, 15 August, 2 October and 2 June (Telangana Formation Day), and festivals notified each year for the zone." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "Night work", text: "The Act bars women from work before 6 a.m. and after 8.30 p.m., but since 29 July 2025 every establishment may employ women at night with their consent and transport provided." },
        { label: "Conditions", text: "Well-lit workplaces and passages, separate rest rooms and drinking water, CCTV, compliance with the POSH Act, and no night work against the maternity provisions. Breaking the conditions can end the exemption." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Certificate", text: "Display the registration certificate at a prominent place in the establishment." },
        { label: "Registers", text: "Keep the registers and display the notices the Rules prescribe, on the premises. They may be kept in digital form." },
        { label: "Appointment orders", text: "Give each employee an appointment order before joining, and a copy to the Inspector within three days." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "No certificate", text: "A fine of up to ₹100 for a first offence, ₹250 to ₹500 for a second, and up to three months' imprisonment with a fine of ₹500 to ₹1,000 for a third. Running without a valid certificate adds up to ₹250 for each day." },
        { label: "Other breaches", text: "The same fines for breaches of the hours, holiday, leave and wage sections, and up to ₹100 for a false statement in the application." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a labour licence required for a shop with no employees in Telangana?",
      answer: "Yes. The labour licence is the registration certificate under the Telangana Shops and Establishments Act, and every shop and establishment registers within 30 days of starting work, with or without employees. With no employees the fee is ₹100 a year.",
    },
    {
      question: "How do I renew my labour licence in Telangana?",
      answer: "It is not renewed. Since June 2019 the employer pays the annual fee on the Labour Department's portal between 1 November and 1 December, and the certificate stays valid for the next year. Paid late, the fee is 25% more in December and 50% more after 31 December.",
    },
    {
      question: "Do businesses with fewer than 10 employees need a labour licence in Telangana?",
      answer: "Yes. The order of September 2025 exempts establishments with up to ten employees from most of the Act, but keeps registration and the annual fee, along with hours of work, leave, holidays, overtime pay and payment of wages.",
    },
  ],
  sourceIds: [
    "tg-se-act-1988",
    "tg-se-adaptation-2016",
    "tg-se-fees-2016",
    "tg-labour-procedures",
    "tg-se-renewal-2019",
    "tg-se-intimation-2026",
    "tg-se-small-2025",
    "tg-se-hours-2025",
    "tg-se-allday-2026",
    "tg-se-women-2025",
    "tg-hol-shops-2021",
  ],
  sources: [
    {
      id: "tg-se-act-1988",
      title: "Telangana Shops and Establishments Act, 1988: the Labour Department's text (section 3: registration; section 4: renewal; sections 9 to 12 and 16 to 19: hours, rest, spread-over and weekly holiday; section 23: women; sections 30 and 31: leave and holidays; section 37: overtime; section 61: penalties; section 68: records; section 73: exemptions)",
      number: "Act No. 20 of 1988",
      date: "1988-07-26",
      authority: "Labour Department, Telangana",
      url: "https://labour.telangana.gov.in/content/ActsRules/TELANGANASHOPSANDESTABLISHMENTSACT1988.htm",
    },
    {
      id: "tg-se-adaptation-2016",
      title: "Andhra Pradesh Shops and Establishments Act, 1988: adaptation for the State of Telangana (deemed registration; digital registers; 2 June, Telangana Formation Day, in section 31)",
      number: "G.O.Ms.No.5, LET&F (Labour)",
      date: "2016-02-01",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://labour.telangana.gov.in/content/gos/Goms.no.5date.01.02.2016.PDF",
    },
    {
      id: "tg-se-fees-2016",
      title: "Telangana Shops and Establishments Rules, 1990: amendments and revised fees (Schedule I: ₹100 to ₹10,000 plus ₹5,000 for every further 50 persons; Schedule II: notice of change)",
      number: "G.O.Ms.No.54, LET&F (Labour)",
      date: "2016-08-03",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://labour.telangana.gov.in/content/gos/2016LETF_MS54.PDF",
    },
    {
      id: "tg-se-renewal-2019",
      title: "Exemptions under the Telangana Shops and Establishments Act, 1988 for ease of doing business: no renewal, subject to the annual fee by 1 December (Telangana Gazette, Part I Extraordinary, No. 119)",
      number: "G.O.Ms.No.17, LET&F (Labour)",
      date: "2019-06-13",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1565678366060",
    },
    {
      id: "tg-se-intimation-2026",
      title: "Self-registration on intimation basis under the Telangana Shops and Establishments Act, 1988, issued instantly online (Telangana Gazette, Part I Extraordinary, No. 136)",
      number: "G.O.Ms.No.8, LET&F (Lab-I)",
      date: "2026-06-23",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1784538144106",
    },
    {
      id: "tg-se-small-2025",
      title: "Exemption of shops and establishments employing up to ten employees from the Telangana Shops and Establishments Act, 1988, except the sections listed (Telangana Gazette, Part I Extraordinary, No. 167-D)",
      number: "G.O.Rt.No.383, LET&F (Lab-I)",
      date: "2025-09-23",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1763788737387",
    },
    {
      id: "tg-se-hours-2025",
      title: "Daily 10 hours within 48 hours a week in commercial establishments other than shops: exemption from sections 16 and 17 (Telangana Gazette, Part I Extraordinary, No. 125)",
      number: "G.O.Rt.No.282, LET&F (Lab-I)",
      date: "2025-07-05",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1753352494934",
    },
    {
      id: "tg-se-allday-2026",
      title: "Shops and establishments open on all days of the year: permission extended for three years from 16 June 2025 (Telangana Gazette, Part I Extraordinary, No. 53)",
      number: "G.O.Rt.No.64, LET&F (Lab-I)",
      date: "2026-03-06",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1775469191344",
    },
    {
      id: "tg-se-women-2025",
      title: "Women in night shifts: exemption of all establishments from section 23, revised guidelines (Telangana Gazette, Part I Extraordinary, No. 139)",
      number: "G.O.Rt.No.298, LET&F (Lab-I)",
      date: "2025-07-25",
      authority: "Labour, Employment, Training and Factories Department, Government of Telangana",
      url: "https://tggazette.cgg.gov.in/viewDocument/1756808466501",
    },
  ],
  hub: { register: "Every shop and establishment", fee: "₹100 to ₹10,000+ a year by headcount", validity: "No renewal; annual fee by 1 December" },
  checked: "2026-12-10",
};
