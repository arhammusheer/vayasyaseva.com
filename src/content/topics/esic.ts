import type { TopicPage } from "./types";

/**
 * /esic: ESIC for employers. Read against the documents on 18 Oct 2026:
 * the Code on Social Security, 2020 (First Schedule, Chapter IV; s.1(8),
 * 2(26), 2(27), 2(88), 29(4), 31, 128, 164(2)(b)), the Social Security
 * (Central) Rules, 2026 (rules 18 and 19), S.O. 2351(E) (crossing the limit
 * mid-period), S.O. 2698(E) (12% interest), the Ministry's FAQs of 16 Mar
 * 2026 (Q12), ESIC's contribution page and its circular of 11 Dec 2025, and
 * (1 Dec 2026) the ESI (General) Regulations, 2026, in force from 21 Nov 2026
 * (reg 19: within 15 days of the month's end; reg 22: damages of 1% a month,
 * up to the arrears), which replaced the 1950 regulations.
 *
 * (14 Dec 2026) S.O. 6339(E) of 20 Nov 2026, in force 21 Nov 2026: the wage
 * ceiling under the Code, ₹21,000 a month, and ₹25,000 for a person with a
 * disability (RPwD Act 2016, National Trust Act 1999), superseding rule 50
 * of the ESI (Central) Rules, 1950. S.O. 6338(E) of the same date: an
 * exempted employee is one whose wages are as in rule 52 of the 1950 rules;
 * the ₹176 a day figure is from ESIC's contribution page.
 *
 */
export const esicTopic: TopicPage = {
  path: "/esic",
  title: "ESIC Contribution 2026: 3.25% + 0.75%, ₹21,000 Limit",
  description:
    "ESIC for employers: 3.25% from the employer and 0.75% from the worker on wages up to ₹21,000 a month, paid by the 15th. Contract workers, late fees, examples.",
  breadcrumb: "ESIC",
  heading: "ESIC for employers.",
  lede: "For every worker earning up to ₹21,000 a month, the employer pays 3.25% of wages and the worker 0.75%, each rounded up to the next rupee, by the 15th of the next month.",
  glance: [
    { label: "Employer pays", value: "3.25%", key: true },
    { label: "Worker pays", note: "nothing on ₹176 a day or less", value: "0.75%" },
    { label: "Wage limit", note: "a month, when a period begins", value: "₹21,000" },
    { label: "Due", value: "15th" },
  ],
  updatedFrom: "the Gazette, the Ministry of Labour and ESIC",
  rules: [
    {
      heading: "Who it covers",
      rows: [
        { label: "Establishments", text: "Every establishment with 10 or more persons, other than a seasonal factory, from the date ESIC's benefits are notified for its area. Workers above the limit count towards the 10, and it stays covered if headcount later falls." },
        { label: "Workers", text: "Everyone on wages up to ₹21,000 a month, the ceiling the Ministry of Labour notified under the Code from 21 November 2026 (S.O. 6339(E)), unchanged from before." },
        { label: "With a disability", text: "Wages up to ₹25,000 a month, for a person with a disability under the Rights of Persons with Disabilities Act, 2016 or the National Trust Act, 1999." },
        { label: "Which wages", text: "Wages as the Code defines them (section 2(88)): basic pay, dearness allowance and retaining allowance, plus allowances above half of total pay. ESIC expects this to bring back workers who had been left out." },
      ],
    },
    {
      heading: "How much",
      rows: [
        { label: "Employer", text: "3.25% of wages, rounded up to the next rupee." },
        { label: "Worker", text: "0.75%, rounded up, deducted from wages. Workers averaging ₹176 a day or less pay nothing (S.O. 6338(E) and ESIC's contribution page); the employer still pays its own share." },
        { label: "Workers with a disability", text: "No employer's share for up to three years." },
      ],
    },
    {
      heading: "When",
      rows: [
        { label: "Registering workers", text: "On or before the day each worker joins, through the ESIC portal with Aadhaar; the insurance number lapses if the declaration is not finished within 30 days." },
        { label: "Payment", text: "Within 15 days of the end of the month the wages are for: by the 15th." },
        { label: "Paid late", text: "Interest of 12% a year, plus damages of 1% of the arrears for each month of delay, up to the arrears themselves, under the 2026 regulations in force from 21 November 2026. Damages are levied only after the employer is heard." },
      ],
    },
    {
      heading: "Contract workers",
      rows: [
        { label: "Covered", text: "A worker employed through a contractor is an employee of the establishment under the Code." },
        { label: "Who is liable", text: "The principal employer must pay both shares for every worker, including those employed through a contractor, and can recover them from the contractor's bills or as a debt." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the ESIC wage limit in 2026?",
      answer: "₹21,000 a month, and ₹25,000 for a person with a disability, under S.O. 6339(E) from 21 November 2026. A worker who joins above it is not covered; one whose wages rise above it during a contribution period stays covered until the period ends, on 30 September or 31 March.",
    },
    {
      question: "How much is the employer's ESIC contribution?",
      answer: "3.25% of wages, rounded up to the next rupee, plus the worker's 0.75%, which the employer deducts and pays with its own. On ₹18,000 that is ₹585 and ₹135.",
    },
    {
      question: "Who pays ESIC for contract workers?",
      answer: "The principal employer is responsible for both shares for workers employed through a contractor, and can recover them from the contractor. In practice the contractor pays, and the principal employer checks that it has.",
    },
  ],
  sources: ["css-2020", "esic-ceiling-2026", "esic-exempt-2026", "ss-central-rules-2026", "esi-period-2026", "mole-faq-2026", "esic-contribution", "esic-wages-circular-2025", "esi-regs-2026", "interest-2026"],
  links: [
    { href: "/epf", label: "EPF for employers" },
    { href: "/minimum-wages", label: "Minimum wages by state" },
  ],
  checked: "2026-12-01",
};
