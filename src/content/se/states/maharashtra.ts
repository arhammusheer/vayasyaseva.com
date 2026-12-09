import type { SeStateDetail } from "../types";

/**
 * Maharashtra, read on 10 Dec 2026 against the Maharashtra Shops and
 * Establishments (Regulation of Employment and Conditions of Service) Act,
 * 2017 (Mah. Act LXI of 2017) in the Law and Judiciary Department's gazette
 * copy (s.1(3): the Act for ten or more workers, only s.7 below ten; s.2(26)
 * worker, apprentices excepted; s.3 exclusions; s.6 registration within 60
 * days, valid for the period asked for up to ten years, renewal 30 days
 * before expiry, late fee of half the renewal fee; s.7 intimation; ss.9 and
 * 10 changes and closure; s.12 nine hours a day, 48 a week, half an hour
 * after five; s.13 women at night; s.14 spread-over ten and a half hours;
 * s.15 overtime at twice, 125 hours in three months; s.16 weekly holiday;
 * s.18 leave and eight festival holidays; ss.23 and 24 creche and canteen),
 * the Maharashtra Jan Vishwas (Amendment of Provisions) Act, 2025 (Mah. Act
 * LVI of 2025, gazette of 31 Dec 2025, PRS copy: ss.7(3), 29 and 31 become
 * penalties; ss.31A adjudication and 31B appeal), and the Rules, 2018
 * (No. MSA 11/2017/CR 298/Labour 10, 23 Mar 2018, Labour Department copy:
 * r.4 no fee, only e-service charges; r.5 certificate in Form B within seven
 * working days; rr.8 and 9 intimation in Form F, receipt in Form G; r.10
 * changes within 30 days; r.13 women at night; r.26 Form Q; r.27 annual
 * return in Form R; r.35 Marathi name board).
 *
 * The Maharashtra Shops and Establishments (Amendment) Ordinance, 2025
 * (Mah. Ord. VIII of 2025, 1 Oct 2025, PRS copy) raised the threshold to 20
 * and the day to ten hours. Its replacing Bill (L.A. Bill LXXXIX of 2025)
 * passed the Assembly but not the Council, so the ordinance lapsed six weeks
 * after the legislature reassembled on 8 Dec 2025 (Art. 213(2)(a)); no
 * re-promulgation is among the 2026 ordinances. The page states the 2017
 * limits and says why.
 *
 * Left out: Mah. Act XXIV of 2022 (Marathi name boards, s.36A; no
 * government copy found), the Amendment Rules of 22 Jul 2024 (insurance
 * certificate; no government copy found), the draft Rules of 12 Nov 2025 and
 * March 2026 (not final), and the opening-hours notifications under s.11.
 */
