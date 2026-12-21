import type { SeStateDetail } from "../types";

/**
 * Uttarakhand, read on 10 Dec 2026 against the Uttarakhand Shops and
 * Establishments (Regulation of Employment and Conditions of Service) Act,
 * 2017 (Uttarakhand Act 3 of 2018): the Hindi text in the Gazette with
 * Uttarakhand Act 6 of 2026 appended (PRS copy) and the English text (PRS
 * copy). Sections read: s.1(2) application, s.3 exemptions, s.5
 * registration and labour identification number, s.6 women, s.8 hours,
 * rest, spread-over and overtime, s.9, s.10 weekly holiday, s.11 leave and
 * festival holidays, s.19 return, ss.20 to 24 penalties and compounding.
 * Act 6 of 2026 (assent 15 Apr 2026, Gazette 17 Apr 2026, in force at once;
 * it repeals Ordinance 4 of 2025 of 15 Dec 2025) puts the Act's application
 * at twenty or more employees, the day at ten hours with rest after six,
 * the shift (rest included) at twelve hours and overtime at 144 hours in
 * three months. Also read: the Uttarakhand Shops and Establishment Rules,
 * 2022 (No. 522/VIII-1/22-32(Labour)/2016 T.C., 22 Nov 2022: rules 3 to 6,
 * 8 to 11, 14, 16 to 19, 24, 25, 30), the Labour Department's notification
 * of 8 Dec 2025 on women at night (in its bundle of 31 Mar 2026), and its
 * notification of 17 Feb 2026 that the Act sets no opening or closing
 * hours.
 *
 * Left out: section 21 (accident causing serious injury or death). The
 * Uttarakhand Act 12 of 2022 that changes it to a fine only starts on a
 * date the government notifies, and no commencement notification was
 * found. Also left out: the e-service charge the Rules mention (set by
 * the portal, not the Rules). Not settled by the text: section 5 and rules
 * 3 and 6 still say ten workers (registration) and fewer than ten
 * (intimation), but since the 2025 ordinance the Act itself applies only
 * from twenty employees, so the page gives twenty and says why.
 */
