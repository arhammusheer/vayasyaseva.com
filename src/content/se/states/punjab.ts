import type { SeStateDetail } from "../types";

/**
 * Punjab, read on 10 Dec 2026 against the Punjab Shops and Commercial
 * Establishments Act, 1958 (Labour Department's copy: s.2 "employee" and
 * "night", s.7 hours and overtime, s.8 rest and spread-over, ss.9 to 11
 * opening hours, close day and off day, s.12 holidays, s.14 leave, s.15
 * wages for off days, s.20 records, s.30 women), the amending Acts as PRS
 * appends them from the Punjab Gazette: Punjab Act 23 of 2015 (s.30, women
 * at night by notification) and Punjab Act 12 of 2025 (Gazette of
 * 29 Aug 2025, in force on publication: s.1(4) 20 workers, s.6(4), s.7 ten
 * hours and 144 hours of overtime, s.8(2) spread-over of 12 hours, new
 * ss.13 and 13-A, s.21(2), s.26, new s.26-A, the area Schedule omitted;
 * checked against the Bill as passed by the Vidhan Sabha), the Labour
 * Department's notifications of 30 Jul 2025 (women at night, scanned and
 * read by OCR) and 24 Sep 2026 (all shops and establishments may open on
 * all 365 days, sections 9 and 10(1) waived), and the department's service
 * page (no fee; certificate within 24 hours).
 *
 * Left out: a fixed term for the certificate. The new s.13(3) issues it
 * "for a duration as prescribed", the yearly renewal of the old s.13(2)(ii)
 * went with the substitution, and the Rules had not been amended to set a
 * term by 10 Dec 2026. Also left out: the conditions of the 17 Jun 2025
 * exemption (one hour's rest after five hours, women not after 8 p.m.),
 * which the 24 Sep 2026 notification continues but does not repeat; and
 * the Punjab OSHWC Rules, 2026, which say nothing about this Act's
 * registration.
 */
