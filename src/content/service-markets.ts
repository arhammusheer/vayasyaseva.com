import type { FaqItem } from "./types";
import type { LocationCluster } from "@/content/registry/identifiers";

/**
 * Service-by-market pages (owner direction, 24 Nov 2026): one page where a
 * service has its own search demand in a market. Keyword Planner, 24 Nov
 * 2026: of the three services only housekeeping is searched with a city
 * ("housekeeping services in delhi", "... in bangalore", "... in hyderabad",
 * "... in dehradun"); loading and factory labour by city measure near zero,
 * so they have no market pages. English only: buyers search these in
 * English. The areas come from the market's location page; no figures,
 * tenants or headcounts (docs/claims-register.md).
 */
export type ServiceMarketCopy = {
  service: "housekeeping";
  market: LocationCluster;
  /** The market's short name, for breadcrumbs and links. */
  name: string;
  /** Up to 55 characters before " | Vayasya Seva". */
  metaTitle: string;
  /** 140 to 160 characters. */
  description: string;
  heading: string;
  lede: string;
  /** One paragraph: where the teams work in this market. */
  paragraph: string;
  /** Daily office cleaning, where the city searches for it: when, and what gets done. */
  office?: { heading: string; intro: string; rows: [when: string, work: string][]; note: string };
  faqs: FaqItem[];
};

export const SERVICE_MARKET_SERVICES = ["housekeeping"] as const;
export const serviceMarketPath = (service: ServiceMarketCopy["service"], market: string) => `/services/${service}/${market}`;

const wagesFaq = (place: string, states: string): FaqItem => ({
  question: `Which minimum wage applies to housekeeping staff in ${place}?`,
  answer: `The minimum wage of the state the site is in (${states}), for the worker's skill category, revised by the state through the year. The current rates are on our minimum wage pages, linked under "Rules and rates here".`,
  category: "compliance",
});
const materialsFaq: FaqItem = {
  question: "Do you provide cleaning materials and machines?",
  answer: "Yes, these can be included in the rate, if required. Otherwise your company provides them and we deploy only the staff.",
  category: "commercial",
};
const shiftsFaq: FaqItem = {
  question: "Can you provide housekeeping staff in all shifts?",
  answer: "Yes. Staff are deployed in 8-hour shifts as per your site timings and cleaning schedule, and our supervisor checks the work during the shift.",
  category: "operations",
};

