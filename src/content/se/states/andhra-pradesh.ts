import type { SeStateDetail } from "../types";

/**
 * Andhra Pradesh, read on 10 Dec 2026 against the Andhra Pradesh Shops and
 * Establishments Act, 1988 (Act 20 of 1988) in the PRS copy, which appends
 * Acts 36 of 2018, 16 of 2022 and 17 of 2025, and in the Labour Department's
 * text as amended to 2018 (s.2(8) employee, s.3 registration within thirty
 * days, certificate to 31 December, changes and closure within fifteen days;
 * s.4 renewal; ss.9 to 12 and 16 to 19 hours, rest, spread-over, weekly
 * holiday; ss.30 and 31 leave and holidays, read on the PRS scan; s.37
 * overtime; s.73 exemptions). Act 17 of 2025 (in force 3 Nov 2025 by
 * G.O.Ms.No.23, the Labour Department's copy): 10 hours a day within 48,
 * 30 minutes' rest after six hours, 12-hour spread-over, 144 hours of
 * overtime a quarter, women at night on conditions (s.23), and s.73(6),
 * fewer than 20 workers outside most of the Act. Act 16 of 2022 (penalties
 * as fines imposed by an authority, s.61). Fees from Schedule I of the 1990
 * Rules as substituted by G.O.Ms.No.65 of 2003 (₹30 to ₹2,500 a year), the
 * same bands and amounts as the Labour Department's procedure note; renewal
 * for one to three years and the 25% and 50% late fee from rule 3(5) and
 * 3(7). Auto-renewal from G.O.Ms.No.11 of 13 Aug 2021. Retail shops open
 * every day from G.O.Ms.No.32 of 31 Oct 2022. Left out: the IT/ITES
 * exemption (one sector) and opening hours for hotels and restaurants. The
 * Jan Vishwas Act, 2026 (Act 2 of 2026) does not touch this Act.
 */
