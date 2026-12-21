import type { SeStateDetail } from "../types";

/**
 * Tamil Nadu, read on 10 Dec 2026 against the Tamil Nadu Shops and
 * Establishments Act, 1947 (Tamil Nadu Act XXXVI of 1947) in the PRS copy,
 * a scan read by OCR that appends the amending Acts 18 of 1999, 44 of
 * 2008, 27 of 2018, 25 and 26 of 2021, 20 and 21 of 2023 and 39 of 2025
 * (s.3 registration as substituted by Act 21 of 2023: ten or more workers,
 * within six months, certificate in 24 hours or deemed granted, changes
 * and closure within 30 days; ss.9 and 14 hours and overtime as amended
 * by Act 27 of 2018; ss.10 and 15 spread-over; ss.11 and 16 weekly
 * closing and holiday; ss.18 and 19 young persons; s.25 leave; s.31
 * overtime pay; ss.22-B to 22-E amenities, Act 20 of 2023). G.O. Ms.
 * No. 54 of 2 Jul 2024 brought Acts 27 of 2018 and 20 of 2023 into force
 * that day; G.O. Ms. No. 55 of the same day amended the Rules, 1948 (r.2A
 * Form Y online with ₹100; r.2B Form Z certificate; r.2C existing
 * establishments; r.18 fine up to ₹2,000). G.O. Ms. No. 93 of 29 Aug
 * 2025 (r.16-D, annual return in Form ZC by 31 January). G.O.(D) No. 207
 * of 8 May 2025 (24x7 for ten or more persons, from 5 Jun 2025) and
 * G.O.(Rt.) No. 231 of 24 Aug 2026 (every establishment exempt from
 * s.11(1), open all days, from 24 Aug 2026). Holidays from the Tamil Nadu
 * Industrial Establishments (National, Festival and Special Holidays) Act,
 * 1958, as the holidays page gives them.
 *
 * Left out: the fines in the Act's own s.45, which the PRS scan shows only
 * in their pre-1999 form and which later Acts may have raised (the page
 * describes penalties without them); Act 39 of 2025's new Chapter IX is
 * given as passed but not in force, since no commencement notification was
 * found in the Labour Welfare and Skill Development Department's G.O.s or
 * the Gazette. The Act has no women-at-night section; the night rules come
 * from the two G.O.s. Opening and closing hours under s.7 orders are not
 * given.
 */
