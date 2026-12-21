import type { FaqItem } from "./types";
import type { JobRole } from "@/lib/talent-intake/rules";

export interface ServiceGuide {
  id: string;
  heading: string;
  intro: string;
  head: string[];
  /** The first cell of a row is its heading. */
  rows: string[][];
  /** Text cells stack under their headings on a phone; figures keep their columns. */
  figures?: boolean;
  note: string;
}

export interface ServiceLandingContent {
  slug: string;
  name: string;
  /** One line of the roles, for the /services rows. */
  summary: string;
  metaTitle: string;
  description: string;
  heading: string;
  lede: string;
  /** The quiet hero line for a job seeker who lands here: the matching role page. */
  jobs: { role: JobRole; label: string };
  rolesHeading: string;
  /** A ruled two-column set: the role, and one line of the work. */
  roles: { name: string; task: string }[];
  planning: string;
  /** The page's own worked answer, after the roles: a table that says something only this service has to say. */
  guide: ServiceGuide;
  faqs: FaqItem[];
}

/**
 * The three service landings, English only, in sibling order: each page's
 * "Next" link is the one after it (the last wraps to the first). Each page
 * says what is particular to it; the engagement steps live on /services, the
 * records on /compliance and the contractor line on home.
 */
export const servicePages: ServiceLandingContent[] = [
  {
    slug: "factory-labour",
    name: "Factory labour",
    summary: "Production helpers, packers, line feeders and material handlers.",
    metaTitle: "Factory Labour Contractor: Helpers and Packers",
    description:
      "Production helpers, packers and material handlers for factories in Bengaluru, Delhi NCR, Hyderabad, Punjab, Uttarakhand and Visakhapatnam, set to your shifts.",
    heading: "Factory labour for your plant.",
    lede: "A supervised shopfloor team sized to your line and your shifts.",
    jobs: { role: "factory-helper", label: "Factory helper jobs" },
    rolesHeading: "Roles we staff.",
    roles: [
      { name: "Production helpers", task: "Feed, assist and clear the line." },
      { name: "Packers and labellers", task: "Pack, label and seal finished goods." },
      { name: "Line feeders", task: "Keep material at every station." },
      { name: "Material handlers", task: "Move stock between stores and the line." },
      { name: "Quality check assistants", task: "Sort, count and set aside rejects." },
    ],
    planning:
      "Share the line, the tasks, shift timings and your site induction and safety requirements. We plan onboarding and supervision to fit the way your plant works.",
    // Arithmetic, not a claim: 60 posts a day; a seven-day site needs 7/6 of that for weekly offs;
    // leave with wages is one day for every 20 worked (OSH Code, section 32), so 1 in 20 is away.
    guide: {
      id: "headcount",
      heading: "How many workers does a line need?",
      intro: "A line with 20 posts, running three shifts of 8 hours. The roll has to be longer than the posts, because workers take their weekly off and their leave.",
      head: ["", "Six-day plant", "Seven-day plant"],
      rows: [
        ["Posts a day, 20 in each of three shifts", "60", "60"],
        ["Cover for weekly offs", "0", "10"],
        ["Cover for leave, one day for every 20 worked", "3", "4"],
        ["Workers on the roll", "63", "74"],
      ],
      figures: true,
      note: "You ask for the posts. Keeping them filled is our supervisor’s job, relievers included.",
    },
    faqs: [
      {
        question: "Can workers follow our site induction and safety process?",
        answer:
          "Yes. Your induction, PPE and safety procedures are part of planning the engagement, and our supervisors coordinate them with your site team.",
        category: "operations",
      },
      {
        question: "Can you add workers for a new line or a seasonal peak?",
        answer:
          "We plan added workers for new lines, projects and seasonal demand around your start date.",
        category: "commercial",
      },
      {
        question: "Can contract workers work on the production line?",
        answer:
          "In some cases. The labour codes keep contract labour out of a company’s core activity, except where that work is ordinarily done through a contractor, does not need full-time workers for most of the day, or has to meet a sudden rise in volume. Loading, housekeeping and canteen work are not core unless they are the company’s business.",
        link: { href: "/compliance#principal-employer", label: "What the law asks of you" },
        category: "compliance",
      },
      {
        question: "Can the workers follow our shift pattern?",
        answer:
          "Yes. Every shift is a full 8 hours, set to your plant’s timings. Tell us the pattern and we plan the team and its supervision to it.",
        category: "operations",
      },
      {
        question: "How do new workers learn our line?",
        answer:
          "We train each worker on your tasks with your team, and track their training and how long they stay.",
        category: "operations",
      },
      {
        question: "Who provides PPE and uniforms?",
        answer:
          "Tell us what your site issues and what you need us to provide. We agree it before the workers start.",
        category: "commercial",
      },
    ],
  },
  {
    slug: "loading-unloading-labour",
    name: "Loading and unloading",
    summary: "Loading, unloading, picking, packing, racking and dispatch workers.",
    metaTitle: "Loading and Unloading Labour Services for Warehouses",
    description:
      "Loading and unloading labour for warehouses, factory stores and transporters in Bengaluru, Delhi NCR, Hyderabad, Punjab, Uttarakhand and Visakhapatnam.",
    heading: "Loading and unloading labour for warehouses and dispatch.",
    lede: "Teams sized to the vehicles you handle and the hours your dock runs.",
    jobs: { role: "warehouse", label: "Warehouse jobs" },
    rolesHeading: "Work we staff.",
    roles: [
      { name: "Loading and unloading", task: "Trucks by hand, or with our certified forklift operators." },
      { name: "Container stuffing", task: "Stuffing and destuffing containers." },
      { name: "Load checks", task: "Count and check loads against the challan." },
      { name: "Picking and packing", task: "Pick and pack orders for dispatch." },
      { name: "Racking", task: "Stack, palletise and rack inbound stock." },
      { name: "Dispatch", task: "Stage and load outbound orders." },
    ],
    planning:
      "Tell us how many vehicles you handle on a normal day and on a peak day, the hours your dock runs and how the goods are packed. We size the team and its supervision to that.",
    guide: {
      id: "rates",
      heading: "Per manday, per piece or per kg.",
      intro: "Three ways to pay for loading and unloading, or hamali work. Per manday is our standard; the other two are on request.",
      head: ["Rate", "Suits", "Billed on"],
      rows: [
        ["Per manday", "Mixed loads and steady hours, or a dock that also needs picking and racking", "The muster roll"],
        ["Per piece", "Cartons, bags or crates of one kind, in numbers that change every day", "Pieces counted at the dock"],
        ["Per kg", "Bulk or bagged goods that are weighed in and out", "The weighment slip"],
      ],
      note: "Whichever you choose, the workers get at least the minimum wage, with EPF and ESIC where they apply.",
    },
    faqs: [
      {
        question: "Can loading and unloading be given on contract?",
        answer:
          "Yes, for most companies. The labour codes list loading and unloading among the work that is not a company’s core activity, unless the company is in that business.",
        link: { href: "/compliance#principal-employer", label: "What the law asks of you" },
        category: "compliance",
      },
      {
        question: "Can the workers cover night shifts and peak days?",
        answer:
          "Night work and peak days are planned into the team and its supervision.",
        category: "operations",
      },
      {
        question: "Do you supply workers for factory stores as well as warehouses?",
        answer:
          "Yes. We plan loading and unloading workers for factory stores and dispatch, warehouses and transport yards in Bengaluru, Delhi NCR, Hyderabad, Punjab, Uttarakhand and Visakhapatnam.",
        category: "operations",
      },
      {
        question: "Can you supply forklift operators?",
        answer: "Yes. We supply certified forklift operators, on their own or as part of the loading team.",
        category: "operations",
      },
      {
        question: "Who checks the loads?",
        answer: "The team counts and checks each load against the challan and reports any shortage to your stores team.",
        category: "operations",
      },
      {
        question: "How do you charge for loading and unloading?",
        answer:
          "Per manday as standard. If it suits your work better, we can contract per piece or per kg handled instead.",
        category: "commercial",
      },
    ],
  },
  {
    slug: "housekeeping",
    name: "Housekeeping and gardening",
    summary: "Housekeeping, pantry, washroom and gardening staff.",
    metaTitle: "Housekeeping Services for Factories and Offices",
    description:
      "Housekeeping staff and daily office cleaning for plants, offices and campuses in Bengaluru, Delhi NCR, Hyderabad, Punjab, Uttarakhand and Visakhapatnam.",
    heading: "Housekeeping services for factories, offices and campuses.",
    lede: "Industrial and commercial housekeeping: we provide housekeeping manpower with our supervisor, as per your site’s cleaning schedule.",
    jobs: { role: "housekeeping", label: "Housekeeping jobs" },
    rolesHeading: "Housekeeping staff we provide.",
    roles: [
      { name: "Housekeeping staff", task: "Sweeping, mopping and dusting of shopfloor, offices and common areas." },
      { name: "Pantry and canteen staff", task: "Serving, table clearing and cleaning of counters." },
      { name: "Washroom attendants", task: "Washroom cleaning in every shift." },
      { name: "Facility helpers", task: "Small upkeep work inside the premises." },
      { name: "Gardeners", task: "Watering, trimming and upkeep of lawns and outdoor areas." },
    ],
    planning:
      "Share the areas to be covered, shift timings and hygiene standards. We plan the headcount, cleaning schedule and supervision accordingly.",
    guide: {
      id: "checklist",
      heading: "Housekeeping checklist for factories and offices.",
      intro: "The usual cleaning schedule for a factory or office. We finalise it area-wise with your admin team.",
      head: ["Area", "Every shift", "Every week"],
      rows: [
        ["Shopfloor", "Aisles swept and mopped, scrap bins emptied", "Machine surrounds and floor markings cleaned"],
        ["Offices and meeting rooms", "Desks dusted, floors mopped, bins emptied", "Glass, blinds and chairs cleaned"],
        ["Washrooms", "Cleaned and refilled during the shift", "Tiles, drains and fittings scrubbed"],
        ["Pantry and canteen", "Tables cleared, counters and sinks cleaned", "Shelves, fridge and exhaust cleaned"],
        ["Stairs, lifts and reception", "Swept and mopped, handrails wiped", "Glass and signboards cleaned"],
        ["Garden and outdoor areas", "Paths swept, plants watered", "Lawns mowed, hedges trimmed"],
      ],
      note: "Share the area-wise size in sq ft, and we will suggest the headcount for each shift.",
    },
    faqs: [
      {
        question: "Do you provide cleaning materials and machines?",
        answer:
          "Yes, these can be included in the rate, if required. Otherwise your company provides them and we deploy only the staff.",
        category: "commercial",
      },
      {
        question: "Can we take housekeeping and production manpower together?",
        answer:
          "Yes. Housekeeping, production and warehouse manpower can be deployed under one contract, with a single point of contact.",
        category: "commercial",
      },
      {
        question: "Do you provide office cleaning services?",
        answer:
          "Yes, daily office cleaning by staff deployed at your premises, including canteen, washrooms and outdoor areas. The minimum requirement is around 20 workers. We do not take one-time deep cleaning or home cleaning.",
        category: "operations",
      },
      {
        question: "Can you provide housekeeping staff in all shifts?",
        answer: "Yes. Staff are deployed in 8-hour shifts, as per your site timings and cleaning schedule.",
        category: "operations",
      },
      {
        question: "Who checks the quality of cleaning?",
        answer:
          "Our supervisor, during the shift, as per the area-wise checklist finalised with your admin team.",
        category: "operations",
      },
    ],
  },
];

