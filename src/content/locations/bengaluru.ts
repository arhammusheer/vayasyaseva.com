import type { FaqItem } from "../types";
import type { LocationCopy } from "./types";
import { wageStatePath } from "@/content/registry/identifiers";

/**
 * Bengaluru: the hub and four industrial areas, on the location page
 * structure (owner direction, 17 Oct 2026). Facts from the research of 16 and
 * 17 Oct 2026, each cited in `sources`. Peenya (a Special Investment Region)
 * and Electronic City (an industrial township) are asked to confirm their
 * wage zone. No tenant names, headcounts or registration claims; security
 * guards are out of scope (no PSARA licence). Wages link to the Karnataka
 * wage page.
 */

const RULES_LINK = { href: wageStatePath("karnataka"), label: "Karnataka minimum wages" };

const KA_DUES = "Professional Tax is ₹200 a month on wages of ₹25,000 or more (₹300 in February), and the Labour Welfare Fund is ₹50 from the worker and ₹100 from the employer each year.";

// Estates end the answer with the cost a day (wageZones) instead of the dues, which the linked wage page shows.
const wagesFaq = (zone: string, dues = true): FaqItem => ({
  question: "Which minimum wage and rules apply?",
  answer: `Karnataka's notification of 22 May 2026, by skill and zone; ${zone}${dues ? ` ${KA_DUES}` : ""}`,
  link: RULES_LINK,
  category: "compliance",
});

// Deepened estates (owner, 22 Dec 2026): two buyer questions every estate page answers, in signed-off claims.
const TEAM_FAQ: FaqItem = {
  question: "What is the minimum team size?",
  answer: "About 20 workers or more, on 8-hour shifts, for three months or longer. Headcount, supervisor and manday rate are fixed before deployment.",
  category: "commercial",
};
const RELIEVER_FAQ: FaqItem = {
  question: "Who arranges relievers when a worker is absent?",
  answer: "Our supervisor on site. They keep the muster roll, allot shifts and put relievers in for absentees, so your production team doesn't chase attendance.",
  category: "operations",
};

// Trade rows shared by several estates; each estate names only trades its own `sources` back.
const HOUSEKEEPING = { trade: "Shop floors and canteens", roles: "Housekeeping staff and canteen assistants", work: "A cleaning routine agreed per area, checked by our supervisor through the shift." };
const DESPATCH = { trade: "Stores and despatch", roles: "Loading and unloading workers", work: "Trucks by hand or with our certified forklift operators, loads checked against the challan." };
const WAREHOUSE = (trade: string) => ({ trade, roles: "Loading, picking and packing workers", work: "Trucks by hand or with our certified forklift operators; orders picked, packed and staged for dispatch." });
const FOOD = { trade: "Food processing", roles: "Packers and labellers", work: "Pack, label and seal finished goods, under your hygiene rules." };