export const seState: SeStateDetail = {
  slug: "uttarakhand",
  name: "Uttarakhand",
  act: "Uttarakhand Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017",
  registration: {
    tiers: [
      {
        from: 0,
        to: 19,
        action: "none",
        fee: "Nil",
        feeAmount: 0,
        note: "Since 15 December 2025 the Act applies only to shops and establishments with 20 or more employees.",
      },
      {
        from: 20,
        action: "register",
        fee: "Nil",
        feeAmount: 0,
        note: "The Rules set no fee; the portal may charge an e-service charge.",
      },
    ],
    counts: "employees in the shop or establishment; the registration form also asks for the number of contract workers",
    within: "Within six months of the Act applying to the shop or establishment",
    validity: "No renewal; the registration lasts for the life of the business",
    portal: { name: "Labour Department's LAMS portal", url: "https://lamslabour.uk.gov.in/" },
  },
  day: {
    dailyHours: 10,
    weeklyHours: 48,
    restAfterHours: 6,
    restMinutes: 30,
    spreadOverHours: 12,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "144 hours in three months",
    weeklyHoliday: "At least 24 hours in a row each week, with wages",
  },
  title: "Shop Registration in Uttarakhand 2026: 20+, No Fee",
  description:
    "Uttarakhand shop registration: the Act applies from 20 employees, registration is free and needs no renewal. 10 hours a day, 48 a week, overtime at twice.",
  heading: "Shop and establishment registration in Uttarakhand.",
  lede: "A shop or establishment in Uttarakhand with 20 or more employees registers online and receives a labour identification number. There is no fee and no renewal.",
  glance: [
    { label: "Register from", note: "employees", value: "20", key: true },
    { label: "Fee", value: "Nil" },
    { label: "Renewal", value: "None" },
    { label: "Hours", note: "a day", value: "10" },
  ],
  updatedFrom: "Uttarakhand's Shops and Establishments Act, 2017, its 2026 amendment, the 2022 Rules and the Labour Department's notifications",
  figure: {
    heading: "10 hours a day, 48 a week.",
    intro: "Half an hour's rest after six hours, and no more than 12 hours in a shift, rest included.",
  },
  calculatorNote:
    "Apply online in Form A on the Labour Department's LAMS portal or through the Invest Uttarakhand single window. The Rules give the facilitator 24 working hours to issue the certificate in Form B.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "20 or more employees", text: "Apply online in Form A for registration and a labour identification number, within six months of the Act applying to the shop or establishment." },
        { label: "Fewer than 20", text: "Since 15 December 2025 the Act applies only from 20 employees, so a smaller shop has no registration or intimation under it." },
        { label: "Older text", text: "Section 5 and the 2022 Rules still speak of ten workers, and of an intimation in Form D below ten. The 2026 amendment changed the Act's application to 20 but did not reword these." },
        { label: "Certificate", text: "The facilitator signs the certificate in Form B within 24 working hours of the application reaching the dashboard." },
        { label: "Fee", text: "No fee is prescribed. The employer pays only the e-service charge the government fixes." },
        { label: "Validity", text: "The Rules say the registration is for the whole time. There is no renewal." },
        { label: "Changes", text: "Report any change in Form G within 30 days." },
        { label: "Closure", text: "Inform the facilitator in Form H on closing the business permanently." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "No more than 10 hours a day or 48 hours a week." },
        { label: "Rest", text: "No more than six hours of work before a rest interval of at least half an hour." },
        { label: "Shift", text: "No more than 12 hours in a shift, rest included." },
        { label: "Overtime", text: "Work beyond 10 hours a day or 48 a week is paid at twice the ordinary rate of wages, up to 144 hours in three months." },
        { label: "Weekly holiday", text: "At least 24 hours in a row off each week, with wages. Work on that day earns a compensatory holiday within two months and pay at twice the rate." },
        { label: "Opening hours", text: "The Act sets no opening or closing hours, and a shop may stay open round the clock. Each employee's hours and leave stay as the Act sets them." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Casual leave", text: "Eight days a year, credited each quarter." },
        { label: "Earned leave", text: "One day for every 20 days worked, after 240 days in a year. Leave accumulates up to 45 days; refused leave above that is paid." },
        { label: "Festival holidays", text: "Eight paid holidays a year: Republic Day, Independence Day and Gandhi Jayanti, and five agreed between employer and employees." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "The Act", text: "Women work between 6 a.m. and 9 p.m. They may work from 9 p.m. to 6 a.m. with their consent in Form J, where the employer provides for their safety and transport home." },
        { label: "Conditions", text: "Under the notification of 8 December 2025: written consent, maternity protections, information to the labour officer and the police station, GPS-tracked transport with a panic button to the residence, verified drivers, toilets, changing rooms and drinking water, and compliance with the POSH Act." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Notice", text: "Display the hours of work, rest interval and weekly holiday in Form K, on the premises and on the website if there is one." },
        { label: "Registers", text: "Keep a muster roll cum wages register in Form O and a leave book in Form M, in Hindi or English." },
        { label: "Annual return", text: "File the annual return in Form P online within two months of the end of the calendar year." },
        { label: "Name board", text: "Display the name board in Hindi in Devanagari script and in English." },
        { label: "Identity card", text: "Give every employee an identity card with an emergency contact number." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "Any breach", text: "A fine of up to ₹2 lakh, and up to ₹2,000 a day while it continues, with the total capped at ₹2,000 for each worker employed." },
        { label: "Repeat", text: "A fine of ₹1 lakh to ₹5 lakh for a second conviction for the same provision." },
        { label: "Obstruction", text: "A fine of up to ₹2 lakh for obstructing the facilitator or refusing to produce registers." },
        { label: "Prosecution", text: "Only on the facilitator's complaint, within three months of the offence coming to notice. Offences may be compounded." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop registration required in Uttarakhand for fewer than 20 employees?",
      answer: "No. Since the 2025 ordinance, made permanent by Act 6 of 2026, the Uttarakhand Shops and Establishments Act applies only to shops and establishments with 20 or more employees.",
    },
    {
      question: "What is the fee for shop and establishment registration in Uttarakhand?",
      answer: "There is no registration fee; the 2022 Rules prescribe none, and the portal may charge an e-service charge. The registration needs no renewal.",
    },
    {
      question: "Can a shop stay open 24 hours in Uttarakhand?",
      answer: "Yes. The Labour Department's notification of 17 February 2026 says the Act sets no opening or closing hours. Each employee still works no more than 10 hours a day and 48 a week.",
    },
  ],
  sourceIds: [
    "uk-hol-shops-act-hi",
    "uk-hol-shops-act-en",
    "uk-se-rules-2022",
    "uk-se-night-2025",
    "uk-se-24x7-2026",
  ],
  sources: [
    {
      id: "uk-se-rules-2022",
      title: "Uttarakhand Shops and Establishment (Regulation of Employment and Conditions of Service) Rules, 2022 (rules 3 to 6: registration in Form A, no fee, certificate in Form B for the whole time, intimation in Form D; rules 8 and 9: changes and closure; rule 10: women; rules 14, 18, 24, 25 and 30: notices, leave book, registers, annual return and name board)",
      number: "No. 522/VIII-1/22-32(Labour)/2016 T.C.",
      date: "2022-11-22",
      authority: "Labour Section, Government of Uttarakhand",
      url: "https://cdnbbsr.s3waas.gov.in/s3bc7f621451b4f5df308a8e098112185d/uploads/2025/03/202503251363384821.pdf",
    },
    {
      id: "uk-se-night-2025",
      title: "Conditions for women working from 9 p.m. to 6 a.m. in shops and establishments under section 6(2), in the Labour Department's Shop and Establishment notification bundle of 31 March 2026 (with Ordinance 4 of 2025)",
      number: "No. 550936/VIII-I/25-53(Labour)/2025",
      date: "2025-12-08",
      authority: "Labour Section, Government of Uttarakhand",
      url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2026/03/202603311966659871.pdf",
    },
    {
      id: "uk-se-24x7-2026",
      title: "Notification that the Uttarakhand Shops and Establishments Act, 2017 sets no opening or closing hours, so shops and establishments may open 24x7, with employees' hours and leave as the Act sets",
      number: "No. VIII-I/26-32(Shram)/2016-TC",
      date: "2026-02-17",
      authority: "Labour Section, Government of Uttarakhand",
      url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2026/02/202602181245938870.pdf",
    },
  ],
  hub: { register: "20 or more employees", fee: "Nil", validity: "No renewal" },
  checked: "2026-12-10",
};