export const serviceMarketPages: ServiceMarketCopy[] = [
  {
    service: "housekeeping",
    market: "delhi-ncr",
    name: "Delhi NCR",
    metaTitle: "Housekeeping Services in Delhi NCR: Plants and Offices",
    description: "Housekeeping, pantry, washroom and gardening staff for plants, warehouses and offices in Gurugram, Manesar, Noida, Faridabad, Ghaziabad and Delhi.",
    heading: "Housekeeping services in Delhi NCR.",
    lede: "Housekeeping, pantry, washroom and gardening staff for plants, warehouses and offices, as per your site’s cleaning schedule.",
    paragraph:
      "We deploy housekeeping staff at factories, warehouses and offices across Delhi NCR: IMT Manesar and Gurugram, Noida and Greater Noida, Faridabad and Ghaziabad, and Delhi's own industrial areas. The same team can take care of the shopfloor, offices, canteen, washrooms and garden.",
    faqs: [
      {
        question: "Do you supply housekeeping staff across Delhi NCR?",
        answer: "Yes. Plants, warehouses, offices and campuses in Gurugram and Manesar, Noida and Greater Noida, Faridabad and Ghaziabad, and Delhi's industrial areas.",
        category: "operations",
      },
      wagesFaq("Delhi NCR", "Delhi, Haryana or Uttar Pradesh"),
      materialsFaq,
      shiftsFaq,
    ],
  },
  {
    service: "housekeeping",
    market: "bengaluru",
    name: "Bengaluru",
    // Facility management is Bengaluru's largest buyer search (~5,900 a month
    // in the cluster, Keyword Planner 21 Dec 2026); we offer its soft
    // services only, so the page says so and names what we don't do.
    metaTitle: "Housekeeping, Facility Management Services in Bangalore",
    description: "Housekeeping services in Bangalore for factories, offices and tech parks: daily office cleaning, pantry, washroom and gardening staff with our supervisor.",
    heading: "Housekeeping and facility management services in Bengaluru.",
    lede: "Housekeeping, pantry, washroom and gardening staff for factories, warehouses, offices and tech parks, deployed with our supervisor.",
    paragraph:
      "We deploy housekeeping staff at factories, warehouses and offices across Bengaluru: Peenya, Nelamangala, Devanahalli, Doddaballapur, Hoskote, Narasapura, Whitefield, Electronic City, Bommasandra, Jigani, Attibele, Bidadi and Harohalli. The same team can take care of the shopfloor, offices, canteen, washrooms and garden.",
    // Office cleaning (owner, 22 Dec 2026): searched in Bengaluru by offices
    // and campuses. The 20-worker floor is ours everywhere, so the note says it.
    office: {
      heading: "Office cleaning services in Bengaluru.",
      intro: "For offices and tech parks that need housekeeping staff at the premises on all working days.",
      rows: [
        ["Before office hours", "Sweeping and mopping, dusting of desks, emptying of dustbins, meeting rooms kept ready"],
        ["During office hours", "Washroom cleaning and refilling, upkeep of pantry and reception"],
        ["After office hours", "Cleaning of canteen, corridors and common areas"],
        ["Weekly", "Cleaning of glass, blinds and chairs"],
      ],
      note: "The minimum requirement is around 20 workers in 8-hour shifts. We do not take one-time deep cleaning or home cleaning.",
    },
    faqs: [
      {
        question: "Do you provide housekeeping services in Bangalore for companies?",
        answer: "Yes. The staff are on our payroll and are deployed at your premises with our supervisor. If anyone is absent, the supervisor arranges a reliever.",
        category: "operations",
      },
      {
        question: "Do you provide facility management in Bangalore?",
        answer: "Yes, soft services: housekeeping, pantry, washroom upkeep and gardening. We do not provide technical maintenance or security guards.",
        category: "operations",
      },
      {
        question: "What is the cost of housekeeping staff in Bangalore?",
        answer: "We charge on manday basis. The rate is Karnataka minimum wages as per skill category and zone, plus applicable statutory dues, leave wages and our service charge. GST is extra.",
        link: { href: "/minimum-wages/karnataka#worker-cost", label: "Cost of one worker in Karnataka" },
        category: "commercial",
      },
      materialsFaq,
      shiftsFaq,
    ],
  },
  {
    service: "housekeeping",
    market: "hyderabad",
    name: "Hyderabad",
    metaTitle: "Housekeeping Services in Hyderabad: Plants and Offices",
    description: "Housekeeping, pantry, washroom and gardening staff for plants, pharma units and offices in Hyderabad: Patancheru, Jeedimetla, Cherlapally, Genome Valley.",
    heading: "Housekeeping services in Hyderabad.",
    lede: "Housekeeping, pantry, washroom and gardening staff for plants, pharma units and offices, as per your site’s cleaning schedule.",
    paragraph:
      "We deploy housekeeping staff at factories, warehouses and offices around Hyderabad: Patancheru and Pashamylaram, Jeedimetla and Medchal, Cherlapally and Nacharam, Genome Valley, and Shamshabad and Kothur. The same team can take care of the shopfloor, offices, canteen, washrooms and garden.",
    faqs: [
      {
        question: "Do you supply housekeeping staff in Hyderabad?",
        answer: "Yes. Plants, pharma units, warehouses and offices in Patancheru and Pashamylaram, Jeedimetla and Medchal, Cherlapally and Nacharam, Genome Valley, and Shamshabad and Kothur.",
        category: "operations",
      },
      wagesFaq("Hyderabad", "Telangana"),
      materialsFaq,
      shiftsFaq,
    ],
  },
  {
    service: "housekeeping",
    market: "dehradun",
    name: "Dehradun",
    metaTitle: "Housekeeping Services in Dehradun: Plants and Offices",
    description: "Housekeeping, pantry, washroom and gardening staff for plants, pharma units and offices in Dehradun, SIDCUL Selaqui and Langha Road, on your site’s routine.",
    heading: "Housekeeping services in Dehradun.",
    lede: "Housekeeping, pantry, washroom and gardening staff for plants, pharma units and offices, as per your site’s cleaning schedule.",
    paragraph:
      "We deploy housekeeping staff at factories, warehouses and offices in and around Dehradun: SIDCUL Selaqui, Langha Road, Mohabbewala and Laltappar. The same team can take care of the shopfloor, offices, canteen, washrooms and garden.",
    faqs: [
      {
        question: "Do you supply housekeeping staff in Dehradun?",
        answer: "Yes. Plants, pharma units, warehouses and offices in SIDCUL Selaqui, Langha Road, Mohabbewala and Laltappar.",
        category: "operations",
      },
      wagesFaq("Dehradun", "Uttarakhand"),
      materialsFaq,
      shiftsFaq,
    ],
  },
];

export const serviceMarketPage = (service: string, market: string) => serviceMarketPages.find((p) => p.service === service && p.market === market);
