/**
 * The /services hub beyond its three service rows (src/content/service-pages.ts):
 * the sites we staff, what to send for a quotation and how a deployment
 * starts. llms-full.txt reads them too. The worked manday rate comes from
 * src/content/manday-cost.ts.
 */

/** The sites we staff and the roles each one takes, the #sectors anchor (/industries 308s here). Roles as on the service pages. */
export const SITES = [
  { title: "Manufacturing plants", text: "Production helpers, line feeders, material handlers and quality check assistants." },
  { title: "FMCG and consumer goods lines", text: "Packers and labellers on the line, and loading teams for dispatch." },
  { title: "Warehouses and logistics hubs", text: "Loading, picking, packing, racking and dispatch workers, and certified forklift operators." },
  { title: "Offices and campuses", text: "Housekeeping staff, pantry assistants, washroom attendants and gardeners." },
  { title: "Hospitality-linked sites", text: "Housekeeping, canteen and gardening staff." },
];

/**
 * What a buyer sends for a quotation (owner, 22 Dec 2026: content that
 * answers what buyers search, "manpower supply quotation" and "manpower
 * requisition"). Each line says what it decides.
 */
export const QUOTATION_ITEMS = [
  { title: "Roles and grade", text: "Helper, packer, loader or housekeeping, and whether the work is unskilled, semi-skilled or skilled. The grade sets the minimum wage." },
  { title: "Headcount for each shift", text: "The posts you want filled, and whether the site runs six days or seven. We are set up for teams of about 20 or more." },
  { title: "Shift timings", text: "General, two or three shifts of 8 hours, and any night work." },
  { title: "Site address", text: "The state and the zone decide the minimum wage, the Professional Tax and the welfare fund." },
  { title: "Start date and period", text: "When the team is needed, and for how long: three months or longer." },
  { title: "What your site provides", text: "PPE, uniform, canteen and transport. Whatever is left to us goes into the rate." },
];

/**
 * How a deployment starts, the only process text on the site: /services and
 * the place pages that show it, in the words Indian buyers and HR use
 * (headcount, manday rate, deployment, muster roll). Claims as signed off
 * for the FAQs (docs/claims-register.md).
 */
export const DEPLOYMENT_STEPS = [
  { title: "Site visit", text: "We see the floor, the shifts and your safety rules, and confirm the minimum wage for your address and work." },
  { title: "Headcount and rate", text: "Headcount, supervisor and manday rate, fixed before anyone starts." },
  { title: "Deployment", text: "Workers on our payroll, inducted to your site before day one, with our supervisor on the floor." },
  { title: "Monthly billing", text: "One bill a month by mandays, with the muster roll, wage register and EPF and ESIC challans." },
] as const;