export const seState: SeStateDetail = {
  slug: "punjab",
  name: "Punjab",
  act: "Punjab Shops and Commercial Establishments Act, 1958",
  registration: {
    tiers: [
      {
        from: 0,
        to: 19,
        action: "intimate",
        fee: "Nil",
        feeAmount: 0,
        note: "Only the intimation of business applies below 20 workers.",
      },
      {
        from: 20,
        action: "register",
        fee: "Nil",
        feeAmount: 0,
        note: "The rest of the Act, including its hours, leave and records rules, applies from 20 workers.",
      },
    ],
    counts: "workers employed in the shop or establishment",
    within: "Within six months of starting business",
    validity: "No yearly renewal since 2025; the Act leaves the period to the Rules, which have not set it yet",
    portal: { name: "Punjab Labour Department e-Portal", url: "https://pblabour.gov.in/ePortal/" },
  },
  day: {
    dailyHours: 10,
    weeklyHours: 48,
    restAfterHours: 5,
    restMinutes: 30,
    spreadOverHours: 12,
    overtime: "Twice the normal rate of wages",
    overtimeCap: "144 hours in a quarter",
    weeklyHoliday: "One off day a week, with wages",
  },
  title: "Shop Registration in Punjab 2026: 20 Workers, No Fee",
  description:
    "Punjab shop registration: 20 or more workers register free within six months; fewer than 20 file an intimation. 10 hours a day, 48 a week, 144 overtime hours.",
  heading: "Shops and Establishments in Punjab.",
  lede: "A shop or commercial establishment in Punjab with 20 or more workers registers within six months of starting, free of charge; one with fewer than 20 gives an intimation of business instead. The certificate is issued within 24 hours or is treated as granted.",
  glance: [
    { label: "Register from", note: "workers", value: "20", key: true },
    { label: "Below 20", value: "Intimation" },
    { label: "Fee", value: "Nil" },
    { label: "Hours", note: "a day", value: "10" },
  ],
  updatedFrom: "the Punjab Shops and Commercial Establishments Act, its 2025 amendment and the Labour Department's notifications",
  figure: {
    heading: "10 hours a day, 48 a week.",
    intro: "Half an hour's rest after five hours, within a spread-over of 12 hours.",
  },
  calculatorNote:
    "Apply on the Punjab Labour Department's e-Portal or through Invest Punjab. The department charges no fee, and the certificate is issued within 24 hours.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "20 or more workers", text: "Apply for a registration certificate within six months of starting business." },
        { label: "Fewer than 20 workers", text: "Give an intimation of business to the Inspector within six months of starting. Only this duty applies below 20 workers; the rest of the Act applies once the count reaches 20." },
        { label: "Since when", text: "The 20-worker line applies from 29 August 2025, when the amendment Act was published. The Act now covers the whole state, not only listed towns." },
        { label: "Fee", text: "None. The Labour Department charges no fee for registration." },
        { label: "Certificate", text: "Issued within 24 hours of a complete application. If it is not issued in that time, it is treated as granted. Display it prominently." },
        { label: "Validity", text: "The amendment of 2025 removed the yearly renewal from the Act and left the certificate's period to the Rules. The Rules had not been amended to set one on 10 December 2026." },
        { label: "Changes and closure", text: "Report any change in the registered details within 30 days, and closure within 30 days of closing." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "No more than 10 hours a day or 48 hours a week." },
        { label: "Rest", text: "No more than five hours of work before a rest interval of at least half an hour." },
        { label: "Spread-over", text: "Work and rest together within 12 hours a day." },
        { label: "Overtime", text: "For seasonal or exceptional pressure of work, up to 144 hours in a quarter, paid at twice the normal rate of wages." },
        { label: "Opening days", text: "Since 24 September 2026, every shop and establishment registered under the Act may stay open on all 365 days, free of the fixed opening hours and the Sunday close day, until the government withdraws the exemption." },
        { label: "Off day", text: "Each employee gets one day off a week. Anyone employed 15 days or more is paid for it." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Earned leave", text: "One day for every 20 days worked. Unused leave carries forward up to 30 days, or 40 for a young person." },
        { label: "Casual and sick leave", text: "Seven days' casual leave and seven days' sick leave a year, with wages." },
        { label: "Holidays", text: "Independence Day, Republic Day and Gandhi Jayanti, and three festival holidays the government notifies, with wages. Work on any of them is paid at double the normal rate." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "The Act", text: "No woman works at night, a period of at least 12 hours that includes 8 p.m. to 6 a.m., unless the government allows it by notification." },
        { label: "Exemption", text: "Since 30 July 2025, any shop or establishment registered under the Act may employ women at night with their consent. Apply online with an undertaking; the exemption is issued within 24 hours, free, and lasts until withdrawn." },
        { label: "Conditions", text: "POSH Act compliance, lit premises with power backup, women in a batch of at least five or two-thirds of the shift, CCTV with 45 days of recordings, two women security staff, safe transport with vehicle logs, and a grievance meeting every eight weeks." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Notices", text: "Display a notice of the close day, working hours and rest interval." },
        { label: "Registers", text: "Keep a record of hours, rest, leave and overtime, and mark attendance within one hour of the start of duty." },
        { label: "Photograph", text: "Keep a photograph of each employee who has completed three months' continuous service." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "General", text: "Breaking the Act or its rules where no other penalty is set, including not registering: ₹500 to ₹2,000 for a first offence and ₹3,000 to ₹30,000 for a later one, with ₹500 a day while it continues." },
        { label: "Young persons", text: "₹1,000 to ₹25,000 for a first offence and ₹5,000 to ₹50,000 for a second, with ₹1,000 a day while it continues." },
        { label: "Obstruction", text: "₹1,000 to ₹10,000 for a first offence and ₹3,000 to ₹50,000 for a second, with ₹500 a day while it continues." },
        { label: "Compounding", text: "An authority the government appoints may settle offences for a composition fee up to the maximum fine. A repeat more than a year later counts as a first offence." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop registration required in Punjab for fewer than 20 employees?",
      answer: "No certificate is needed below 20 workers. The employer gives an intimation of business to the Labour Inspector within six months of starting. Registration applies once the business has 20 or more workers.",
    },
    {
      question: "What is the fee for shop and establishment registration in Punjab?",
      answer: "None. The Punjab Labour Department charges no fee for registering a shop or commercial establishment, and the certificate is issued within 24 hours or treated as granted.",
    },
    {
      question: "Can shops in Punjab stay open on Sundays and at night?",
      answer: "Yes. Since 24 September 2026, every registered shop and establishment may open on all 365 days. Each employee still gets one day off a week, and women may work at night only with their consent under the July 2025 conditions.",
    },
  ],
  sourceIds: [
    "pb-hol-shops-act-1958",
    "pb-se-act-prs",
    "pb-se-service",
    "pb-se-365-days-2026",
    "pb-se-night-2025",
  ],
  sources: [
    {
      id: "pb-se-act-prs",
      title: "Punjab Shops and Commercial Establishments Act, 1958 with Punjab Acts 23 of 2015 and 12 of 2025 appended (Act 12 of 2025: section 1(4), 20 workers; section 7, ten hours and 144 hours of overtime; section 8, spread-over of 12 hours; sections 13 and 13-A, registration and intimation; sections 6, 21, 26 and 26-A, penalties and compounding)",
      number: "Punjab Act 15 of 1958; Punjab Act No. 12 of 2025",
      date: "2025-08-29",
      authority: "PRS Legislative Research, from the Punjab Government Gazette",
      url: "https://prsindia.org/files/bills_acts/acts_states/punjab/1958/1958PB15.pdf",
    },
    {
      id: "pb-se-service",
      title: "Registration under the Punjab Shops and Commercial Establishments Act, 1958: no fee; certificate within 24 hours",
      number: "Labour Department service page",
      date: "2026-12-10",
      authority: "Labour Department, Punjab",
      url: "https://pblabour.gov.in/Service/ShopsCommercial",
    },
    {
      id: "pb-se-365-days-2026",
      title: "Exemption of all shops and establishments from section 9 and section 10(1): open on all 365 days of the year",
      number: "No. Labour-LabOPSCA/2/2024-5L/455",
      date: "2026-09-24",
      authority: "Labour Department, Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/6e1b2b17-7956-4e0d-a7be-172fa6dad104_exemption%20from%20the%20provisions%20of%20section%209%20and%20section%2010%281%29.pdf",
    },
    {
      id: "pb-se-night-2025",
      title: "Exemption from section 30 for all registered shops and establishments to employ women in night shifts, with consent, on conditions",
      number: "No. Labour-LabOPSCA/2/2021-5L/656",
      date: "2025-07-30",
      authority: "Labour Department, Punjab",
      url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/b7bc2910-830a-42d0-811c-1c41f66dabf9_Notification%20Shop%20and%20Commercial%20Establishment%20Act%201958.pdf",
    },
  ],
  hub: { register: "20 or more workers; intimation below 20", fee: "Nil", validity: "No yearly renewal" },
  checked: "2026-12-10",
};
