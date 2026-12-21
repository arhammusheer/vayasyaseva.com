import type { SeStateDetail } from "../types";

/**
 * Haryana, read on 10 Dec 2026 against the Punjab Shops and Commercial
 * Establishments Act, 1958 as it applies in Haryana, now the Haryana Shops
 * and Commercial Establishments Act (PRS copy with Haryana Acts 21 of 2004
 * and 13 of 2026 appended, checked against the Labour Department's copy of
 * the Act and Rules: s.2 "night", s.7 hours and overtime, s.8 rest and
 * spread-over, ss.9 to 11 opening hours, close day and off day, s.12
 * holidays, s.14 leave, s.15 wages for off days and leave, s.20 records,
 * s.30 women), the Haryana Shops and Commercial Establishments (Amendment)
 * Act, 2025 (Haryana Act 13 of 2026, Gazette of 5 Feb 2026, in force from
 * 12 Nov 2025: s.1(5) 20 workers, s.7 ten hours and 156 hours of overtime,
 * s.8(1) rest after six hours, new ss.13 and 13A, s.20(5) and (6), ss.20A
 * and 20B, ss.21(2) and 26 penalties), the exemption of 30 Mar 2026 from
 * ss.9 and 10 for shops registered online, the night-shift conditions of
 * 4 Jul 2025 under s.30(3), and the Right to Service notification of
 * 17 Oct 2025 (shop registration in one day).
 *
 * Left out: fee amounts. The Act leaves the fee to the Rules; the
 * department's 1997 fee rule (₹10,000 and ₹5,000 by type of business, nil
 * below ten employees) is not the schedule its portal now charges, and no
 * current fee notification was found. Also left out: the night-shift
 * conditions of 13 Oct 2025 that the 30 Mar 2026 notification names (not
 * found on the department's site), and the exemption of 4 May 2026 from
 * ss.13 and 13A for establishments registered under the OSH Code, which
 * starts only once Haryana's OSH Rules are final (still a draft on
 * 10 Dec 2026).
 */
