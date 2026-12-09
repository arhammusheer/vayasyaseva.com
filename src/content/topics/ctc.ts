import type { TopicPage } from "./types";

/**
 * /ctc-calculator: what one worker costs an employer, a month and a day,
 * from the state's minimum wage (10 Dec 2026). The arithmetic is
 * src/content/worker-cost.ts; each state's numbers come from the wage, PT,
 * LWF and holiday pages (worker-cost-states.ts), so this page restates no
 * rate of its own. Read against the Code on Wages s.2(y), the Code on
 * Social Security s.2(88) and the OSH Code ss.27 and 32.
 *
 * Built because reference readers (two thirds of the site's visits, Umami,
 * Dec 2026) almost never reached the business pages: a buyer pricing a
 * crew wants the day's cost, which is how we price.
 */
export const ctcTopic: TopicPage = {
  path: "/ctc-calculator",
  title: "CTC Calculator for Workers: Cost a Month and a Day",
  description:
    "Work out what one worker costs: the state's minimum wage, your allowances, EPF, ESIC, bonus, leave with wages and holidays, ending in a daily cost per worker.",
  breadcrumb: "CTC calculator",
  heading: "What one worker costs.",
  lede: "Start from the state's minimum wage, add the allowances you pay, and keep the dues that apply. The calculator ends in what a worker costs you each day.",
  glance: [
    { label: "Employer's PF", note: "12%, with EDLI and admin 0.5% each", value: "13%", key: true },
    { label: "Employer's ESIC", note: "on wages up to ₹21,000", value: "3.25%" },
    { label: "Bonus", note: "8⅓% to 20%, wages up to ₹21,000", value: "8.33%" },
    { label: "Leave with wages", note: "one day for every 20 worked", value: "1 in 20" },
  ],
  updatedFrom: "the labour codes and each state's own notifications",
  rules: [
    {
      heading: "What counts as wages",
      rows: [
        { label: "Wages", text: "Basic pay, dearness allowance (VDA) and retaining allowance, and any other pay that is not on the Codes' list of exclusions, such as a special or attendance allowance. EPF, ESIC, bonus and gratuity are worked out on wages." },
        { label: "Left out", text: "House rent allowance, conveyance, overtime, commission, and allowances for the job's own expenses such as washing or uniforms. Bonus and the employer's own PF are not pay at all." },
        { label: "Half of pay", text: "If the left-out allowances come to more than half of all pay, the part above half is counted as wages. A structure with a small basic and large allowances does not lower the dues." },
        { label: "Minimum wage", text: "Compared with wages: basic and VDA, and other pay that counts. A large HRA does not make up for a basic below the notified rate." },
      ],
    },
    {
      heading: "What the employer pays on top",
      rows: [
        { label: "EPF", text: "12% of wages up to ₹25,000 a month, plus 0.5% for EDLI and 0.5% admin charges. The worker's own 12% comes out of their pay." },
        { label: "ESIC", text: "3.25% of wages, where wages are ₹21,000 a month or less and the area is covered; the worker pays 0.75%, or nothing on ₹176 a day or less." },
        { label: "Bonus", text: "At least 8⅓% of a year's wages for workers on up to ₹21,000 a month, worked out on ₹7,000 or the minimum wage, whichever is higher. Shown as a twelfth each month." },
        { label: "Leave with wages", text: "One day of paid leave for every 20 days worked, once a worker has worked 180 days in the year: 1.3 days in a 26-day month. Paid at the day's full earnings without overtime. If the leave is taken, you pay for a day not worked; if not, it is carried or paid out." },
        { label: "Holidays", text: "The paid national and festival holidays the state's law gives, at a day's pay, spread over the year." },
        { label: "Gratuity", text: "15 days' wages for each year of service, due after five years or one year on a fixed term. Off to start with; switch it on to set aside a twelfth each month." },
        { label: "Welfare fund", text: "The employer's share of the state's Labour Welfare Fund, spread over the year." },
      ],
    },
    {
      heading: "How to read the result",
      rows: [
        { label: "A day", text: "The month's cost divided by 26 working days, the way the wage pages count a month. Overtime, canteen, transport and the contractor's own costs are not in it unless you add them." },
        { label: "Take-home", text: "Pay less the worker's PF, ESIC, professional tax and welfare fund share. Income tax is not worked out." },
        { label: "Rounding", text: "EPF to the nearest rupee and ESIC up to the next rupee, as each scheme requires; yearly sums are shown as a month's share." },
      ],
    },
  ],
  faqs: [
    {
      question: "What is CTC for a worker on the minimum wage?",
      answer: "Pay plus what the employer adds on top: 13% for EPF, 3.25% for ESIC up to ₹21,000 of wages, a bonus of at least 8⅓%, leave with wages of about 5%, and the state's paid holidays. On a minimum wage of ₹15,000 a month that comes to about ₹19,800 a month, or ₹760 a day.",
    },
    {
      question: "How do I work out the daily cost of a worker?",
      answer: "Divide the month's cost to the employer by 26, the working days in a month. The calculator does this after adding the statutory dues, so the daily figure is what each manday costs.",
    },
    {
      question: "Does HRA count for PF?",
      answer: "No, unless the allowances left out of wages, HRA among them, come to more than half of all pay. Then the part above half is counted as wages for PF, ESIC, bonus and gratuity.",
    },
    {
      question: "Is leave with wages part of CTC?",
      answer: "Yes, where the worker is entitled to it: one day's paid leave for every 20 days worked after 180 days in the year. It costs about one twentieth of pay. Switch it off if you have already counted paid leave in the days you pay for.",
    },
  ],
  sources: ["cow-2019-wages", "css-2020-wages", "osh-code-2020-leave", "epf-scheme-2026", "esic-contribution", "cow-2019-bonus", "css-2020-gratuity"],
  links: [
    { href: "/minimum-wages", label: "Minimum wages by state" },
    { href: "/epf", label: "EPF for employers" },
    { href: "/bonus", label: "Statutory bonus" },
  ],
  checked: "2026-12-10",
};
