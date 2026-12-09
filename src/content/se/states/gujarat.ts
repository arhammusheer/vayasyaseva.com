import type { SeStateDetail } from "../types";

/**
 * Gujarat, read on 10 Dec 2026 against the Gujarat Shops and Establishments
 * (Regulation of Employment and Conditions of Service) Act, 2019 (Guj. 4 of
 * 2019) in the Labour Commissioner's gazette copy (s.1(3) threshold; s.2(s)
 * worker, outsourced workers included; s.3 exclusions; s.6 registration
 * within 60 days, certificate in force until the ownership or nature of
 * business changes; s.7 intimation; ss.9 and 10 changes and closure; s.12
 * hours; s.13 women at night; s.14 spread-over ten and a half hours; s.15
 * overtime; s.16 weekly holiday; s.18 leave and festival holidays; ss.26
 * and 27 registers and returns; ss.28 to 30 penalties; s.35 opening hours),
 * as amended by Gujarat Act 1 of 2026 (gazette of 27 Feb 2026, deemed in
 * force from 16 Dec 2025, replacing Ord. 3 of 2025): threshold ten to
 * twenty in ss.1(3) and 7; s.12 ten hours a day and six before a break;
 * s.13(2) proviso, night work with consent without an Inspector's order, and
 * s.13(3); s.15 overtime beyond ten hours, 144 hours a quarter. Fees from the
 * Rules, 2020 (No. GHR/2020/73/GSE/19/2019/236319/M-3, 23 Jun 2020, Labour
 * Commissioner's copy: r.3 Form A; r.4 fees by category; rr.6 and 7
 * intimation in Form D, receipt in Form E; r.9 changes; r.10 closure; r.11
 * women at night, Form J; r.26 register in Form P; r.27 annual return in
 * Form Q within one month after 31 December).
 *
 * Rules 3 and 4 still say "ten or more employees"; the Act's twenty governs.
 * Left out: the Gujarat Jan Vishwas (Amendment of Provisions) Act, 2025
 * (Act 12 of 2025: ss.29 and 32 become penalties) and the Gujarat Ease of
 * Doing Business Act, 2026 (Act 13 of 2026: new s.6(1) and (2), s.9, and
 * 24-hour opening for any shop under s.35(1)), both in force only from a
 * date to be notified, which we did not find; the draft Second Amendment
 * Rules, 2026 (ten to twenty; not final); and the OSH Code registration
 * on Shram Setu.
 */