export const seState: SeStateDetail = {
  slug: "maharashtra",
  name: "Maharashtra",
  act: "Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017",
  knownAs: "Shop Act licence",
  registration: {
    tiers: [
      {
        from: 0,
        to: 9,
        action: "intimate",
        fee: "Nil",
        feeAmount: 0,
        note: "Only the intimation section applies below ten workers; the hours and leave sections do not.",
      },
      { from: 10, action: "register", fee: "No fee; online service charge only" },
    ],
    counts: "workers, apprentices excepted",
    within: "Within 60 days of starting",
    validity: "Up to 10 years, as asked for; renew 30 days before expiry",
    portal: { name: "Labour Management System, Labour Department, Maharashtra", url: "https://lms.mahaonline.gov.in/" },
  },
  day: {
    dailyHours: 9,
    weeklyHours: 48,
    restAfterHours: 5,
    restMinutes: 30,
    spreadOverHours: 10.5,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "125 hours in three months",
    weeklyHoliday: "24 hours in a row each week, with wages",
  },
  title: "Shop Act Licence in Maharashtra 2026: Fee, Validity",
  description:
    "Maharashtra Shop Act licence: register online within 60 days from 10 workers, intimation below 10, no fee under the Rules, valid up to 10 years, 9-hour day.",
  heading: "Shops and Establishments in Maharashtra.",
  lede: "An establishment with ten or more workers registers online within 60 days of starting, and one with fewer files a one-time intimation. The Rules set no fee, only an online service charge, and a certificate runs for up to ten years.",
  glance: [
    { label: "Register from", note: "intimation below 10", value: "10 workers", key: true },
    { label: "Fee", note: "online service charge only", value: "None" },
    { label: "Valid", note: "as asked for", value: "Up to 10 years" },
    { label: "Working day", note: "48 hours a week", value: "9 hours" },
  ],
  updatedFrom: "Maharashtra's 2017 Act, its Rules and the Jan Vishwas Act, 2025",
  figure: {
    heading: "9 hours a day, 48 a week.",
    intro: "The Act's day for an adult worker: no more than five hours before a break of half an hour, and the whole day within ten and a half hours.",
  },
  calculatorNote:
    "Apply on the Labour Management System in Form A for a registration, or in Form F for an intimation. The Rules charge no fee, only the online service charge.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "Every establishment with ten or more workers registers. Below ten, the employer files an intimation and gets a receipt, and the rest of the Act does not apply. Government and local authority establishments, the Reserve Bank, and members of the employer's family are outside the Act." },
        { label: "When", text: "Within 60 days of starting, online in Form A, with self-certified documents. The certificate, in Form B, carries a Labour Identification Number." },
        { label: "Fee", text: "Rule 4 says no fee is prescribed under the Act or the Rules. The employer pays only the electronic service charge the government fixes." },
        { label: "Validity", text: "For the period the employer asks for, up to ten years. Apply to renew in Form D at least 30 days before expiry. A renewal filed within 30 days after expiry carries a late fee of half the renewal fee." },
        { label: "Intimation", text: "An establishment with fewer than ten workers files Form F within 60 days of starting, and receives Form G. It files again on closing, within 30 days." },
        { label: "Changes and closure", text: "Report a change in the particulars in Form I within 30 days. Report a closure within 30 days." },
        { label: "The 2025 ordinance", text: "An ordinance of 1 October 2025 raised the threshold to 20 workers and the day to ten hours. Its Bill was not passed by the Legislative Council, so the ordinance lapsed in January 2026 and the 2017 limits on this page apply." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "9 hours a day and 48 a week for an adult worker, with a break of at least half an hour after five hours. The day, breaks included, ends within ten and a half hours, or 12 for intermittent or urgent work." },
        { label: "Overtime", text: "Twice the ordinary rate of wages beyond 9 hours a day or 48 a week, and no more than 125 hours of overtime in three months." },
        { label: "Weekly holiday", text: "An establishment may open every day, but each worker gets at least 24 hours in a row off each week, with wages. A worker who works on the rest day is paid twice and gets a day off within two months." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Casual leave", text: "8 days a year with wages, credited each quarter. Unused casual leave lapses at the end of the year." },
        { label: "Earned leave", text: "One day for every 20 days worked, for a worker who worked 240 days in the year before. A worker employed at least three months gets up to five days for every 60 days worked. Leave accumulates up to 45 days, and leave refused beyond that is paid for." },
        { label: "Festival holidays", text: "Eight paid holidays a year: 26 January, 1 May, 15 August, 2 October and four more agreed with the workers before the year starts. Work on one earns twice the wages and a day off." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "Night work", text: "A woman works between 7 a.m. and 9.30 p.m. With her written consent in Form L she may work between 9.30 p.m. and 7 a.m., where the employer protects her dignity and safety and provides transport to her doorstep." },
        { label: "Conditions", text: "At least three women on a night shift, drivers verified by the police, 12 hours between shifts, and no night work in the 24 weeks around childbirth. The State may prohibit or regulate night work in named businesses or areas." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Registers", text: "Keep the muster-cum-wages register in Form Q, in Marathi or English, and give each worker an identity card." },
        { label: "Annual return", text: "Upload the annual return in Form R online within two months after the year ending 31 December." },
        { label: "Name board", text: "Display the establishment's name board in Marathi." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Penalties", text: "Since 31 December 2025 most breaches carry a penalty, not a fine on conviction: up to ₹1 lakh, plus up to ₹2,000 a day while it continues, and up to ₹2 lakh for a repeat. Failing to file the intimation carries a penalty of ₹1,000." },
        { label: "Adjudication", text: "An officer not below Government Labour Officer imposes the penalty after a hearing. An appeal lies to a Deputy Commissioner of Labour within 60 days." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a shop act licence required for a business with fewer than 10 workers in Maharashtra?",
      answer: "No licence is required, but the employer files a one-time intimation in Form F on the Labour Management System within 60 days of starting. There is no fee and nothing to renew.",
    },
    {
      question: "What is the fee for shop act registration in Maharashtra?",
      answer: "The Rules prescribe no fee for registration or renewal. The employer pays only the electronic service charge for the online service.",
    },
    {
      question: "Did Maharashtra raise the shop act limit to 20 workers?",
      answer: "An ordinance of October 2025 did, with a ten-hour day, but its Bill was not passed by the Legislative Council and the ordinance lapsed in January 2026. The 2017 Act's limits apply: ten workers and a nine-hour day.",
    },
  ],
  sourceIds: ["mh-hol-se-act-2017", "mh-se-rules-2018", "mh-se-janvishwas-2025", "mh-se-ord-2025"],
  sources: [
    {
      id: "mh-se-rules-2018",
      title: "Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Rules, 2018 (rule 4: no fee, service charges only; rules 5 to 9: registration, renewal and intimation in Forms A to G; rule 13: women at night; rules 26 and 27: register in Form Q and annual return in Form R)",
      number: "No. MSA 11/2017/CR 298/Labour 10",
      date: "2018-03-23",
      authority: "Industries, Energy and Labour Department, Government of Maharashtra",
      url: "https://mahakamgar.maharashtra.gov.in/Site/Upload/PDF/Regulation_of_Employment_Conditions_of_Service_Rules_2018.pdf",
    },
    {
      id: "mh-se-janvishwas-2025",
      title: "Maharashtra Jan Vishwas (Amendment of Provisions) Act, 2025, Schedule entry 7: the Shops and Establishments Act's fines become penalties, with adjudication and appeal (sections 7(3), 29, 31, 31A and 31B) (PRS copy)",
      number: "Mah. Act No. LVI of 2025",
      date: "2025-12-31",
      authority: "Maharashtra State Legislature",
      url: "https://prsindia.org/files/bills_acts/acts_states/maharashtra/2025/Act56of2025MH.pdf",
    },
    {
      id: "mh-se-ord-2025",
      title: "Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) (Amendment) Ordinance, 2025: 20 workers and a ten-hour day; lapsed in January 2026 when its Bill was not passed by both Houses (PRS copy)",
      number: "Mah. Ord. No. VIII of 2025",
      date: "2025-10-01",
      authority: "Governor of Maharashtra",
      url: "https://prsindia.org/files/bills_acts/bills_states/maharashtra/2025/Ord8of2025MH.pdf",
    },
  ],
  hub: { register: "10 or more workers; intimation below 10", fee: "No fee; online service charge only", validity: "Up to 10 years, then renew" },
  checked: "2026-12-10",
};