export const seState: SeStateDetail = {
  slug: "haryana",
  name: "Haryana",
  act: "Haryana Shops and Commercial Establishments Act, 1958",
  registration: {
    tiers: [
      {
        from: 0,
        to: 19,
        action: "intimate",
        fee: "Nil",
        feeAmount: 0,
        note: "An online intimation within one month of starting gives a Basic Information Performa ID.",
      },
      {
        from: 20,
        action: "register",
        fee: "By type of business, as the Rules set",
        note: "The rest of the Act, including its hours, leave and records rules, applies from 20 workers.",
      },
    ],
    counts: "workers employed in the establishment",
    within: "Within one month of starting business",
    validity: "No renewal; valid until amended, cancelled on closing or revoked",
    portal: { name: "Invest Haryana (Haryana Enterprise Promotion Centre)", url: "https://investharyana.in/" },
  },
  day: {
    dailyHours: 10,
    weeklyHours: 48,
    restAfterHours: 6,
    restMinutes: 30,
    spreadOverHours: 12,
    overtime: "Twice the normal rate of wages",
    overtimeCap: "156 hours in a quarter",
    weeklyHoliday: "One off day a week, with wages",
  },
  title: "Shop Registration in Haryana 2026: 20 Workers, Hours",
  description:
    "Haryana shop registration: 20 or more workers register online within a month; fewer than 20 file an intimation. No renewal. 10 hours a day, 48 a week.",
  heading: "Shop and establishment registration in Haryana.",
  lede: "A shop or commercial establishment in Haryana with 20 or more workers registers online within one month of starting; one with fewer than 20 files an online intimation instead. The certificate needs no renewal.",
  glance: [
    { label: "Register from", note: "workers", value: "20", key: true },
    { label: "Below 20", value: "Intimation" },
    { label: "Renewal", value: "None" },
    { label: "Hours", note: "a day", value: "10" },
  ],
  updatedFrom: "Haryana's Shops and Commercial Establishments Act, its 2026 amendment and the Labour Department's notifications",
  figure: {
    heading: "10 hours a day, 48 a week.",
    intro: "Half an hour's rest after six hours, within a spread-over of 12 hours.",
  },
  calculatorNote:
    "Apply on the Invest Haryana portal with Forms F and B; the Labour Department's Right to Service timeline for a shop registration is one day.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "20 or more workers", text: "Apply online for a registration certificate within one month of starting business, with the fee and documents the Rules set." },
        { label: "Fewer than 20 workers", text: "Submit an online intimation within one month of starting. The employer receives a Basic Information Performa ID, and only this duty applies below 20 workers." },
        { label: "Since when", text: "The 20-worker line applies from 12 November 2025, under the amendment Act published on 5 February 2026." },
        { label: "Fee", text: "Charged by type of business, as the Rules set; the portal calculates it. An amended certificate is free." },
        { label: "Validity", text: "The certificate stays valid until it is amended, cancelled when the establishment closes, or revoked. There is no renewal." },
        { label: "Changes", text: "Report any change in the registered details online within seven days." },
        { label: "Closure", text: "Report the closure online within 30 days of closing." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "No more than 10 hours a day or 48 hours a week." },
        { label: "Rest", text: "No more than six hours of work before a rest interval of at least half an hour." },
        { label: "Spread-over", text: "Work and rest together within 12 hours a day." },
        { label: "Overtime", text: "For seasonal or exceptional pressure of work, up to 156 hours in a quarter, paid at twice the normal rate of wages." },
        { label: "Opening hours", text: "A shop registered online in auto mode is exempt from the fixed opening and closing hours and the Sunday close day since 30 March 2026, on the same hours, rest and overtime limits. A copy of the notification is displayed at the staff entrance." },
        { label: "Weekly off", text: "Each employee gets one weekly off. Anyone employed 15 days or more is paid for it." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Earned leave", text: "One day for every 20 days worked. Unused leave carries forward up to 30 days, or 40 for a young person." },
        { label: "Casual and sick leave", text: "Seven days' casual leave and seven days' sick leave a year, with wages." },
        { label: "Holidays", text: "Independence Day, Republic Day and Gandhi Jayanti, and five festival holidays the government notifies, with wages. Work on any of them is paid at double the normal rate." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "The Act", text: "No woman works at night, a period of at least 12 hours that includes 8 p.m. to 6 a.m., unless the establishment holds an exemption." },
        { label: "Who may apply", text: "IT and ITeS firms, banks, hotels of three stars or more, export-oriented units, and logistics and warehousing establishments; since 30 March 2026, also any shop registered online in auto mode." },
        { label: "How", text: "Apply online at least two weeks ahead. The exemption is granted in auto mode on self-certification and lasts one year." },
        { label: "Conditions", text: "For the listed classes: a declaration of each woman's consent, POSH Act compliance and its annual return, lighting inside and around the premises, enough security guards, transport from home and back with security guards, women in batches of at least four, and a doctor or nurse on the shift." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Notices", text: "Display a notice of the close day, working hours and rest interval." },
        { label: "Registers", text: "Keep a record of hours, rest, leave and overtime, and mark attendance within one hour of the start of duty." },
        { label: "Appointment letter", text: "Give every employee an appointment letter bearing their photograph, and take an acknowledgement." },
        { label: "Identity card", text: "Give every worker an identity card." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Not registering", text: "₹3,000 to ₹10,000 for a first violation and ₹5,000 to ₹25,000 for a second, then up to ₹500 a day while it continues." },
        { label: "Records", text: "Up to ₹500 a day; false entries carry ₹3,000 to ₹10,000 for a first violation and ₹5,000 to ₹25,000 for a second." },
        { label: "Obstruction", text: "₹3,000 to ₹10,000." },
        { label: "Anything else", text: "₹3,000 to ₹10,000 for a first violation and ₹5,000 to ₹25,000 for a second, then ₹500 a day." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop registration required in Haryana for fewer than 20 employees?",
      answer: "No certificate is needed below 20 workers. The employer files an online intimation within one month of starting and receives a Basic Information Performa ID. Registration applies from 20 workers.",
    },
    {
      question: "Does a Haryana shop registration certificate need renewal?",
      answer: "No. Since the 2025 amendment, the certificate stays valid until it is amended, cancelled when the establishment closes, or revoked. Changes are reported within seven days and closure within 30 days.",
    },
    {
      question: "What are the working hours under the Haryana Shops Act?",
      answer: "Up to 10 hours a day and 48 a week, with half an hour's rest after six hours and a spread-over of 12 hours. Overtime is paid at twice the normal rate, up to 156 hours a quarter.",
    },
  ],
  sourceIds: [
    "hr-se-act-prs",
    "hr-se-amendment-2026",
    "hr-hol-shops-act",
    "hr-se-exemption-2026",
    "hr-se-night-2025",
    "hr-se-rts-2025",
  ],
  sources: [
    {
      id: "hr-se-act-prs",
      title: "Punjab Shops and Commercial Establishments Act, 1958 as it applies in Haryana, with Haryana Acts 21 of 2004 and 13 of 2026 appended (sections 2, 7, 8, 10 to 15, 20 and 30)",
      number: "Punjab Act 15 of 1958",
      date: "1958-05-01",
      authority: "PRS Legislative Research",
      url: "https://prsindia.org/files/bills_acts/acts_states/haryana/1958/1958HR15.pdf",
    },
    {
      id: "hr-se-amendment-2026",
      title: "Haryana Shops and Commercial Establishments (Amendment) Act, 2025 (section 1(5): 20 workers; sections 7 and 8: ten hours, 156 hours of overtime, rest after six hours; sections 13 and 13A: registration and intimation; sections 20, 20A, 20B, 21 and 26: records and penalties)",
      number: "Haryana Act No. 13 of 2026",
      date: "2026-02-05",
      authority: "Law and Legislative Department, Haryana",
      url: "https://storage.hrylabour.gov.in/uploads/labour_laws/Y2026/March/W1/D02/1772439340.pdf",
    },
    {
      id: "hr-se-exemption-2026",
      title: "Exemption from sections 9 and 10 (opening hours and close day) for shops registered online in auto mode, on conditions of hours, rest and overtime",
      number: "No. 11/26/2025-4Lab",
      date: "2026-03-30",
      authority: "Labour Department, Haryana",
      url: "https://storage.hrylabour.gov.in/uploads/labour_laws/Y2026/March/W4/D30/1774869255.pdf",
    },
    {
      id: "hr-se-night-2025",
      title: "Conditions for employing women in night shifts (8 p.m. to 6 a.m.) under section 30(3), for the classes of establishment in rule 15(2)(iv)",
      number: "No. 11/26/2025-4Lab",
      date: "2025-07-04",
      authority: "Labour Department, Haryana",
      url: "https://storage.hrylabour.gov.in/uploads/labour_laws/Y2025/July/W3/D15/1752569356.pdf",
    },
    {
      id: "hr-se-rts-2025",
      title: "Haryana Right to Service Act, 2014: amendment to the schedule of services (shop registration under the Haryana Shops and Commercial Establishments Act, 1958 in one day)",
      number: "No. 7/31/2014-3AR",
      date: "2025-10-17",
      authority: "General Administration Department (Administrative Reforms), Haryana",
      url: "https://storage.hrylabour.gov.in/uploads/rts/Haryana-Shops-and-Commercial-Establishment-Act-1958-17-10-2025.pdf",
    },
  ],
  hub: { register: "20 or more workers; intimation below 20", fee: "By type of business, as the Rules set", validity: "No renewal" },
  checked: "2026-12-10",
};