export const seState: SeStateDetail = {
  slug: "gujarat",
  name: "Gujarat",
  act: "Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2019",
  knownAs: "Gumasta",
  registration: {
    tiers: [
      {
        from: 0,
        to: 19,
        action: "intimate",
        fee: "Nil",
        feeAmount: 0,
        note: "Only the intimation section applies below 20 workers; the hours and leave sections do not.",
      },
      { from: 20, action: "register", fee: "₹500 to ₹5,000 by category" },
    ],
    counts: "workers, those engaged through an outsourcing agency included",
    within: "Within 60 days of starting",
    validity: "Until the ownership or nature of business changes; no renewal",
    portal: { name: "eNagar, Government of Gujarat", url: "https://enagar.gujarat.gov.in/DIGIGOV/" },
  },
  day: {
    dailyHours: 10,
    weeklyHours: 48,
    restAfterHours: 6,
    restMinutes: 30,
    spreadOverHours: 10.5,
    overtime: "Twice the ordinary rate of wages",
    overtimeCap: "144 hours in three months",
    weeklyHoliday: "24 hours in a row each week, with wages",
  },
  title: "Gumasta Licence in Gujarat 2026: Who Registers, Fee",
  description:
    "Gujarat shops and establishments: register within 60 days from 20 workers, intimation below 20, a one-time fee of ₹500 to ₹5,000, no renewal, 10-hour day.",
  heading: "Shops and Establishments in Gujarat.",
  lede: "Since 16 December 2025 an establishment with 20 or more workers registers within 60 days of starting, and one with fewer files a free intimation. The fee of ₹500 to ₹5,000 is paid once, and the certificate lasts until the ownership or the business changes.",
  glance: [
    { label: "Register from", note: "intimation below 20", value: "20 workers", key: true },
    { label: "Fee", note: "shops and offices; more for hotels", value: "₹500" },
    { label: "Valid", note: "no renewal", value: "Until a change" },
    { label: "Working day", note: "48 hours a week", value: "10 hours" },
  ],
  updatedFrom: "Gujarat's 2019 Act, the Amendment Act, 2026 and the Rules, 2020",
  figure: {
    heading: "10 hours a day, 48 a week.",
    intro: "The Act's day for a worker since 16 December 2025: no more than six hours before a break of half an hour, and the whole day within ten and a half hours.",
  },
  calculatorNote:
    "Apply to the local authority's Inspector in Form A with the fee, online through eNagar where it is offered. An intimation below 20 workers is filed in Form D, free.",
  rules: [
    {
      heading: "Registration",
      rows: [
        { label: "Who", text: "Every shop and establishment with 20 or more workers registers. Below 20, the employer files an intimation and the rest of the Act does not apply. Government and local authority offices, the Reserve Bank, and members of the employer's family are outside the Act." },
        { label: "When", text: "Within 60 days of starting business, in Form A, with self-certified documents. The certificate is issued in Form B." },
        { label: "Fee", text: "Paid once, by category: ₹500 for a shop or other establishment, ₹1,000 for a restaurant or eating house, ₹2,500 for a residential hotel and ₹5,000 for a theatre or place of amusement." },
        { label: "Validity", text: "The certificate stays in force until the ownership or the nature of the business changes; then the employer takes a fresh one. There is no renewal." },
        { label: "Intimation", text: "An establishment with fewer than 20 workers files Form D within 60 days of starting and receives Form E. There is no fee." },
        { label: "Changes and closure", text: "Report a change in Form G within 30 days. Report a closure within 30 days." },
        { label: "The 2026 change", text: "Gujarat Act 1 of 2026 raised the threshold from ten workers to 20 and the day from nine hours to ten, with effect from 16 December 2025. The Rules' forms still say ten." },
      ],
    },
    {
      heading: "Working hours",
      rows: [
        { label: "Hours", text: "10 hours a day and 48 a week, with a break of at least half an hour after six hours. The day, breaks included, ends within ten and a half hours, or 12 for intermittent or urgent work." },
        { label: "Overtime", text: "Twice the ordinary rate of wages beyond 10 hours a day or 48 a week, and no more than 144 hours of overtime in three months." },
        { label: "Weekly holiday", text: "Each worker gets at least 24 hours in a row off each week. A worker who works on the rest day is paid twice and gets a day off within two months." },
        { label: "Opening hours", text: "Shops in municipal corporation areas, on national highways, at railway and bus stations, hospitals and petrol pumps may stay open all day and night. In municipality areas and on state highways they close from 2 a.m. to 6 a.m., and elsewhere from 11 p.m. to 6 a.m." },
      ],
    },
    {
      heading: "Leave and holidays",
      rows: [
        { label: "Casual and sick leave", text: "7 days of casual leave and 7 days of sick leave a year with wages, credited at the start of the year. Both lapse if unused." },
        { label: "Earned leave", text: "One day for every 20 days worked, for a worker who worked 240 days in the year before. Leave accumulates up to 63 days, and leave refused beyond that is paid for." },
        { label: "Festival holidays", text: "Eight paid holidays a year: 26 January, 15 August, 2 October and five more agreed with the workers. Work on one earns twice the wages and a day off." },
      ],
    },
    {
      heading: "Women at night",
      rows: [
        { label: "Night work", text: "A woman works between 6 a.m. and 9 p.m. Since 16 December 2025, with her consent, she may work between 9 p.m. and 6 a.m. in any shop or establishment that provides a rest room, a night crèche, a ladies' toilet, protection from sexual harassment and transport to her doorstep." },
        { label: "State control", text: "The State may prohibit or regulate night work for women in named areas by notification." },
      ],
    },
    {
      heading: "Records",
      rows: [
        { label: "Registers", text: "Keep the register of workers, wages and attendance in Form P, in Gujarati or English, on paper or electronically." },
        { label: "Annual return", text: "File the annual return in Form Q within one month after the year ending 31 December, online where it is offered." },
      ],
    },
    {
      heading: "Penalties",
      rows: [
        { label: "No registration", text: "Running an establishment without registration carries a penalty of ₹10,000, the registration fee included. Once it is paid, the establishment is treated as registered." },
        { label: "Other breaches", text: "A fine of up to ₹50,000, no more than ₹2,000 for each worker employed. An accident caused by a breach can bring up to six months' imprisonment or a fine of ₹25,000 to ₹50,000." },
      ],
    },
  ],
  faqs: [
    {
      question: "Is shop act registration required for fewer than 20 workers in Gujarat?",
      answer: "No. Since 16 December 2025 an establishment with fewer than 20 workers files only an intimation in Form D within 60 days of starting. There is no fee and nothing to renew.",
    },
    {
      question: "Does a Gumasta licence in Gujarat need renewal?",
      answer: "No. A certificate under the 2019 Act stays in force until the ownership or the nature of the business changes. Then the employer applies for a fresh one.",
    },
    {
      question: "Are contract workers counted for shop act registration in Gujarat?",
      answer: "Yes. The Act's definition of worker includes a person engaged through an outsourcing agency, so they count towards the 20 workers.",
    },
  ],
  sourceIds: ["gj-se-act-2019", "gj-se-amendment-2026", "gj-se-rules-2020"],
  sources: [
    {
      id: "gj-se-rules-2020",
      title: "Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Rules, 2020 (rule 3: Form A; rule 4: fees by category; rules 6 and 7: intimation in Forms D and E; rule 10: closure; rule 11: women at night; rules 26 and 27: register in Form P and annual return in Form Q)",
      number: "GHR/2020/73/GSE/19/2019/236319/M-3",
      date: "2020-06-23",
      authority: "Labour and Employment Department, Government of Gujarat",
      url: "https://col.gujarat.gov.in/Portal/Document/3_1889_1_SERE-Conditions-of-Service-Rules-2020-1.pdf",
    },
  ],
  hub: { register: "20 or more workers; intimation below 20", fee: "₹500 to ₹5,000, once, by category", validity: "No renewal" },
  checked: "2026-12-10",
};