const SRC = {
  rename: { label: "Bengaluru: renamed from Bangalore on 1 November 2014", url: "https://en.wikipedia.org/wiki/Bengaluru" },
  investUrban: { label: "Invest Karnataka: Bengaluru Urban district", url: "https://investkarnataka.co.in/our-districts/bengaluru-urban/", official: true },
  investRural: { label: "Invest Karnataka: Bengaluru Rural district", url: "https://investkarnataka.co.in/our-districts/bengaluru-rural/", official: true },
  investKolar: { label: "Invest Karnataka: Kolar district", url: "https://investkarnataka.co.in/our-districts/kolar/", official: true },
  msmeDi: { label: "MSME-DI: Bangalore Urban district industrial profile (2012)", url: "https://dcmsme.gov.in/dips/Bangalore%20Urban%20District.pdf", official: true },
  elcita: { label: "ELCITA: Electronic City Industrial Township Authority", url: "https://www.elcita.in/", official: true },
  peenyaSir: { label: "India Briefing: Karnataka notifies Peenya as a Special Investment Region", url: "https://www.india-briefing.com/news/karnataka-notifies-peenya-as-special-investment-region-38147.html/" },
  gba: { label: "Deccan Herald: Greater Bengaluru area to remain the BBMP area", url: "https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fgreater-bengaluru-area-to-remain-same-as-bbmp-area-three-corporations-likely-3542788" },
  greenLine: { label: "Green Line (Namma Metro)", url: "https://en.wikipedia.org/wiki/Green_Line_(Namma_Metro)" },
  yellowLine: { label: "Yellow Line (Namma Metro)", url: "https://en.wikipedia.org/wiki/Yellow_Line_(Namma_Metro)" },
  purpleLine: { label: "Purple Line (Namma Metro)", url: "https://en.wikipedia.org/wiki/Purple_Line_(Namma_Metro)" },
  warehouse2026: { label: "Tribune (Cushman & Wakefield): Bengaluru warehouse leasing, H1 2026", url: "https://www.tribuneindia.com/news/business/bengaluru-warehouse-leasing-jumps-78-to-3-1-msf-in-h1-2026-fastest-growth-among-major-markets/" },
  strr: { label: "Asianet: Bengaluru–Chennai Expressway and STRR stretches open", url: "https://newsable.asianetnews.com/karnataka-news/bengaluru-chennai-expressway-new-25-km-stretch-opens-100-km-now-accessible-toll-charges-announced-articleshow-b071o72" },
  attibele: { label: "Attibele", url: "https://en.wikipedia.org/wiki/Attibele" },
  narasapura: { label: "Narasapura Industrial Area", url: "https://en.wikipedia.org/wiki/Narasapura_Industrial_Area" },
  eastCorp: { label: "Bengaluru East City Corporation", url: "https://en.wikipedia.org/wiki/Bengaluru_East_City_Corporation" },
  investSouth: { label: "Invest Karnataka: Bengaluru South (Ramanagara) district, industrial areas by phase", url: "https://www.investkarnataka.co.in/districts/ramanagara/", official: true },
  investRuralAreas: { label: "Invest Karnataka: Bengaluru Rural district, industrial areas", url: "https://www.investkarnataka.co.in/districts/bengaluru-rural/", official: true },
  investKolarAreas: { label: "Invest Karnataka: Kolar district, industrial areas by phase", url: "https://www.investkarnataka.co.in/districts/kolar/", official: true },
  southRename: { label: "The News Minute: Ramanagara renamed Bengaluru South, Ramanagara town stays the headquarters", url: "https://www.thenewsminute.com/karnataka/karnataka-govt-renames-ramanagara-as-bengaluru-south-district" },
  bidadi: { label: "Bidadi", url: "https://en.wikipedia.org/wiki/Bidadi" },
  kumbalgodu: { label: "Kumbalgodu", url: "https://en.wikipedia.org/wiki/Kumbalgodu" },
  harohalliPark: { label: "Business Standard: environment clearance for the Harohalli industrial park", url: "https://www.business-standard.com/article/pti-stories/green-nod-to-karnataka-s-rs-1-561-cr-harohalli-industrial-park-117100100066_1.html" },
  metroPhase3: { label: "Deccan Herald: Namma Metro phase 3, and regional rail in place of metro lines to Harohalli and Bidadi", url: "https://www.deccanherald.com/amp/story/india/karnataka/bengaluru/centre-set-to-approve-bengaluru-namma-metro-phase-3-with-double-decker-4034977" },
  tumakuruMetro: { label: "Siasat: Karnataka cabinet approves the Bengaluru–Tumakuru metro (Dec 2026)", url: "https://www.siasat.com/bengaluru-tumakuru-metro-project-gets-karnataka-cabinet-nod-3595036/" },
  dobbaspet: { label: "Dobbaspet", url: "https://en.wikipedia.org/wiki/Dobbaspet" },
  nelamangala: { label: "Nelamangala", url: "https://en.wikipedia.org/wiki/Nelamangala" },
  aerospacePark: { label: "Lok Sabha unstarred question 566 (3 Feb 2026): Aerospace Park Phase 1, 1,000 acres near Kempegowda airport", url: "https://heavyindustries.gov.in/sites/default/files/2026-02/lsauq_566.pdf", official: true },
  blueLine: { label: "Swarajya: Blue Line to the airport, Hebbal–airport targeted for September 2027", url: "https://swarajyamag.com/news-brief/bengaluru-metro-blue-line-to-open-in-phases-full-airport-connectivity-now-targeted-for-march-2028" },
  doddaballapur: { label: "Doddaballapura", url: "https://en.wikipedia.org/wiki/Doddaballapura" },
  kaWages: { label: "Karnataka Labour Department: single minimum wage notification, 22 May 2026", url: "https://karmikaspandana.karnataka.gov.in/uploads/media_to_upload1780292271.pdf", official: true },
};