/**
 * /services/facility-management (owner, 22 Dec 2026): buyers search "facility
 * management services" more than any other service we staff. The people are
 * the housekeeping landing's, so it is not a fourth service: it stays out of
 * `servicePages` (home, /services, /faq). It says which half of facility
 * management we take and names what we don't supply.
 */
export const facilityPage: ServiceLandingContent = {
  slug: "facility-management",
  name: "Facility management",
  summary: "Soft services: housekeeping, washroom upkeep, pantry and gardening.",
  metaTitle: "Facility Management Services for Factories, Offices",
  description:
    "Facility management services for factories, offices and campuses: housekeeping, pantry, washroom and gardening staff with supervisor, billed on manday basis.",
  heading: "Facility management services for factories and offices.",
  lede: "We deploy housekeeping, pantry, washroom and gardening staff at factories, corporate offices and campuses, along with our supervisor.",
  jobs: { role: "housekeeping", label: "Housekeeping jobs" },
  rolesHeading: "Scope of work.",
  roles: [
    { name: "Housekeeping services", task: "Daily sweeping, mopping and dusting of shopfloor, offices, staircases and common areas." },
    { name: "Washroom upkeep", task: "Cleaning in every shift, and refilling of consumables." },
    { name: "Pantry and canteen", task: "Serving, table clearing and cleaning of counters." },
    { name: "Gardening", task: "Watering, trimming and upkeep of lawns and outdoor areas." },
    { name: "Facility helpers", task: "Small upkeep work inside the premises." },
  ],
  planning:
    "Your admin team gets one supervisor as the single point of contact, and one monthly bill for all staff. Share the area in sq ft, shift timings and hygiene standards, and we will suggest the headcount for each shift.",
  guide: {
    id: "soft-and-hard-services",
    heading: "Difference between soft services and hard services.",
    intro: "A facility management company may provide soft services, hard services or both. We provide soft services, and coordinate with your vendor for hard services.",
    head: ["", "Soft services", "Hard services"],
    rows: [
      ["Meaning", "Cleaning and upkeep of the premises", "Technical maintenance of equipment"],
      ["Scope", "Housekeeping, washrooms, pantry, gardening", "Electrical, HVAC, plumbing, lifts, DG sets"],
      ["Billing", "Manday rate, as per attendance", "Annual Maintenance Contract (AMC)"],
      ["Provided by", "Vayasya Seva", "Your technical vendor"],
    ],
    note: "Many companies count security guards under soft services. Guards can be supplied only by an agency with a PSARA licence, which we do not have.",
  },
  faqs: [
    {
      question: "Do you provide integrated facility management services?",
      answer:
        "No, we provide only soft services. Technical maintenance and security have to be given to separate vendors, and our supervisor coordinates with them at the site.",
      category: "operations",
    },
    {
      question: "How are facility management charges calculated?",
      answer:
        "On manday basis. The rate includes wages, EPF and ESIC as applicable, and our service charge. The bill is raised every month as per attendance, with GST extra. Cleaning materials and machines can be included, if required.",
      link: { href: "/services#manday-rate", label: "Manday rate calculation" },
      category: "commercial",
    },
    {
      question: "What is the minimum manpower requirement?",
      answer:
        "Around 20 workers in 8-hour shifts, for three months or more. Housekeeping, pantry, washroom and gardening staff are all counted in this.",
      category: "commercial",
    },
    {
      question: "Is office cleaning included?",
      answer:
        "Yes, daily office cleaning is done by the staff deployed at your premises. We do not take one-time deep cleaning or home cleaning.",
      category: "operations",
    },
    {
      question: "In which cities do you provide facility management services?",
      answer:
        "Bengaluru, Delhi NCR, Hyderabad and Visakhapatnam, and across Punjab and Uttarakhand. For any other location, share the site address and we will confirm whether we can deploy staff there.",
      link: { href: "/locations", label: "Locations" },
      category: "commercial",
    },
  ],
};

export function getServicePage(slug: string) {
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown service page: ${slug}`);
  return page;
}

/** The sibling after a landing, for its one "Next" link. */
export function nextServicePage(slug: string) {
  const i = servicePages.findIndex((p) => p.slug === slug);
  return servicePages[(i + 1) % servicePages.length];
}
