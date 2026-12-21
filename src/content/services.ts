/**
 * The /services hub beyond its three service rows (src/content/service-pages.ts):
 * the sectors we staff and how an engagement runs. The only process text on
 * the site; llms-full.txt reads it too.
 */

/** One sentence, the #sectors anchor (/industries 308s here). */
export const SECTORS =
  "We staff manufacturing plants, warehouses and logistics hubs, FMCG and consumer goods lines, offices and campuses, and hospitality-linked sites.";

export const ENGAGEMENT_STEPS = [
  { title: "Site visit", text: "We see the work, the shifts and your safety rules." },
  { title: "Team agreed", text: "Number of workers, supervisor and rate, agreed before anyone starts." },
  { title: "Workers onboarded", text: "On our payroll and inducted to your site before day one." },
  { title: "Run and recorded", text: "A supervisor on site, and the month’s records sent to you." },
];

/**
 * The same four steps on a deepened estate page (Peenya first, owner 22 Dec
 * 2026), in the words Indian buyers and HR use: headcount, manday rate,
 * deployment, muster roll. Claims as signed off for ENGAGEMENT_STEPS and
 * the FAQs (docs/claims-register.md); the zone line is the estate's own.
 */
export const DEPLOYMENT_STEPS = [
  { title: "Site visit", text: "We see the floor, the shifts and your safety rules, and confirm the minimum wage for your address and work." },
  { title: "Headcount and rate", text: "Headcount, supervisor and manday rate, fixed before anyone starts." },
  { title: "Deployment", text: "Workers on our payroll, inducted to your site before day one, with our supervisor on the floor." },
  { title: "Monthly billing", text: "One bill a month by mandays, with the muster roll, wage register and EPF and ESIC challans." },
] as const;
