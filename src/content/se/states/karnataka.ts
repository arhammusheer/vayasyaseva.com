import type { SeStateDetail } from "../types";

/**
 * Karnataka, read on 10 Dec 2026 against the Karnataka Shops and Commercial
 * Establishments Act, 1961 (Karnataka Act 8 of 1962) in the PRS copy, which
 * appends the amending Acts up to Karnataka Act 38 of 2026 (s.2(g) employee,
 * contract and piece-rate workers included; s.2(m) night, 8 p.m. to 6 a.m.;
 * s.3 exemptions; s.4 registration within thirty days; ss.5 and 6 changes and
 * closure within fifteen days; s.6A appointment orders; ss.7 to 12 hours,
 * overtime, rest, spread-over, weekly holiday; s.15 leave; s.25 women at
 * night as substituted by Act 40 of 2020; s.30 penalties). Act 8 of 2021:
 * leave carried forward up to 45 days. Act 38 of 2026 (in force on
 * publication, 4 Sep 2026): s.3(1)(k), establishments with ten or more
 * workers already registered under the OSH Code are outside the Act;
 * s.4(5), registration valid until closure; s.4(6) omitted; ss.6-B and 6-C;
 * higher fines in ss.30 and 33; compounding in s.33-A. Fees from the
 * Karnataka Shops and Commercial Establishments (Amendment) Rules, 2024
 * (No. LD 219 LET 2023 of 29 Nov 2024, Gazette Part IVA of 1 Jan 2025),
 * Schedule I, in the copy e-Karmika links. Holidays from the Karnataka
 * Industrial Establishments (National and Festival Holidays) Act, 1963.
 * Left out: s.4(3A), (7) and (8), inserted by Act 28 of 2005, which the PRS
 * copy marks as not brought into force (Act 38 of 2026 amends them anyway);
 * the 24x7 permission for establishments with ten or more employees (no
 * government copy found); the draft Rules of 11 Sep 2025 (not final).
 */
