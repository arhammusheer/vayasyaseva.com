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
    what: "PT registration",
    detail: "From joining of the first employee: registration certificate (RC) for employees' tax, and enrolment certificate (EC) for the company. Penalty for delay is ₹1,000.",
  },
  {
    when: "By the 20th",
    what: "Monthly payment",
    detail: "Deduct PT from salary. On ptax.karnataka.gov.in, go to Employer Login, File Return, pay through Khajane-II, submit and print the Form 5-A receipt.",
  },
  {
    when: "By 30 April",
    what: "EC payment of ₹2,500",
    detail: "Paid by the company on its EC every year. From 1 April 2026, this payment is treated as the return for that year.",
  },
  {
    when: "By 30 May",
    what: "Annual return",
    detail: "Form 5, within 60 days of the financial year end, for PT deducted from April to March.",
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
    "Professional tax slab in Karnataka for 2026-27: ₹200 per month on salary of ₹25,000 or more, ₹300 in February. Due dates, registration, login and payment.",
  breadcrumb: "Karnataka",
  heading: "Professional Tax in Karnataka.",
  lede: "Professional Tax in Karnataka is ₹200 per month on salary of ₹25,000 or more, and ₹300 in February. The employer deducts it from salary and pays it by the 20th of the following month.",
  glance: [
    { label: "Applicable from", note: "monthly salary", value: "₹25,000" },
    { label: "PT per month", value: "₹200", key: true },
    { label: "PT in February", value: "₹300" },
    { label: "Due date", note: "with Form 5-A", value: "20th" },
  ],
  updatedFrom: "Karnataka's Act and the Commercial Taxes Department",
  rules: [
    {
      heading: "Applicability",
      rows: [
        { label: "Employees", text: "Salary or wages of ₹25,000 or more in the month. Bonus is spread over the year, and arrears over the months to which they relate." },
        { label: "Exempted", text: "Persons aged 60 years or above, employees engaged for 120 days or less in the year, persons with disability of 40% or more, and the armed forces and central armed police." },
      ],
    },
    {
      heading: "Late payment",
      rows: [
        { label: "Interest", text: "1.5% of the unpaid tax per month or part of the month. The employer has to pay it even if PT was not deducted from salary." },
        { label: "Penalty", text: "10% of the tax after a demand notice, in addition to interest. ₹250 for a monthly return not filed." },
        { label: "No registration", text: "The department assesses the tax as per the information available with it, and levies a penalty equal to the tax." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Deduction", text: "The contractor deducts PT for its own workers. In case of manpower supply, the Act also allows the principal employer to deduct it from the contractor's payment, unless the contractor shows its filed return." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is professional tax in Karnataka?",
      answer: "Professional tax (PT) is a state tax on salary, profession and trade, under Karnataka's Act of 1976. The employer deducts it from salary and pays it to the Commercial Taxes Department. The maximum is ₹2,500 per year, as per the Constitution.",
    },
    {
      question: "What is the professional tax slab in Karnataka?",
      answer: "For salary of ₹25,000 or more per month, PT is ₹200 per month and ₹300 in February. For salary below ₹25,000, PT is nil. There is no change in the slab for 2026-27.",
    },
    {
      question: "What is the PT due date in Karnataka?",
      answer: "PT deducted from salary is payable by the 20th of the following month. EC payment of ₹2,500 by the company is due by 30 April, and the annual return in Form 5 by 30 May.",
    },
    {
      question: "How to login and make professional tax payment online in Karnataka?",
      answer: "Login to ptax.karnataka.gov.in, the portal of the Commercial Taxes Department. Go to Employer Login, click File Return, pay through Khajane-II, submit, and print the Form 5-A receipt.",
    },
    {
      question: "Is professional tax in Bangalore different from the rest of Karnataka?",
      answer: "No. It is a state tax, so the slab, due dates and portal are the same for Bengaluru and all other districts of Karnataka.",
    },
    {
      question: "How to register for professional tax in Karnataka?",
      answer: "Apply on ptax.karnataka.gov.in within 30 days from joining of the first employee. A company with employees needs both RC, for employees' tax, and EC, for its own tax.",
    },
    {
      question: "When was the PT slab revised in Karnataka?",
      answer: "The limit was increased from ₹15,000 to ₹25,000 from 1 April 2023. PT of ₹300 for February is applicable from 1 April 2025, and the yearly total increased from ₹2,400 to ₹2,500.",
    },
    {
      question: "What is the difference between RC and EC in professional tax?",
      answer: "RC (registration certificate) is for deducting and paying PT of employees. EC (enrolment certificate) is for the company's own PT of ₹2,500 per year. A company with employees needs both within 30 days.",
    },
    {
      question: "Is professional tax applicable to contract workers?",
      answer: "Yes, for contract workers with wages of ₹25,000 or more in the month who are engaged for more than 120 days in the year. The contractor deducts it. In case of manpower supply, the principal employer can be asked to deduct it from the contractor's payment.",
    },
  ],
  sources: ["ka-pt-act", "ka-pt-2025", "ka-pt-rules", "ka-pt-exempt-2023", "constitution-276"],
  links: [
    { href: "/professional-tax", label: "Professional Tax in other states" },
    { href: "/minimum-wages/karnataka", label: "Minimum wages in Karnataka" },
    { href: "/compliance/pf-esi-consultants-bengaluru", label: "PF, ESI and PT consultants in Bengaluru" },
    { href: "/locations/bengaluru", label: "Labour contractor in Bengaluru" },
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