export const seState: SeStateDetail = {
  slug: "tamil-nadu",
  name: "Tamil Nadu",
  act: "Tamil Nadu Shops and Establishments Act, 1947",
  registration: {
    tiers: [
      {
        from: 0,
        to: 9,
        action: "none",
        fee: "Nil",
        feeAmount: 0,
        note: "No registration below ten workers; the Act's hours, holiday and leave rules still apply.",
      },
      { from: 10, action: "register", fee: "₹100", feeAmount: 100, note: "Paid once, online with Form Y." },
    ],
    counts: "workers ordinarily employed, contract workers included",
    within: "Within six months of starting business",
    validity: "No renewal; the certificate lasts for the life of the business",
    portal: { name: "Labour Department, Tamil Nadu: online services", url: "https://labour.tn.gov.in/services/users/login" },
  },
  day: {
    dailyHours: 8,
    weeklyHours: 48,
    restAfterHours: 4,
    restMinutes: 60,
    spreadOverHours: 12,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "10½ hours a day and 57 a week in all",
    weeklyHoliday: "One whole day a week, with wages",
  },
  title: "Shop Act Registration in Tamil Nadu 2026: Form Y, Fee",
  description:
    "Tamil Nadu shops and establishments with 10 or more workers register online in Form Y within six months: ₹100 once, certificate in 24 hours, no renewal.",
  heading: "Shop and establishment registration in Tamil Nadu.",
  lede: "A shop or establishment in Tamil Nadu with ten or more workers, contract workers included, registers online in Form Y within six months of starting business. The fee is ₹100, the certificate comes within 24 hours, and there is no renewal.",
  glance: [
    { label: "Registers from", note: "contract workers included", value: "10 workers", key: true },
    { label: "Fee", note: "once, with Form Y", value: "₹100" },
    { label: "Renewal", note: "valid for the life of the business", value: "None" },
    { label: "Working day", note: "48 hours a week", value: "8 hours" },
  ],
  updatedFrom: "Tamil Nadu's Shops and Establishments Act, its amending Acts, the Rules and the Labour Welfare and Skill Development Department's G.O.s",
  figure: {
    heading: "8 hours a day, 48 a week.",
    intro: "The Act's day for an adult: no more than four hours before an hour's rest, and the whole day within 12 hours.",
  },
  calculatorNote:
    "Apply on the Labour Department's portal in Form Y with ₹100. The certificate in Form Z is issued within 24 hours, or the registration is deemed granted; it is not renewed.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "The employer of every shop and establishment with ten or more workers. Below ten there is no registration, but the rest of the Act applies." },
        { label: "When", text: "Within six months of starting business, online in Form Y with ₹100. Establishments already running on 2 July 2024 had a year to apply." },
        { label: "Certificate", text: "The Inspector issues the certificate in Form Z within 24 hours. If it is not issued, the registration is deemed granted. Display it in the establishment." },
        { label: "Validity", text: "No renewal. The five-year renewal the 2018 amendment first set was dropped before it came into force." },
        { label: "Changes and closure", text: "Report a change in the particulars online within 30 days, with the fee, and a closure within 30 days." },
        { label: "Annual return", text: "Since 2025 every establishment files one combined annual return in Form ZC on the portal by 31 January." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "8 hours a day and 48 a week. No more than four hours before a rest of at least an hour; the day, rest included, ends within 12 hours." },
        { label: "Overtime", text: "Allowed while the total stays within 10½ hours a day and 57 a week, at twice the ordinary rate of wages." },
        { label: "Weekly holiday", text: "Every employee gets one whole day off a week, with no cut in wages. The Act also closes each shop one day a week, but from 24 August 2026, for three years, every shop and establishment may open on all days if it gives each employee a weekly holiday by rotation, shown in Form S." },
        { label: "24 hours", text: "From 5 June 2025, for three years, shops and establishments with ten or more persons may stay open round the clock. Wages, overtime included, go to the employee's bank account, and the day's holidays and leave are posted daily." },
        { label: "Young persons", text: "Young persons, aged 14 to 16, work only between 6 a.m. and 7 p.m., no more than 7 hours a day and 42 a week, and no overtime." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Earned leave", text: "12 days with wages after 12 months' continuous service, accumulated up to 24 days." },
        { label: "Sick and casual", text: "12 days of sick leave and 12 days of casual leave with wages each year." },
        { label: "Holidays", text: "Nine paid holidays a year under the Tamil Nadu Industrial Establishments (National, Festival and Special Holidays) Act, 1958: 26 January, 1 May, 15 August, 2 October and five festivals." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "Under the G.O.s", text: "The Act sets no night limit for women. In shops using the 24-hour or all-days permission, women do not work beyond 8 p.m. in normal circumstances; with their written consent they may work between 8 p.m. and 6 a.m., with their dignity, honour and safety protected." },
        { label: "Conditions", text: "Transport for women working shifts, with a notice of it at the main entrance; rest rooms, washrooms and lockers; and an Internal Complaints Committee under the POSH Act." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Display", text: "The registration certificate, the weekly holiday details in Form S where the shop opens all days, and the daily list of employees on holiday or leave." },
        { label: "Amenities", text: "Since 2 July 2024: drinking water, latrines and urinals, a rest and lunch room, and first aid boxes in the establishment." },
        { label: "Name board", text: "Form Y asks whether the name board is in Tamil, as rule 15 of the Rules requires." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Rules", text: "Up to ₹2,000 for breaking the Rules, since 2 July 2024." },
        { label: "2025 Act", text: "The Tamil Nadu Shops and Establishments (Amendment) Act, 2025 sets up to ₹5,000 for a first contravention and ₹10,000 for a repeat within three years, with compounding and appeals. It takes effect on a date the Government notifies; none had been notified by 10 December 2026." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop and establishment registration mandatory in Tamil Nadu for less than 10 employees?",
      answer: "No. Since 2 July 2024 only shops and establishments with ten or more workers, contract workers included, register. Smaller ones still follow the Act's rules on hours, weekly holidays and leave.",
    },
    {
      question: "What is the fee for Form Y registration in Tamil Nadu?",
      answer: "₹100, paid online with Form Y on the Labour Department's portal. The certificate in Form Z is issued within 24 hours, or the registration is deemed granted.",
    },
    {
      question: "Does Tamil Nadu shop registration need renewal?",
      answer: "No. The certificate has no renewal and lasts for the life of the business. Changes and closure are reported online within 30 days, and an annual return in Form ZC is due by 31 January.",
    },
  ],
  sourceIds: [
    "tn-se-act-1947",
    "tn-se-commencement-2024",
    "tn-se-rules-2024",
    "tn-se-annual-return-2025",
    "tn-se-24x7-2025",
    "tn-se-all-days-2026",
    "tn-hol-dish-charter",
  ],
  sources: [
    {
      id: "tn-se-act-1947",
      title: "Tamil Nadu Shops and Establishments Act, 1947, with the amending Acts appended up to Tamil Nadu Act 39 of 2025 (section 3: registration, as substituted by Act 21 of 2023; sections 9 to 11 and 14 to 16: hours, overtime, spread-over, weekly holiday; sections 18 and 19: young persons; section 25: leave; section 31: overtime pay; Chapter IX: penalties as substituted by Act 39 of 2025, not yet in force) (PRS copy)",
      number: "Tamil Nadu Act XXXVI of 1947",
      date: "2025-06-06",
      authority: "Tamil Nadu Legislative Assembly",
      url: "https://prsindia.org/files/bills_acts/acts_states/tamil-nadu/1947/1947TN36.pdf",
    },
    {
      id: "tn-se-commencement-2024",
      title: "Tamil Nadu Shops and Establishments (Amendment) Acts 27 of 2018 and 20 of 2023 brought into force on 2 July 2024 (Tamil Nadu Government Gazette Extraordinary No. 216, Part II, Section 2)",
      number: "G.O. Ms. No. 54, Labour Welfare and Skill Development (K2)",
      date: "2024-07-02",
      authority: "Labour Welfare and Skill Development Department, Government of Tamil Nadu",
      url: "https://stationeryprinting.tn.gov.in/extraordinary/2024/216_Ex_II_2_2024.pdf",
    },
    {
      id: "tn-se-rules-2024",
      title: "Tamil Nadu Shops and Establishments (Amendment) Rules, 2024 (rule 2A: Form Y online with ₹100; rule 2B: Form Z within 24 hours; rule 2C: existing establishments; rule 18: fine up to ₹2,000) (Tamil Nadu Government Gazette Extraordinary No. 217, Part III, Section 1(a))",
      number: "G.O. Ms. No. 55, Labour Welfare and Skill Development (K2); SRO A-13(e)/2024",
      date: "2024-07-02",
      authority: "Labour Welfare and Skill Development Department, Government of Tamil Nadu",
      url: "https://stationeryprinting.tn.gov.in/extraordinary/2024/217_Ex_III_1a_2024.pdf",
    },
    {
      id: "tn-se-annual-return-2025",
      title: "Tamil Nadu Shops and Establishments (Amendment) Rules, 2025 (rule 16-D: combined annual return in Form ZC on the portal by 31 January) (Tamil Nadu Government Gazette No. 38, Part III, Section 1(a), 24 September 2025)",
      number: "G.O. Ms. No. 93, Labour Welfare and Skill Development; SRO A-23/2025",
      date: "2025-08-29",
      authority: "Labour Welfare and Skill Development Department, Government of Tamil Nadu",
      url: "https://www.stationeryprinting.tn.gov.in/gazette/2025/38_III_1a_2025.pdf",
    },
    {
      id: "tn-se-24x7-2025",
      title: "Shops and establishments employing ten or more persons permitted to keep open 24x7 on all days for three years from 5 June 2025, on conditions (Tamil Nadu Government Gazette Extraordinary No. 214, Part II, Section 2)",
      number: "G.O.(D) No. 207, Labour Welfare and Skill Development (K2); No. II(2)/LWSD/441(a)/2025",
      date: "2025-05-08",
      authority: "Labour Welfare and Skill Development Department, Government of Tamil Nadu",
      url: "https://stationeryprinting.tn.gov.in/extraordinary/2025/214_Ex_II_2_2025.pdf",
    },
    {
      id: "tn-se-all-days-2026",
      title: "All shops and establishments exempted from section 11(1) and permitted to open on all days of the year for three years from 24 August 2026, on conditions (Tamil Nadu Government Gazette Extraordinary No. 356, Part II, Section 2)",
      number: "G.O.(Rt.) No. 231, Labour Welfare and Skill Development; No. II(2)/LWSD/652(a)/2026",
      date: "2026-08-24",
      authority: "Labour Welfare and Skill Development Department, Government of Tamil Nadu",
      url: "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/356_Ex_II_2_2026.pdf",
    },
  ],
  hub: { register: "10 or more workers", fee: "₹100, once", validity: "No renewal" },
  checked: "2026-12-10",
};
