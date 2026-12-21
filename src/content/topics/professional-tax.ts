import type { TopicPage } from "./types";

/**
 * Karnataka's employer year as four steps, the page's answer to "due date"
 * and "how to pay online" (owner, 21 Dec 2026: steps shown, not rows of
 * prose). When first, then what; the portal's clicks fold into the monthly
 * step. Act ss.5, 6, 6A, 10(2) and Act 22 of 2026 (PRS copy); the live
 * ptax.karnataka.gov.in menus, checked 21 Dec 2026.
 */
export const karnatakaPtSteps: { when: string; what: string; detail: string }[] = [
  {
    when: "Within 30 days",
    what: "Register",
    detail: "From your first hire: a registration certificate (RC) for your workers' tax, and an enrolment certificate (EC) for the company's own. Late costs ₹1,000.",
  },
  {
    when: "By the 20th",
    what: "Pay each month",
    detail: "Deduct it from salary, then on ptax.karnataka.gov.in: Employer Login, File Return, pay through Khajane-II, submit and print the Form 5-A receipt.",
  },
  {
    when: "By 30 April",
    what: "The company's ₹2,500",
    detail: "Paid on the EC each year. Since 1 April 2026, paying it counts as filing that year's return.",
  },
  {
    when: "By 30 May",
    what: "The annual return",
    detail: "Form 5, within 60 days of the year's end, for the workers' tax deducted from April to March.",
  },
];

/**
 * /professional-tax and /professional-tax/karnataka. Read against the
 * documents on 18 Oct 2026:
 * - Karnataka: the Act of 1976 with its amending Acts (PRS copy: ss.2(j),
 *   3(2), 4, 5, 6, 6A, 10, 11(2), 12 and the Schedule as replaced by Act 14
 *   of 2023), Act 33 of 2025 (₹200, ₹300 in February, from 1 Apr 2025), the
 *   Rules (Form 5-A), Article 276(2) of the Constitution and the live
 *   ptax.karnataka.gov.in portal. Act 18 of 2012 omitted the quarterly
 *   option in s.6A; there is none now.
 * - Punjab: the Punjab State Development Tax Act, 2018 (s.4(3): income-tax
 *   payers only; Schedule entry 1: ₹200 a month).
 * - Uttarakhand, Uttar Pradesh, Delhi and Haryana: no professional tax, as
 *   the wage pages' employer dues already say (statutory.ts notLevied).
 *
 * Left out, not verified from a primary source: the 2015 change of the
 * threshold to ₹15,000 (Act 14 of 2015, text not found).
 * Re-read 21 Dec 2026 (Act 22 of 2026: EC payment counts as the return;
 * no slab change for 2026-27) and restructured: the employer's duties are
 * the steps above, not rule rows.
 */