export const bengaluruPages: LocationCopy[] = [
  {
    cluster: "bengaluru",
    name: "Bengaluru",
    placeId: "bengaluru",
    metaTitle: "Manpower Company and Labour Contractor in Bangalore",
    description:
      "Labour supplier for factories, warehouses and campuses in Bangalore: supervised contract workers in Peenya, Bommasandra, Jigani, Electronic City and Hoskote.",
    heading: "Labour contractor and manpower supplier in Bengaluru.",
    lede: "Supervised contract workers for factories, warehouses and campuses across Bengaluru's industrial belts.",
    paragraph:
      "Bengaluru, named Bangalore until 2014, has its factories and warehouses in belts all round the city, most of them KIADB industrial areas: engineering on Tumakuru Road, pharma and chemicals on Hosur Road, electronics and tech campuses in the south and east, warehousing and components to the east, cars to the south-west and aerospace by the airport. We take requirements from units in {areas}.",
    areas: [
      { href: "/locations/bengaluru/peenya", name: "Peenya" },
      { href: "/locations/bengaluru/bommasandra-jigani-attibele", name: "Bommasandra, Jigani and Attibele" },
      { href: "/locations/bengaluru/electronic-city-whitefield", name: "Electronic City and Whitefield" },
      { href: "/locations/bengaluru/nelamangala-dabaspet-sompura", name: "Nelamangala, Dabaspet and Sompura" },
      { href: "/locations/bengaluru/hoskote-narasapura", name: "Hoskote, Narasapura, Malur and Vemagal" },
      { href: "/locations/bengaluru/kumbalgodu-bidadi-harohalli", name: "Kumbalgodu, Bidadi and Harohalli" },
      { href: "/locations/bengaluru/devanahalli-doddaballapur", name: "Devanahalli and Doddaballapur" },
    ],
    faqs: [
      {
        question: "Are you a manpower supplier in Bangalore?",
        answer: "Yes. We supply contract labour: supervised factory, loading and unloading, and housekeeping workers, on our payroll and run on your site by our supervisor.",
        category: "commercial",
      },
      {
        question: "Do you have workers in Bengaluru?",
        answer: "We keep a worker list for Bengaluru, and job seekers across the city join it on our Bengaluru jobs page. We pick the workers for your site from it.",
        category: "operations",
      },
      wagesFaq("the zone depends on the address, so we confirm it with you before pricing."),
      {
        question: "Can you supply security guards?",
        answer: "No. Security work needs a private security agency licence, which we don't hold.",
        category: "commercial",
      },
    ],
    sources: [SRC.rename, SRC.investUrban, SRC.investRural, SRC.investKolar, SRC.msmeDi, SRC.kaWages, SRC.gba],
  },
  {
    cluster: "bengaluru",
    estate: "peenya",
    name: "Peenya",
    placeId: "peenya",
    metaTitle: "Labour Contractor in Peenya Industrial Area, Bangalore",
    description:
      "Manpower supplier for Peenya Industrial Area in Bangalore: supervised factory, loading and housekeeping workers for its engineering and garment units.",
    heading: "Labour contractor in Peenya Industrial Area.",
    lede: "Supervised manpower for the engineering and garment units of Bengaluru's oldest large industrial area.",
    paragraph:
      "Peenya is Bengaluru's oldest large engineering base, on Tumakuru Road (NH 48). Its units are mostly CNC machining, die-casting, fabrication, tooling and garments.",
    faqs: [
      {
        question: "Do you supply contract labour in Peenya?",
        answer: "Yes. Supervised factory, loading and unloading, and housekeeping workers for units across Peenya's phases and the KSSIDC estate.",
        category: "commercial",
      },
      {
        question: "Can you supply machine-shop helpers?",
        answer: "Yes. Shop-floor helpers, packers and material handlers for Peenya's units. Further out on Tumakuru Road, we also staff the Nelamangala warehouses and the Dabaspet and Sompura industrial areas.",
        link: { href: "/locations/bengaluru/nelamangala-dabaspet-sompura", label: "Nelamangala, Dabaspet and Sompura" },
        category: "operations",
      },
      wagesFaq("we confirm Peenya's zone for your address before pricing.", false),
      {
        question: "How do workers reach Peenya?",
        answer: "Most use the Green Line, which has five stations through the area, or buses on Tumakuru Road. Sites on the Nelamangala side need buses or company transport.",
        category: "operations",
      },
      TEAM_FAQ,
      RELIEVER_FAQ,
    ],
    // Peenya's trades (MSME-DI profile) mapped to the roles on the service pages; claims as signed off there.
    trades: [
      { trade: "CNC machining and tooling", roles: "Production helpers and material handlers", work: "Load blanks, clear chips and move parts between machines, stores and inspection." },
      { trade: "Die-casting and fabrication", roles: "Production helpers and loaders", work: "Feed and clear the line, stack castings and load finished lots." },
      { trade: "Garment units", roles: "Packers and quality check assistants", work: "Fold, tag, count and pack for despatch, and set rejects aside." },
      DESPATCH,
      HOUSEKEEPING,
    ],
    checked: "2026-12-21",
    facts: [
      { label: "Run by", value: "KIADB, a Special Investment Region since 2025" },
      { label: "Size", value: "About 1,461 acres, Phases 1 to 4, beside KSSIDC's estate" },
      { label: "Metro", value: "Green Line: Peenya, Peenya Industry, Jalahalli, Dasarahalli, Nagasandra" },
    ],
    // BBMP ward until KIADB became its township authority (SIR, June 2025): Zone 1 or 3 is unsettled, so both.
    wageZones: { state: "karnataka", zones: ["zone-3", "zone-1"] },
    sources: [SRC.peenyaSir, SRC.msmeDi, SRC.greenLine, SRC.kaWages],
  },
  {
    cluster: "bengaluru",
    estate: "bommasandra-jigani-attibele",
    name: "Bommasandra, Jigani and Attibele",
    placeId: "bommasandra-jigani-attibele",
    // "Bommasandra industrial area" alone is ~27,100 searches a month, Jigani's ~12,100 (21 Dec 2026).
    metaTitle: "Labour Contractor: Bommasandra, Jigani Industrial Area",
    description:
      "Labour supplier for Bommasandra, Jigani and Attibele industrial areas on Hosur Road, Bangalore: supervised factory, loading and housekeeping workers.",
    heading: "Labour contractor in Bommasandra, Jigani and Attibele industrial areas.",
    lede: "Supervised manpower for the KIADB parks on Hosur Road and in Anekal taluk, up to the Tamil Nadu border.",
    paragraph:
      "Bommasandra, Jigani and Attibele run south-east from the city to the Tamil Nadu border at Attibele, with the Bommasandra–Jigani Link Road between the first two. The belt leans to pharma, API and chemical units, with cold storage and a stone-cutting cluster in Jigani.",
    faqs: [
      {
        question: "Do you supply contract labour in Bommasandra, Jigani and Attibele?",
        answer: "Yes. Supervised factory, loading and unloading, and housekeeping workers, working under your site's induction, hygiene and PPE rules.",
        category: "commercial",
      },
      {
        question: "Our workers live in Hosur. Which state's rates apply?",
        answer: "The site's. Workers in Karnataka are paid at least Karnataka's rate for the zone, whatever state they live in.",
        category: "compliance",
      },
      wagesFaq("these areas are in Zone 3.", false),
      {
        question: "Is there a metro to these sites?",
        answer: "To Bommasandra, yes: the Yellow Line ends at Hebbagodi and Bommasandra. Jigani and Attibele need buses or company transport.",
        category: "operations",
      },
      TEAM_FAQ,
      RELIEVER_FAQ,
    ],
    facts: [
      { label: "Run by", value: "KIADB, with KSSIDC estates among its parks" },
      { label: "Roads", value: "Hosur Road (NH 44) and the NICE Road, Anekal taluk" },
      { label: "Metro", value: "Yellow Line to Hebbagodi and Bommasandra" },
    ],
    wageZones: { state: "karnataka", zones: ["zone-3"] },
    trades: [
      { trade: "Pharma and API units", roles: "Production helpers and packers", work: "Line and packing work under your site's induction, hygiene and PPE rules." },
      { trade: "Chemical units", roles: "Material handlers and loaders", work: "Drums, bags and raw material moved between stores and the plant, under your PPE rules." },
      { trade: "Cold storage", roles: "Loading and unloading workers", work: "Trucks in and out of the chambers, loads checked against the challan." },
      HOUSEKEEPING,
    ],
    checked: "2026-12-21",
    sources: [SRC.investUrban, SRC.msmeDi, SRC.attibele, SRC.yellowLine, SRC.gba, SRC.kaWages],
  },
  {
    cluster: "bengaluru",
    estate: "electronic-city-whitefield",
    name: "Electronic City and Whitefield",
    placeId: "electronic-city-whitefield",
    metaTitle: "Manpower Supply in Electronic City and Whitefield",
    description:
      "Supervised housekeeping, factory and loading workers for Electronic City and Whitefield in Bangalore: electronics, biotech units and large tech campuses.",
    heading: "Contract labour in Electronic City and Whitefield.",
    lede: "Supervised manpower for electronics and biotech units, and for the facility work of Bengaluru's large tech campuses.",
    paragraph:
      "Electronic City and Whitefield are Bengaluru's two technology districts, at opposite ends of the city. Both hold electronics and biotech units alongside large tech campuses, which need housekeeping, pantry and grounds teams as much as shop-floor hands.",
    faqs: [
      {
        question: "Do you supply contract labour in Electronic City and Whitefield?",
        answer: "Yes. Housekeeping and facility workers for campuses, and helpers and packers for electronics and biotech units, under your hygiene and gowning rules.",
        category: "commercial",
      },
      {
        question: "Can you run housekeeping for a tech campus, including security?",
        answer: "Housekeeping, pantry and washroom teams, yes, with our supervisor checking the routine through the day. Security, no: it needs a private security agency licence, which we don't hold.",
        category: "operations",
      },
      wagesFaq("Whitefield is Zone 1, and we confirm Electronic City's zone for your address before pricing.", false),
      {
        question: "How do workers reach these sites?",
        answer: "By metro: the Yellow Line serves Electronic City, and the Purple Line runs through Hoodi and Kundalahalli to Whitefield.",
        category: "operations",
      },
      TEAM_FAQ,
      RELIEVER_FAQ,
    ],
    facts: [
      { label: "Electronic City", value: "ELCITA township, about 903 acres, on the Yellow Line" },
      { label: "Whitefield", value: "KIADB's EPIP, inside Greater Bengaluru, on the Purple Line" },
    ],
    wageZones: { state: "karnataka", zones: ["zone-3", "zone-1"] },
    trades: [
      { trade: "Electronics units", roles: "Production helpers, packers and quality check assistants", work: "Assist the line, pack and label, and sort out rejects, under your gowning rules." },
      { trade: "Biotech units", roles: "Production helpers and material handlers", work: "Materials, packing and clean-area upkeep, under your hygiene rules." },
      { trade: "Tech campuses", roles: "Housekeeping staff and washroom attendants", work: "A cleaning routine agreed per area, checked by our supervisor through the day." },
      { trade: "Pantries and grounds", roles: "Pantry assistants and gardeners", work: "Serve and clear the pantry; lawns, beds and outdoor areas kept up." },
    ],
    checked: "2026-12-21",
    sources: [SRC.elcita, SRC.msmeDi, SRC.eastCorp, SRC.yellowLine, SRC.purpleLine, SRC.gba, SRC.kaWages],
  },
  {
    cluster: "bengaluru",
    estate: "hoskote-narasapura",
    name: "Hoskote, Narasapura, Malur and Vemagal",
    placeId: "hoskote-narasapura",
    // "Malur industrial area" ~2,400 a month, Narasapura and Vemagal ~1,900, Hoskote ~1,600 (KP, 21 Dec 2026).
    metaTitle: "Labour Contractor: Hoskote, Narasapura, Malur, Vemagal",
    description:
      "Manpower supplier for Hoskote's warehouses and the Narasapura, Malur and Vemagal industrial areas east of Bangalore: supervised loading and factory workers.",
    heading: "Labour contractor in Hoskote, Narasapura, Malur and Vemagal.",
    lede: "Supervised manpower for the eastern warehouse belt and the KIADB industrial areas of Kolar district.",
    paragraph:
      "East of the city, Hoskote took 46% of Bengaluru's warehouse leasing in the first half of 2026, mostly logistics and e-commerce. Narasapura, Malur and Vemagal, in Kolar district, make automobile, smartphone, machinery and aerospace components.",
    faqs: [
      {
        question: "Do you supply contract labour in Hoskote, Narasapura, Malur and Vemagal?",
        answer: "Yes. Loading, picking, packing and dispatch workers for Hoskote's warehouses, and supervised shop-floor helpers and packers for the Kolar district factories.",
        category: "commercial",
      },
      {
        question: "How do workers get to sites 50 km out?",
        answer: "There is no metro. Malur has a station on the Bengaluru–Chennai line, and Narasapura is about 15 km from Kolar. We plan company transport or housing for the workers with you before they start.",
        category: "operations",
      },
      wagesFaq("all four are in Zone 3.", false),
      TEAM_FAQ,
      RELIEVER_FAQ,
    ],
    facts: [
      { label: "Hoskote", value: "Warehousing on Old Madras Road (NH 75)" },
      { label: "Narasapura", value: "KIADB, about 700 acres, 55 km out in Kolar district" },
      { label: "Malur and Vemagal", value: "KIADB, about 917 and 666 acres, Kolar district" },
    ],
    wageZones: { state: "karnataka", zones: ["zone-3"] },
    trades: [
      WAREHOUSE("Hoskote's warehouses"),
      { trade: "Automobile and machinery components", roles: "Production helpers and material handlers", work: "Feed and clear the line, and move parts between stores and the line." },
      { trade: "Smartphone components", roles: "Packers and quality check assistants", work: "Pack, label and count, and set rejects aside." },
      HOUSEKEEPING,
    ],
    checked: "2026-12-21",
    sources: [SRC.investRural, SRC.investKolar, SRC.investKolarAreas, SRC.narasapura, SRC.warehouse2026, SRC.strr, SRC.kaWages],
  },
  {
    cluster: "bengaluru",
    estate: "kumbalgodu-bidadi-harohalli",
    name: "Kumbalgodu, Bidadi and Harohalli",
    placeId: "kumbalgodu-bidadi-harohalli",
    // "<area> industrial area": Kumbalgodu ~2,400 a month, Harohalli ~1,900, Bidadi ~1,600 (KP, 21 Dec 2026).
    metaTitle: "Labour Contractor: Kumbalgodu, Harohalli, Bidadi",
    description:
      "Labour supplier for the Kumbalgodu, Bidadi and Harohalli industrial areas, south-west of Bangalore: supervised factory, loading and housekeeping workers.",
    heading: "Labour contractor in Kumbalgodu, Bidadi and Harohalli industrial areas.",
    lede: "Supervised manpower for the KIADB parks on Mysuru Road and Kanakapura Road, south-west of the city.",
    paragraph:
      "South-west of Bengaluru, Kumbalgodu and Bidadi sit on Mysuru Road and its expressway, and Harohalli on Kanakapura Road, the last two in Bengaluru South district. Bidadi is one of Karnataka's automobile clusters, with food processing beside it; Harohalli is a multi-product park still growing phase by phase.",
    facts: [
      { label: "Kumbalgodu", value: "KIADB Phases 1 and 2, on Mysuru Road past Kengeri" },
      { label: "Bidadi", value: "KIADB, about 1,500 acres, on the Mysuru expressway (NH 275)" },
      { label: "Harohalli", value: "KIADB, about 3,650 acres in five phases, on Kanakapura Road" },
    ],
    wageZones: { state: "karnataka", zones: ["zone-3"] },
    faqs: [
      {
        question: "Do you supply contract labour in Kumbalgodu, Bidadi and Harohalli?",
        answer: "Yes. Supervised factory, loading and unloading, and housekeeping workers, working under your site's induction, safety and hygiene rules.",
        category: "commercial",
      },
      {
        question: "How do workers reach these sites?",
        answer: "There is no metro yet: the Purple Line ends at Challaghatta, and lines on to Bidadi and Harohalli are only being studied. Bidadi has a station on the Mysuru line; otherwise we plan buses or company transport with you.",
        category: "operations",
      },
      wagesFaq("these areas are in Zone 3.", false),
      TEAM_FAQ,
      RELIEVER_FAQ,
    ],
    trades: [
      { trade: "Automobile plants and suppliers", roles: "Production helpers and line feeders", work: "Keep material at every station, and feed and clear the line." },
      FOOD,
      DESPATCH,
      HOUSEKEEPING,
    ],
    checked: "2026-12-21",
    sources: [SRC.investUrban, SRC.investSouth, SRC.southRename, SRC.kumbalgodu, SRC.bidadi, SRC.harohalliPark, SRC.metroPhase3, SRC.purpleLine, SRC.kaWages],
  },
  {
    cluster: "bengaluru",
    estate: "nelamangala-dabaspet-sompura",
    name: "Nelamangala, Dabaspet and Sompura",
    placeId: "nelamangala-dabaspet-sompura",
    // Sompura industrial area ~1,900 a month, Dabaspet ~1,000 (+720 companies lists), Nelamangala warehouse ~720 (KP, 21 Dec 2026).
    metaTitle: "Labour Contractor: Sompura, Dabaspet, Nelamangala",
    description:
      "Manpower supplier for Nelamangala's warehouses and the Dabaspet and Sompura industrial areas on Tumakuru Road: supervised loading, factory and cleaning staff.",
    heading: "Labour contractor in Nelamangala, Dabaspet and Sompura.",
    lede: "Supervised manpower for the warehouse belt and the KIADB industrial areas on Tumakuru Road, beyond Peenya.",
    paragraph:
      "Beyond Peenya, Tumakuru Road (NH 48) runs through Nelamangala, a logistics town, to the industrial areas at Dabaspet and Sompura. The units lean to mechanical, automobile and electrical engineering, with warehouses along the highway.",
    facts: [
      { label: "Run by", value: "KIADB: Dabaspet in six phases, Sompura among them; KSSIDC at Nelamangala" },
      { label: "From the city", value: "About 51 km to Dabaspet on NH 48" },
      { label: "Metro", value: "None yet: buses or company transport" },
    ],
    wageZones: { state: "karnataka", zones: ["zone-3"] },
    faqs: [
      {
        question: "Do you supply contract labour in Nelamangala, Dabaspet and Sompura?",
        answer: "Yes. Loading, picking, packing and dispatch workers for the warehouses, and supervised shop-floor helpers and packers for the factories.",
        category: "commercial",
      },
      {
        question: "Will the metro reach these sites?",
        answer: "Karnataka's cabinet approved a Green Line extension from Madavara to Tumakuru, through Nelamangala, Sompura and Dabaspet, in December 2026. It still needs the Centre's clearance, so for now we plan buses or company transport with you.",
        category: "operations",
      },
      wagesFaq("these areas are in Zone 3.", false),
      TEAM_FAQ,
      RELIEVER_FAQ,
    ],
    trades: [
      WAREHOUSE("Warehouses on NH 48"),
      { trade: "Mechanical and automobile engineering", roles: "Production helpers and material handlers", work: "Feed and clear the line, and move parts between machines, stores and inspection." },
      { trade: "Electrical engineering", roles: "Packers and quality check assistants", work: "Pack, label and count finished goods, and set rejects aside." },
      HOUSEKEEPING,
    ],
    checked: "2026-12-21",
    sources: [SRC.investRuralAreas, SRC.dobbaspet, SRC.nelamangala, SRC.tumakuruMetro, SRC.kaWages],
  },
  {
    cluster: "bengaluru",
    estate: "devanahalli-doddaballapur",
    name: "Devanahalli and Doddaballapur",
    placeId: "devanahalli-doddaballapur",
    // "<area> industrial area": Devanahalli ~1,900 a month, Doddaballapur ~1,000; their jobs searches ~1,200 (KP, 21 Dec 2026).
    metaTitle: "Labour Contractor in Devanahalli and Doddaballapur",
    description:
      "Labour supplier for the aerospace park by Bangalore airport and Doddaballapur's industrial and apparel parks: supervised factory, loading and cleaning staff.",
    heading: "Labour contractor in Devanahalli and Doddaballapur industrial areas.",
    lede: "Supervised manpower for the KIADB parks around Kempegowda airport and Doddaballapur's apparel and engineering units.",
    paragraph:
      "North of the city, Devanahalli's parks surround Kempegowda International Airport: aerospace and defence, hardware, and a general industrial area. Doddaballapur, to the west, is older, with apparel, food processing and small engineering units.",
    facts: [
      { label: "Devanahalli", value: "KIADB Aerospace Park, about 1,000 acres, by the airport" },
      { label: "Doddaballapur", value: "KIADB industrial area and Apparel Park, about 40 km out" },
      { label: "Metro", value: "Not yet: Hebbal to the airport is due in 2027" },
    ],
    wageZones: { state: "karnataka", zones: ["zone-3"] },
    faqs: [
      {
        question: "Do you supply contract labour in Devanahalli and Doddaballapur?",
        answer: "Yes. Supervised factory, loading and unloading, and housekeeping workers, working under your site's induction, safety and hygiene rules.",
        category: "commercial",
      },
      {
        question: "How do workers reach the parks by the airport?",
        answer: "The airport metro line isn't open: Hebbal to the airport is targeted for September 2027. Until then, buses on Ballari Road (NH 44) or company transport; Doddaballapur has its own railway station.",
        category: "operations",
      },
      wagesFaq("these areas are in Zone 3, and we confirm your address before pricing.", false),
      TEAM_FAQ,
      RELIEVER_FAQ,
    ],
    trades: [
      { trade: "Aerospace and hardware parks", roles: "Material handlers and housekeeping staff", work: "Stores and material movement, and clean shop floors, under your site's safety rules." },
      { trade: "Apparel units", roles: "Packers and quality check assistants", work: "Fold, tag, count and pack for despatch, and set rejects aside." },
      FOOD,
      DESPATCH,
    ],
    checked: "2026-12-21",
    sources: [SRC.investRuralAreas, SRC.aerospacePark, SRC.blueLine, SRC.doddaballapur, SRC.kaWages],
  },
];