export const seState: SeStateDetail = {
  slug: "karnataka",
  name: "Karnataka",
  act: "Karnataka Shops and Commercial Establishments Act, 1961",
  registration: {
    tiers: [
      { from: 0, to: 0, action: "register", fee: "₹405", feeAmount: 405 },
      { from: 1, to: 9, action: "register", fee: "₹810", feeAmount: 810 },
      { from: 10, to: 19, action: "register", fee: "₹5,400", feeAmount: 5400 },
      { from: 20, to: 49, action: "register", fee: "₹13,500", feeAmount: 13500 },
      { from: 50, to: 99, action: "register", fee: "₹27,000", feeAmount: 27000 },
      { from: 100, to: 250, action: "register", fee: "₹54,000", feeAmount: 54000 },
      { from: 251, to: 500, action: "register", fee: "₹67,500", feeAmount: 67500 },
      { from: 501, to: 1000, action: "register", fee: "₹94,500", feeAmount: 94500 },
      { from: 1001, action: "register", fee: "₹1,01,250", feeAmount: 101250 },
    ],
    counts: "employees, contract, piece-rate and commission workers and apprentices included; not the employer's family",
    within: "Within 30 days of starting work",
    validity: "Valid until the business closes; no renewal (since 4 September 2026)",
    portal: { name: "e-Karmika, Labour Department, Karnataka", url: "https://ekarmika.karnataka.gov.in/ekarmika/Static/Home.aspx" },
  },
  day: {
    dailyHours: 9,
    weeklyHours: 48,
    restAfterHours: 5,
    restMinutes: 60,
    spreadOverHours: 12,
    overtime: "Twice the normal wages",
    overtimeCap: "50 hours in three months; 10 hours a day in all",
    weeklyHoliday: "One whole day a week, with wages",
  },
  title: "Shop Act Registration in Karnataka 2026: Fee, Validity",
  description:
    "Karnataka shops and commercial establishments: register on e-Karmika within 30 days, one fee of ₹405 to ₹1,01,250 by headcount, valid until the business closes.",
  heading: "Shop and establishment registration in Karnataka.",
  lede: "Every shop and commercial establishment in Karnataka registers on e-Karmika within 30 days of starting work, for a fee of ₹405 to ₹1,01,250 by headcount. Since 4 September 2026 the registration is valid until the business closes, with no renewal.",
  glance: [
    { label: "Register within", note: "of starting work", value: "30 days" },
    { label: "Fee", note: "1 to 9 employees", value: "₹810" },
    { label: "Valid", note: "no renewal since Sept 2026", value: "Until closure", key: true },
    { label: "Working day", note: "48 hours a week", value: "9 hours" },
  ],
  updatedFrom: "Karnataka's Act, its amending Acts, the fee rules and e-Karmika",
  figure: {
    heading: "9 hours a day, 48 a week.",
    intro: "The Act's day for an adult: no more than five hours before a rest of an hour, and the whole day within 12 hours.",
  },
  calculatorNote:
    "Apply on e-Karmika in Form A with the fee, paid through Khajane-II. The certificate needs no renewal; report changes and closure online.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "Every shop and commercial establishment, with or without employees. Government offices other than commercial undertakings, banking companies, hospitals and care homes, railway, postal and utility services, and the offices of lawyers and doctors with no more than three employees are outside the Act." },
        { label: "When", text: "Within 30 days of starting work, online with the fee." },
        { label: "Fee", text: "₹405 with no employees, ₹810 for 1 to 9, ₹5,400 for 10 to 19, ₹13,500 for 20 to 49, ₹27,000 for 50 to 99, ₹54,000 for 100 to 250, ₹67,500 for 251 to 500, ₹94,500 for 501 to 1,000 and ₹1,01,250 above 1,000, from 1 January 2025." },
        { label: "Validity", text: "Since 4 September 2026 a registration is valid until the establishment closes or stops business. Before that, a certificate ran for five years and was renewed." },
        { label: "OSH Code", text: "Since 4 September 2026 an establishment with ten or more workers that is already registered under the Occupational Safety, Health and Working Conditions Code is outside the Act. A godown within 100 metres of the main establishment needs no separate registration." },
        { label: "Changes and closure", text: "Report a change in the particulars within 15 days, and a closure within 15 days, online." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "9 hours a day and 48 a week, with no more than five hours before a rest of at least an hour. The day, rest included, ends within 12 hours." },
        { label: "Overtime", text: "Twice the normal wages for work above 9 hours a day or 48 a week. No more than 10 hours a day with overtime, except on days of stock-taking and accounts, and 50 hours of overtime in three months." },
        { label: "Weekly holiday", text: "The establishment closes one day a week, fixed at the start of the year and shown on a notice. Every employee gets one whole day off a week with wages." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Earned leave", text: "One day with wages for every 20 days worked, for an adult. Unused leave is carried forward up to 45 days." },
        { label: "Sick leave", text: "12 days with wages a year, for sickness, an accident or another reasonable cause." },
        { label: "Holidays", text: "Ten paid holidays a year under the Karnataka Industrial Establishments (National and Festival Holidays) Act: 26 January, 1 May, 15 August, 2 October, 1 November and five festivals." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "Night work", text: "A woman who is willing may work at night, between 8 p.m. and 6 a.m., in any shop or commercial establishment. Her consent is taken in writing, and the hours and weekly holiday rules still apply." },
        { label: "Conditions", text: "Free transport from home and back with GPS and security, work on rotation, security guards, separate rest rooms and toilets, and the cost of a crèche. An establishment that breaks the conditions loses its registration." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Certificate", text: "Display the registration certificate prominently in the establishment." },
        { label: "Appointment orders", text: "Give each employee a written appointment order with the designation, wage scale and terms within 30 days of joining." },
        { label: "Documents", text: "Since 4 September 2026, issue a service certificate within seven days of an employee asking for one, and keep no original certificates or documents of an employee." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Fines", text: "Up to ₹3,000 for a first breach of the registration, hours, holiday or leave sections, and up to ₹5,000 after that. At least ₹10,000 for a breach of the rules on children or women at night." },
        { label: "Compounding", text: "The Labour Officer may settle an offence for 50% of the fine the first time and 75% after that, at most twice a year for the same offence. Appeals go to an officer not below Assistant Labour Commissioner within 30 days." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop and establishment registration required for a business with no employees in Karnataka?",
      answer: "Yes. Every shop and commercial establishment registers within 30 days of starting work, with or without employees. With no employees the fee is ₹405.",
    },
    {
      question: "Do I need to renew my shop and establishment registration in Karnataka?",
      answer: "No. Since the amendment of 4 September 2026 a registration is valid until the business closes. Before that, a certificate was valid for five years. The employer still reports changes and closure within 15 days.",
    },
    {
      question: "Are contract workers counted for shop act registration in Karnataka?",
      answer: "Yes. The Act's definition of employee covers people working on permanent, periodical, contract or piece-rate wages, or on commission, so they count towards the headcount that sets the fee.",
    },
  ],
  sourceIds: ["ka-se-act-1961", "ka-se-fees-2024", "ka-hol-act-1963"],
  sources: [
    {
      id: "ka-se-act-1961",
      title: "Karnataka Shops and Commercial Establishments Act, 1961, with the amending Acts appended up to Karnataka Act 38 of 2026 (section 2: definitions; section 3: exemptions; section 4: registration and validity; sections 7 to 12: hours, overtime, rest, spread-over, weekly holiday; section 15: leave; section 25: women at night; sections 30 and 33-A: penalties and compounding) (PRS copy)",
      number: "Karnataka Act No. 8 of 1962",
      date: "2026-09-04",
      authority: "Karnataka State Legislature",
      url: "https://prsindia.org/files/bills_acts/acts_states/karnataka/1962/1962KA8.pdf",
    },
    {
      id: "ka-se-fees-2024",
      title: "Karnataka Shops and Commercial Establishments (Amendment) Rules, 2024: Schedule I, fees by number of employees (Karnataka Gazette, Part IVA, 1 January 2025), in the Labour Department's fee compilation on e-Karmika",
      number: "No. LD 219 LET 2023",
      date: "2024-11-29",
      authority: "Labour Department, Government of Karnataka",
      url: "https://ekarmika.karnataka.gov.in/ekarmika/Documents/Updated%20fee%20structure%20of%20Labour%20department%20all%20Acts.pdf",
    },
  ],
  hub: { register: "Every shop and establishment", fee: "₹405 to ₹1,01,250, once, by headcount", validity: "Until closure (since Sept 2026)" },
  checked: "2026-12-10",
};