export const karnatakaPtTopic: TopicPage = {
  path: "/professional-tax/karnataka",
  title: "Professional Tax Karnataka 2026: Slab, Due Date, Login",
  description:
    "Professional tax slab in Karnataka for 2026-27: ₹200 a month on salaries of ₹25,000 or more, ₹300 in February. Due dates, registration, login and payment.",
  breadcrumb: "Karnataka",
  heading: "Professional Tax in Karnataka.",
  lede: "Every worker earning ₹25,000 or more in a month pays ₹200, and ₹300 in February. The employer deducts it from salary and pays it by the 20th of the next month.",
  glance: [
    { label: "From a salary of", note: "a month", value: "₹25,000" },
    { label: "Each month", value: "₹200", key: true },
    { label: "February", value: "₹300" },
    { label: "Due", note: "with Form 5-A", value: "20th" },
  ],
  updatedFrom: "Karnataka's Act and the Commercial Taxes Department",
  rules: [
    {
      heading: "Who pays",
      rows: [
        { label: "Workers", text: "Anyone whose salary or wage for the month is ₹25,000 or more. Bonus is spread over the year, arrears over the months they relate to." },
        { label: "Left out", text: "People aged 60 or more, anyone employed for 120 days or less in the year, people with a disability of 40% or more, and the armed forces and central armed police." },
      ],
    },
    {
      heading: "Paid late",
      rows: [
        { label: "Interest", text: "1.5% of the unpaid tax for each month or part of a month. The employer owes it whether or not it deducted the tax." },
        { label: "Penalty", text: "10% of the tax after a notice of demand, on top of the interest; ₹250 for a missed monthly return." },
        { label: "Not registered", text: "The department assesses the tax on what it knows and adds a penalty equal to it." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Who deducts", text: "The contractor, for its own workers. For workers supplied as a manpower service, the Act also lets the principal deduct their tax from its payment to the contractor, unless the contractor shows its filed return." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is professional tax in Karnataka?",
      answer: "A state tax on salaries, professions and trades, under Karnataka's Act of 1976. The employer deducts it from the salary and pays it to the Commercial Taxes Department. It comes to ₹2,500 a year at most, the Constitution's limit.",
    },
    {
      question: "What is the professional tax slab in Karnataka?",
      answer: "One slab for salaried workers: ₹200 a month, and ₹300 in February, on a salary or wage of ₹25,000 or more for the month. Below ₹25,000 there is no tax. Nothing changed for 2026-27.",
    },
    {
      question: "What is the PT due date in Karnataka?",
      answer: "The 20th of the next month for the tax deducted from salaries. The company's own ₹2,500 is due by 30 April, and the annual return in Form 5 by 30 May.",
    },
    {
      question: "How do I log in and pay professional tax in Karnataka?",
      answer: "On ptax.karnataka.gov.in, the Commercial Taxes Department's portal. Choose Employer Login, then File Return, pay through Khajane-II, submit, and print the Form 5-A receipt.",
    },
    {
      question: "How do I register for professional tax in Karnataka?",
      answer: "Apply on ptax.karnataka.gov.in within 30 days of your first hire. A company with staff takes two certificates: the RC for its employees' tax and the EC for its own.",
    },
    {
      question: "When did the slab change?",
      answer: "The ₹25,000 threshold applies from 1 April 2023, when it rose from ₹15,000. The ₹300 February amount applies from 1 April 2025, taking the year from ₹2,400 to ₹2,500.",
    },
    {
      question: "What is the difference between RC and EC?",
      answer: "The registration certificate (RC) is for deducting and paying your workers' tax. The enrolment certificate (EC) is for the business's own ₹2,500 a year. A company with staff needs both, within 30 days of starting.",
    },
    {
      question: "Is professional tax deducted from contract workers?",
      answer: "Yes, from those earning ₹25,000 or more in the month and employed for more than 120 days in the year. The contractor deducts it; for workers supplied as a manpower service, the principal can be required to deduct it from the contractor's payment.",
    },
  ],
  sources: ["ka-pt-act", "ka-pt-2025", "ka-pt-rules", "ka-pt-exempt-2023", "constitution-276"],
  links: [
    { href: "/professional-tax", label: "Professional Tax in other states" },
    { href: "/minimum-wages/karnataka", label: "Minimum wages in Karnataka" },
    { href: "/compliance/pf-esi-consultants-bengaluru", label: "PF, ESI and PT consultants in Bengaluru" },
    { href: "/locations/bengaluru", label: "Contract labour in Bengaluru" },
  ],
  checked: "2026-12-21",
};

export const professionalTaxTopic: TopicPage = {
  path: "/professional-tax",
  title: "Professional Tax by State 2026: Slabs for Every State",
  description:
    "Professional tax slabs in every state that levies it, from Maharashtra and West Bengal to Kerala and Assam, with due dates; which states levy none. Up to ₹2,500 a year.",
  breadcrumb: "Professional Tax",
  heading: "Professional Tax by state.",
  lede: "Each state decides whether to levy it, up to ₹2,500 a person a year. Twenty states and union territories levy one; Delhi, Haryana, Uttar Pradesh, Uttarakhand and a few others levy none, and Odisha repealed its tax from 1 April 2026.",
  glance: [
    { label: "Most a person pays", note: "a year, Article 276(2)", value: "₹2,500", key: true },
    { label: "States that levy it", note: "with union territories", value: "20" },
    { label: "Maharashtra, top slab", note: "₹300 in February", value: "₹200" },
    { label: "Repealed", note: "from 1 April 2026", value: "Odisha" },
  ],
  updatedFrom: "the Constitution and each state's Acts and notifications",
  rules: [],
  faqs: [
    {
      question: "What is the most professional tax anyone can pay?",
      answer: "₹2,500 a year. Article 276(2) of the Constitution caps the tax on professions, trades, callings and employments at that amount per person. States that charge ₹200 a month take ₹300, or ₹212, in one month to reach it.",
    },
    {
      question: "Which states do not have professional tax?",
      answer: "Delhi, Haryana, Uttar Pradesh, Uttarakhand, Himachal Pradesh, Jammu and Kashmir, Goa and Chandigarh levy none. Chhattisgarh has exempted everyone since April 2011, and Odisha repealed its tax from 1 April 2026.",
    },
    {
      question: "Which state's tax applies to a worker?",
      answer: "The state where the worker is employed. A contractor with workers in two states deducts each state's tax on its own slabs, and registers as an employer in each state that levies one.",
    },
  ],
  sources: ["constitution-276", "ka-pt-act", "ka-pt-2025", "pb-psdt-act", "br-pt-act-2011", "py-pt-2017", "ml-pt-2022", "nl-pt-act", "sk-pt-act", "jk-pt-2021", "od-pt-repeal-2026", "cg-pt-2011"],
  links: [
    { href: "/professional-tax/karnataka", label: "Professional Tax in Karnataka" },
    { href: "/labour-welfare-fund", label: "Labour Welfare Fund by state" },
  ],
  checked: "2026-12-01",
};
