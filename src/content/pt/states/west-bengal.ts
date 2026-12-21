import type { PtStateDetail } from "../types";

/**
 * West Bengal, read on 1 Dec 2026 against the Act of 1979 (department
 * consolidation: ss.4, 5(4), 5(6), 9(2), 10, 26), the Rules of 1979
 * (rule 12: each month's tax within 21 days of the month's end), the West
 * Bengal Finance Act, 2026 (Act XIII of 2026, s.2: employees of employers
 * based outside the State covered; returns to show manpower hired or
 * supplied; the Schedule notified under a new s.3(2A)), notification
 * 1406-F.T. (those provisions from 1 Oct 2026), and the substituted Schedule
 * as published in the Kolkata Gazette by 1407-F.T. on 18 Aug 2026 (salary
 * slabs and Part B from 1 Oct 2026).
 *
 * The final notification (reported as 1607-F.T., 16 Sep 2026) was not found
 * on a government site; the slabs come from the Gazette text of 1407-F.T.,
 * and the page says "notified for 1 October 2026" without quoting the final
 * text. Left out, not confirmed: whether returns are now annual for every
 * employer or quarterly above ₹30,000 of tax a year, the late fee under
 * s.6(2), the start date of the Schedule's Part C (the business's own
 * ₹2,500), and the contents of the 1981 and 2013 exemption notifications.
 */