export const seState: SeStateDetail = {
  slug: "andhra-pradesh",
  name: "Andhra Pradesh",
  act: "Andhra Pradesh Shops and Establishments Act, 1988",
  registration: {
    tiers: [
      { from: 0, to: 0, action: "register", fee: "₹30 a year", feeAmount: 30 },
      { from: 1, to: 5, action: "register", fee: "₹100 a year", feeAmount: 100 },
      { from: 6, to: 10, action: "register", fee: "₹200 a year", feeAmount: 200 },
      { from: 11, to: 20, action: "register", fee: "₹350 a year", feeAmount: 350 },
      { from: 21, to: 50, action: "register", fee: "₹1,000 a year", feeAmount: 1000 },
      { from: 51, to: 100, action: "register", fee: "₹2,000 a year", feeAmount: 2000 },
      { from: 101, action: "register", fee: "₹2,500 a year", feeAmount: 2500 },
    ],
    counts: "employees, apprentices included; not unpaid family members who live with the employer",
    within: "Within 30 days of starting work",
    validity: "To 31 December; renewed online for one to three years on self-certification and the fee",
    portal: { name: "Labour Department, Andhra Pradesh", url: "https://labour.ap.gov.in/" },
  },
  day: {
    dailyHours: 10,
    weeklyHours: 48,
    restAfterHours: 6,
    restMinutes: 30,
    spreadOverHours: 12,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "144 hours in a quarter",
    weeklyHoliday: "One whole day a week, with wages",
  },
  title: "Shop Act Registration in Andhra Pradesh 2026: Fee",
  description:
    "Andhra Pradesh shops and establishments: register within 30 days, any size, ₹30 to ₹2,500 a year by headcount, renewed online. 10-hour day since November 2025.",
  heading: "Shop and establishment registration in Andhra Pradesh.",
  lede: "Every shop and establishment in Andhra Pradesh registers within 30 days of starting work, even with no employees, for ₹30 to ₹2,500 a year by headcount, and renews online. Since 3 November 2025 the working day may be 10 hours, within 48 a week.",
  glance: [
    { label: "Register within", note: "of starting work", value: "30 days" },
    { label: "Fee", note: "a year, 1 to 5 employees", value: "₹100", key: true },
    { label: "Renewal", note: "online, self-certified", value: "1 to 3 years" },
    { label: "Working day", note: "48 hours a week", value: "10 hours" },
  ],
  updatedFrom: "Andhra Pradesh's Act, its amending Acts and rules, and the Labour Department",
  figure: {
    heading: "10 hours a day, 48 a week.",
    intro: "The day since 3 November 2025: a rest of 30 minutes after six hours' work, and the whole day within 12 hours.",
  },
  calculatorNote:
    "Apply online through the Labour Department's integrated registration (or the Single Desk portal or MeeSeva) with the fee; the certificate is issued on the spot. Renew online by self-certifying and paying the fee by 1 December.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "Every shop, office, restaurant, hotel, theatre and other establishment, with or without employees. Offices of the Central and State Governments and local authorities, the Reserve Bank, railways, mines and oil fields, and stalls at a fair of up to a month are outside the Act." },
        { label: "When", text: "Within 30 days of starting work, with the fee." },
        { label: "Fee", text: "₹30 a year with no employees, ₹100 for 1 to 5, ₹200 for 6 to 10, ₹350 for 11 to 20, ₹1,000 for 21 to 50, ₹2,000 for 51 to 100 and ₹2,500 above 100. The same fee for each year of renewal." },
        { label: "Renewal", text: "The certificate runs to 31 December. It is renewed for one year or up to three, at the employer's choice, by self-certifying and paying the fee online. Applied for from 2 to 31 December the fee is 25% more, and from 1 January, 50% more." },
        { label: "Changes and closure", text: "Report a change in the particulars within 15 days, and a closure within 15 days." },
        { label: "Fewer than 20 workers", text: "Since 3 November 2025 an establishment with fewer than 20 workers is outside most of the Act. Registration and renewal, hours, rest, the weekly holiday, women at night, maternity, leave, holidays and the rules on termination still apply." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "10 hours a day and 48 a week, with no more than six hours before a rest of at least 30 minutes. The day, rest included, ends within 12 hours." },
        { label: "Overtime", text: "Twice the ordinary rate of wages. No more than 12 hours of work in a day with overtime, overtime on no more than seven days at a stretch, and 144 hours of overtime in a quarter." },
        { label: "Before November 2025", text: "8 hours a day, an hour's rest after five hours, and 50 hours of overtime a month. Act 17 of 2025 changed these from 3 November 2025." },
        { label: "Open every day", text: "Retail shops may open every day of the year, from 6 a.m. to 11 p.m., for five years from 31 October 2022, if each employee gets a weekly holiday by rota and a compensatory day off with double wages for work on a holiday." },
        { label: "Weekly holiday", text: "Shops close on Sunday or another notified day, and every employee gets one whole day off a week with wages." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Earned leave", text: "15 days with wages after 240 days' work in 12 months, carried forward up to 60 days. Eight days a year may be encashed." },
        { label: "Sick and casual leave", text: "12 days of sick leave and 12 days of casual leave a year, with wages." },
        { label: "Holidays", text: "Nine paid national and festival holidays a year: 26 January, 1 May, 15 August, 2 October and 1 November, and festivals notified each year for the zone." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "Night work", text: "Since 3 November 2025 women may work before 6 a.m. and after 8.30 p.m. with their consent, if the employer provides transport from and to their homes." },
        { label: "Conditions", text: "Toilets, washrooms and drinking water, well-lit passages, safe working conditions and compliance with the POSH Act. No night work in the 16 weeks before and after childbirth, at least eight of them before." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Certificate", text: "Display the registration certificate at a prominent place in the establishment." },
        { label: "Registers", text: "Keep the registers and display the notices the Rules prescribe, on the premises, and produce them to the Inspector on demand." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Fines", text: "Up to ₹10,000 for a first breach of the registration, hours, holiday, leave or wage sections, ₹10,000 to ₹20,000 for a second, and ₹20,000 to ₹50,000 after that. Since 2022 these are fines imposed by an authority after a hearing, with an appeal within 30 days." },
        { label: "No certificate", text: "Up to ₹500 more for each day an establishment runs without a valid certificate. Up to ₹10,000 for a false statement in the application." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop and establishment registration required for a business with no employees in Andhra Pradesh?",
      answer: "Yes. Every shop and establishment registers within 30 days of starting work, with or without employees. With no employees the fee is ₹30 a year.",
    },
    {
      question: "Do shops with fewer than 20 workers need to register in Andhra Pradesh?",
      answer: "Yes. The 2025 amendment takes establishments with fewer than 20 workers out of most of the Act, but registration and renewal still apply, with hours, rest, leave, holidays and the rules on women at night.",
    },
    {
      question: "What are the working hours under the Andhra Pradesh Shops and Establishments Act?",
      answer: "Since 3 November 2025, up to 10 hours a day and 48 a week, with 30 minutes' rest after six hours and the day within 12 hours. Overtime is paid at twice the ordinary rate, up to 144 hours a quarter.",
    },
  ],
  sourceIds: [
    "ap-se-act-1988",
    "ap-se-act-2025",
    "ap-se-act-2022",
    "ap-se-rules-1990",
    "ap-se-autorenewal-2021",
    "ap-se-retail-2022",
    "ap-hol-shops-2025",
  ],
  sources: [
    {
      id: "ap-se-act-1988",
      title: "Andhra Pradesh Shops and Establishments Act, 1988, with Acts 36 of 2018, 16 of 2022 and 17 of 2025 appended (section 3: registration; section 4: renewal; sections 9 to 19: hours, rest, spread-over, weekly holiday; section 23: women; sections 30 and 31: leave and holidays; section 37: overtime; section 61: penalties; section 73: exemptions) (PRS copy)",
      number: "Act No. 20 of 1988",
      date: "1988-07-26",
      authority: "Legislature of Andhra Pradesh",
      url: "https://prsindia.org/files/bills_acts/acts_states/andhra-pradesh/1988/1988AP20.pdf",
    },
    {
      id: "ap-se-act-2025",
      title: "Andhra Pradesh Shops and Establishments (Amendment) Act, 2025 (sections 9, 10, 16 and 17: 10 hours a day, rest, spread-over, 144 hours of overtime a quarter; section 23: women at night; section 73(6): fewer than 20 workers), in force from 3 November 2025 by G.O.Ms.No.23",
      number: "Act No. 17 of 2025",
      date: "2025-10-21",
      authority: "Labour, Factories, Boilers and Insurance Medical Services Department, Government of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1762234550288_APShops&EstablishmentAmendment2025.pdf",
    },
    {
      id: "ap-se-act-2022",
      title: "Andhra Pradesh Shops and Establishments (Amendment) Act, 2022 (section 61: fines imposed by an authority; section 63: obstruction)",
      number: "Act No. 16 of 2022",
      date: "2022-10-21",
      authority: "Legislature of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755781086863_APSEAmendmentAct16of2022.pdf",
    },
    {
      id: "ap-se-rules-1990",
      title: "Andhra Pradesh Shops and Establishments Rules, 1990 (rule 3: registration, renewal for one to three years, late fee; Schedule I: fees, as substituted by G.O.Ms.No.65 of 2003)",
      number: "A.P. Shops and Establishments Rules, 1990",
      date: "2003-11-17",
      authority: "Labour Department, Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755844379117_APSERules1990.pdf",
    },
    {
      id: "ap-se-autorenewal-2021",
      title: "Auto-renewal of registration under the Andhra Pradesh Shops and Establishments Act, 1988 on self-certification and online payment of the fee",
      number: "G.O.Ms.No.11, LFB&IMS (Lab-I)",
      date: "2021-08-13",
      authority: "Labour, Factories, Boilers and Insurance Medical Services Department, Government of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755846976065_goms11dt.13.08.2021AutorenewalsofRegistration.pdf",
    },
    {
      id: "ap-se-retail-2022",
      title: "Exemption of retail enterprises from sections 7, 9, 12, 23, 31 and 37 to keep open every day of the year for five years (Andhra Pradesh Gazette, Part I Extraordinary, No. 1440)",
      number: "G.O.Ms.No.32, LFB&IMS (Labour-I)",
      date: "2022-10-31",
      authority: "Labour, Factories, Boilers and Insurance Medical Services Department, Government of Andhra Pradesh",
      url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755844405474_365daysExemption(1).pdf",
    },
  ],
  hub: { register: "Every shop and establishment", fee: "₹30 to ₹2,500 a year by headcount", validity: "1 to 3 years; renewed online" },
  checked: "2026-12-10",
};