export const ptState: PtStateDetail = {
  slug: "west-bengal",
  name: "West Bengal",
  frame: "monthly",
  slabs: [
    { from: 0, to: 20_000, tax: 0 },
    { from: 20_001, to: 30_000, tax: 100 },
    { from: 30_001, to: 50_000, tax: 140 },
    { from: 50_001, to: 100_000, tax: 170 },
    { from: 100_001, tax: 208 },
  ],
  title: "Professional Tax in West Bengal 2026: Slabs, Due Date",
  description:
    "West Bengal professional tax from 1 October 2026: nil up to ₹20,000 a month, then ₹100 to ₹208. The employer deducts it and pays within 21 days of month-end.",
  heading: "Professional Tax in West Bengal.",
  lede: "From 1 October 2026, salaries up to ₹20,000 a month pay nothing and those above pay ₹100 to ₹208 a month, as per slab, as notified for that date. The employer deducts it and pays it within 21 days of the month's end.",
  glance: [
    { label: "No tax up to", note: "a month", value: "₹20,000" },
    { label: "₹20,001 to ₹30,000", note: "a month", value: "₹100", key: true },
    { label: "Above ₹1,00,000", note: "a month", value: "₹208" },
    { label: "Paid within", note: "of the month's end", value: "21 days" },
  ],
  updatedFrom: "West Bengal's Act, the Finance Act, 2026 and the Directorate of Commercial Taxes",
  figure: {
    heading: "Professional tax slab in West Bengal.",
    intro: "The slabs notified for salaries from 1 October 2026.",
  },
  calculatorNote: "The employer deducts it from salary and pays it within 21 days of the month's end; the last month of a return period is paid before filing the Form III return.",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose salary or wage for the month is more than ₹20,000, from 1 October 2026. Until then the threshold was ₹10,000 and the top slab ₹200 a month, above ₹40,000." },
        { label: "Left out", text: "Members of the Army, Navy and Air Force serving in the State, and members of the Border Security Force on active duty." },
      ],
    },
    {
      heading: "What the employer does",
      rows: [
        { label: "Register", text: "Apply for a registration certificate in Form I within 90 days of becoming liable. Registering late carries ₹500 for each 12 months of delay or part of it." },
        { label: "Deduct and pay", text: "Deduct the tax from salary before paying it; the employer owes it whether or not it was deducted. Pay each month's tax within 21 days of the month's end, and the last month of the return period before filing the return." },
        { label: "Returns", text: "Form III shows the salaries paid and the tax deducted. From 1 October 2026 it also gives the details of manpower the employer hired or supplied." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "1% of the unpaid tax for each month or part of a month." },
        { label: "Penalty", text: "Up to 50% of the tax due, where it is not paid by the date in a notice of demand without reasonable cause." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Employers based elsewhere", text: "From 1 October 2026 the Act covers anyone employed in the State, whether or not the employer's headquarters, or the place the salary is drawn or paid from, is in West Bengal. A contractor based in another state deducts the tax for its workers in West Bengal." },
        { label: "Manpower in the return", text: "From the same date, every employer's return also gives the details of manpower it hired or supplied." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the professional tax slab in West Bengal?",
      answer: "From 1 October 2026, on the month's salary: nil up to ₹20,000; ₹100 from ₹20,001 to ₹30,000; ₹140 from ₹30,001 to ₹50,000; ₹170 from ₹50,001 to ₹1,00,000; and ₹208 above ₹1,00,000.",
    },
    {
      question: "When do the new professional tax rates in West Bengal apply?",
      answer: "To salaries from 1 October 2026, under the Schedule notified for that date through the West Bengal Finance Act, 2026. The threshold rises from ₹10,000 to ₹20,000 a month and the top slab from ₹200 to ₹208.",
    },
    {
      question: "Does a contractor from outside West Bengal deduct professional tax?",
      answer: "Yes, from 1 October 2026. The Act covers anyone employed in the State, wherever the employer's headquarters is or the salary is paid from, so the contractor deducts it for its workers in West Bengal.",
    },
  ],
  sourceIds: ["wb-pt-act-1979", "wb-pt-rules-1979", "wb-pt-finance-act-2026", "wb-pt-commencement-2026", "wb-pt-schedule-2026", "wb-pt-schedule-2014", "constitution-276"],
  sources: [
    {
      id: "wb-pt-act-1979",
      title: "West Bengal State Tax on Professions, Trades, Callings and Employments Act, 1979 (section 4: the employer deducts; section 5: registration within 90 days; section 9: interest; section 10: penalty; section 26: armed forces exempt)",
      number: "West Ben. Act VI of 1979",
      date: "1979-04-01",
      authority: "Directorate of Commercial Taxes, West Bengal",
      url: "https://comtax.wb.gov.in/Act_Rule_Schedule_Form/PT_Act.pdf",
    },
    {
      id: "wb-pt-rules-1979",
      title: "West Bengal State Tax on Professions, Trades, Callings and Employments Rules, 1979, as amended up to 2007 (rule 3: Form I; rule 12: Form III returns, each month's tax within 21 days)",
      number: "West Bengal Profession Tax Rules, 1979",
      date: "2007-08-03",
      authority: "Directorate of Commercial Taxes, West Bengal",
      url: "https://comtax.wb.gov.in/Act_Rule_Schedule_Form/PT_Rule.pdf",
    },
    {
      id: "wb-pt-finance-act-2026",
      title: "West Bengal Finance Act, 2026 (section 2: employees of employers based outside the State covered; returns to show manpower hired or supplied; a new Schedule under section 3(2A))",
      number: "West Ben. Act XIII of 2026 (Notification 756-L)",
      date: "2026-08-07",
      authority: "Law Department, Government of West Bengal",
      url: "https://comtax.wb.gov.in/GST/GST_Acts_Rules/756L_20260820.pdf",
    },
    {
      id: "wb-pt-commencement-2026",
      title: "Commencement of the West Bengal Finance Act, 2026: section 2(1), 2(2)(a) and 2(4) from 1 October 2026",
      number: "1406-F.T.",
      date: "2026-08-18",
      authority: "Finance Department (Revenue), Government of West Bengal",
      url: "https://comtax.wb.gov.in/GST/GST_Acts_Rules/1406-FT_20260820.pdf",
    },
    {
      id: "wb-pt-schedule-2026",
      title: "New Schedule under section 3(2A): salary slabs from ₹20,000 (nil) to above ₹1,00,000 (₹208 a month) from 1 October 2026, as published in the Kolkata Gazette for objections",
      number: "1407-F.T.",
      date: "2026-08-18",
      authority: "Finance Department (Revenue), Government of West Bengal",
      url: "https://comtax.wb.gov.in/pdf/SAR-470_Finance%20Dept(Rev)_1407-FT.pdf",
    },
    {
      id: "wb-pt-schedule-2014",
      title: "Schedule from 1 April 2014: salaries up to ₹10,000 nil, ₹110 to ₹200 a month above (the slabs before 1 October 2026)",
      number: "440-L read with 848-F.T.",
      date: "2014-05-28",
      authority: "Directorate of Commercial Taxes, West Bengal",
      url: "https://comtax.wb.gov.in/Ptax-Schedule-New_(w.e.f._1-4-2014).pdf",
    },
  ],
  hub: { amount: "₹100 to ₹208 a month", who: "Salary above ₹20,000 in the month" },
  checked: "2026-12-01",
};
