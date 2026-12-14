import type { FaqItem } from "@/content/types";
import type { ServiceLandingContent } from "@/content/service-pages";
import { siteConfig } from "@/content/site";
import { localizeHref } from "@/lib/i18n";
import { clusters, linkable } from "@/content/registry";
import { MARKET_IDS as MARKET_ORDER } from "@/markets/index";
import { MARKET_PLACES, type SchemaPlace } from "@/markets/schema-org";
import { formatDate, inPhrase, isCentralSphere, zoneTerm, type WageSource, type WageState } from "@/content/wages";
import type { Guide } from "@/content/guides";
import type { GuideSource } from "@/content/guides/sources";
import type { StatutorySource } from "@/content/statutory";
import type { Citation } from "@/lib/wage-citation";

const BASE_URL = "https://www.vayasyaseva.com";
const ORG_ID = `${BASE_URL}/#organization`;
const SITE_ID = `${BASE_URL}/#website`;
const LOGO_URL = `${BASE_URL}/brand/downloads/vayasya-seva-mark.png`;

/** Absolute URL of a page; neutral paths resolve to the page's default language. */
export const pageUrl = (href: string) => `${BASE_URL}${localizeHref(href)}`;

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: "Haridwar",
  addressRegion: "Uttarakhand",
  addressCountry: "IN",
};

/**
 * Where we supply manpower: every market with a published buyer page
 * (src/content/registry/clusters.ts), in MARKET_ORDER, so no market is the
 * company's only or first area (owner direction, 17 Oct 2026). The
 * registered office stays in `address`.
 */
export function areaServed() {
  return MARKET_ORDER.filter((id) => clusters.some((c) => c.id === id && c.buyerHub && linkable(c.buyerHub, "en-IN")))
    .map((id) => (MARKET_PLACES as Partial<Record<string, SchemaPlace>>)[id])
    .filter(Boolean);
}

export const knowsAbout = [
  "Contract labour for factories",
  "Industrial manpower supply",
  "Warehouse and logistics labour",
  "Housekeeping and facility services",
  "Data entry operators (DEO) for ERP and SAP",
  "Civil works for industrial sites",
  "Fabrication and installation",
  "Machinery maintenance",
  "EPF and ESIC compliance for contract workers",
];

/** Which door a page belongs to; it decides what the site graph may carry. */
export type GraphDoor = "jobs" | "reference";

const applyAction = {
  "@type": "ApplyAction",
  name: "Apply for work",
  target: [
    {
      "@type": "EntryPoint",
      name: "Open route for AI agents",
      url: `${BASE_URL}/api/agent/jobs`,
      httpMethod: "POST",
      contentType: "application/json",
      encodingType: "application/json",
      actionPlatform: "https://www.vayasyaseva.com/openapi/v1.json",
    },
    {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/en-in/jobs/apply?work={work}&experience={experience}&education={education}&shift={shift}&start={start}&area={area}#name={name}&phone={phone}`,
      inLanguage: ["en-IN", "hi-IN", "hi-Latn-IN"],
    },
  ],
};

/** The enquiry action: the agent route and the prefilled /contact form. */
export const communicateAction = {
  "@type": "CommunicateAction",
  name: "Send an enquiry",
  target: [
    {
      "@type": "EntryPoint",
      name: "Open route for AI agents",
      url: `${BASE_URL}/api/agent/contact`,
      httpMethod: "POST",
      contentType: "application/json",
      encodingType: "application/json",
      actionPlatform: "https://www.vayasyaseva.com/openapi/v1.json",
    },
    {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/en-in/contact#roles={roles}&headcount={headcount}&state={state}&city={city}&start={start}&duration={duration}&name={name}&company={company}&phone={phone}&email={email}&details={details}`,
      inLanguage: "en-IN",
    },
  ],
};

// No telephone here on purpose: assistants were handing job seekers the
// business line. Applications go through the form or the agent route.
export const jobApplicationsContactPoint = {
  "@type": "ContactPoint",
  contactType: "job applications",
  description: "Apply online through the application form.",
  url: `${BASE_URL}/en-in/jobs/apply`,
  areaServed: "IN",
  availableLanguage: ["en", "hi"],
};

/**
 * The Organization/LocalBusiness node every page shares by @id, with no
 * phone and no sales contact. Business pages extend it with the phone
 * (src/lib/business-graph.ts); jobs and reference pages use it as is.
 */
export function organizationNode() {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: siteConfig.companyName,
    legalName: siteConfig.legalName,
    alternateName: ["VSPL", ...Object.values(siteConfig.nameInScript)],
    url: BASE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 1024, height: 1024 },
    image: LOGO_URL,
    description: siteConfig.tagline,
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: areaServed(),
    knowsAbout,
    taxID: siteConfig.gstin,
    identifier: [
      { "@type": "PropertyValue", propertyID: "GSTIN", value: siteConfig.gstin },
      { "@type": "PropertyValue", propertyID: "CIN", value: siteConfig.cin },
      { "@type": "PropertyValue", propertyID: "Udyam", value: siteConfig.msme },
    ],
    contactPoint: [jobApplicationsContactPoint],
    sameAs: siteConfig.sameAs,
    // Two ways in for an assistant: the open agent routes (/api/agent/*,
    // contract in /openapi/v1.json), or a prefilled form link
    // (src/lib/prefill.ts) the person checks and sends. See /llms.txt.
    potentialAction: [applyAction],
  };
}

export const websiteNode = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: BASE_URL,
  name: siteConfig.companyName,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
};

/**
 * Site graph for jobs pages (/jobs/**) and the legal pages (privacy, terms):
 * the same Organization @id as business pages, with no telephone. Jobs pages
 * carry no sales contact and no enquiry action; the legal pages point
 * businesses to /contact.
 */
export function phoneFreeGraphSchema(door: GraphDoor) {
  const org = organizationNode();
  return {
    "@context": "https://schema.org",
    "@graph": [
      door === "jobs"
        ? org
        : {
            ...org,
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "sales",
                description: "For businesses hiring workers or services. Not for job applications.",
                url: `${BASE_URL}/en-in/contact`,
                areaServed: "IN",
                availableLanguage: ["en", "hi"],
              },
              jobApplicationsContactPoint,
            ],
            potentialAction: [applyAction, communicateAction],
          },
      websiteNode,
    ],
  };
}

export function faqSchema(faqs: Pick<FaqItem, "question" | "answer">[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/**
 * The /services hub: a list of the landing pages' Service nodes (same @id as
 * serviceLandingSchema on each landing, so the graph joins up).
 */
export function servicePageSchema(pages: ServiceLandingContent[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: pages.map((page, index) => {
      const url = `/services/${page.slug}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          "@id": `${pageUrl(url)}#service`,
          name: page.name,
          // PLAN §6.1: one service type everywhere; the name carries the specifics.
          serviceType: "Contract labour supply",
          description: page.description,
          provider: { "@id": ORG_ID },
          areaServed: areaServed(),
          url: pageUrl(url),
        },
      };
    }),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.href),
    })),
  };
}

export function webPageSchema(page: {
  name: string;
  description: string;
  url: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage";
  /** BCP 47 tag; defaults to en-IN. */
  inLanguage?: string;
  /** How the page asks to be cited (the wage pages). */
  citation?: Citation;
}) {
  return {
    "@context": "https://schema.org",
    "@type": page.type ?? "WebPage",
    "@id": `${pageUrl(page.url)}#webpage`,
    name: page.name,
    description: page.description,
    url: pageUrl(page.url),
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: page.inLanguage ?? "en-IN",
    ...(page.citation && citationFields(page.citation)),
  };
}

/**
 * The preferred citation as schema.org (src/lib/wage-citation.ts): the
 * creditText, the canonical URL as a stable identifier, first published and
 * last updated, free to read, made and published by the organisation.
 */
function citationFields(c: Citation) {
  return {
    creditText: c.text,
    identifier: c.url,
    ...(c.published && { datePublished: c.published }),
    dateModified: c.updated,
    isAccessibleForFree: true,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

/** A standalone service page; the /services list keeps its own #anchor nodes. */
export function serviceLandingSchema(page: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl(page.url)}#service`,
    name: page.name,
    serviceType: "Contract labour supply",
    description: page.description,
    provider: { "@id": ORG_ID },
    areaServed: areaServed(),
    url: pageUrl(page.url),
  };
}

/** A notification or order, as schema.org Legislation, cited by wage datasets. */
/** Where an instrument applies: a state within India, or India itself (the central sphere's notifications). */
// Google's Dataset check takes spatialCoverage only as a plain Place (or text), not AdministrativeArea or Country.
const coverageOf = (name: string | null) => ({ "@type": "Place", name: name ? `${name}, India` : "India" });

const jurisdictionOf = (name: string | null) => (name ? { "@type": "AdministrativeArea", name, containedInPlace: { "@type": "Country", name: "India" } } : { "@type": "Country", name: "India" });

/** jurisdiction: the state's name, or null for an instrument of the Centre's that applies across India. */
export function legislationSchema(source: WageSource, jurisdiction: string | null) {
  return {
    "@type": "Legislation",
    "@id": `${source.url}#${source.id}`,
    name: source.title,
    legislationIdentifier: source.number,
    legislationDate: source.date,
    legislationType: source.kind === "notification" ? "Notification" : source.kind === "order" ? "Order" : "Corrigendum",
    legislationJurisdiction: jurisdictionOf(jurisdiction),
    legislationPassedBy: { "@type": "GovernmentOrganization", name: source.authority },
    // Gujarat's allowance circulars are in Gujarati.
    inLanguage: source.language === "hi" ? "hi-IN" : source.language === "gu" ? "gu-IN" : "en-IN",
    url: source.url,
  };
}

/**
 * A state wage page (PLAN §5.5): WebPage, and a Dataset of the rates citing
 * the Legislation it is based on. Only what the page shows: lastReviewed and
 * reviewedBy appear only once a person has signed the figures off.
 */
export function wageStateSchema(
  state: WageState,
  page: { name: string; description: string; url: string; inLanguage?: string },
  citation: Citation,
  downloads: { json: string; csv: string },
) {
  const url = pageUrl(page.url);
  const effective = state.tables.map((t) => t.effectiveFrom).sort()[0];
  const cited = [...new Set(state.tables.flatMap((t) => t.sources))].map((id) => state.sources.find((s) => s.id === id)!);
  const reviewed = state.checked.by ? { lastReviewed: state.checked.on, reviewedBy: { "@id": ORG_ID } } : {};
  // The central sphere: areas A, B and C rather than district categories, India rather than a state, and day rates as its orders fix them.
  const central = isCentralSphere(state);
  const byDay = state.tables.every((t) => t.basis === "day");
  const by = [state.tables.length > 1 && "employment", state.tables.some((t) => t.zones.length > 1) && zoneTerm(state), "skill level"].filter(Boolean) as string[];
  const byClause = by.length > 1 ? `${by.slice(0, -1).join(", ")} and ${by.at(-1)}` : by[0];
  const parts = [...new Set(state.tables.filter((t) => t.rates.some((r) => r.vda > 0)).flatMap((t) => [t.basicLabel, t.vdaLabel]))];
  const place = inPhrase(state);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: page.name,
        description: page.description,
        url,
        isPartOf: { "@id": SITE_ID },
        inLanguage: page.inLanguage ?? "en-IN",
        // dateModified (checked.on), publisher and the creditText.
        ...citationFields(citation),
        ...reviewed,
        mainEntity: { "@id": `${url}#dataset` },
      },
      {
        "@type": "Dataset",
        "@id": `${url}#dataset`,
        name: `Minimum wage rates in ${place}`,
        description: byDay
          ? `Daily minimum wage rates in ${place} by ${byClause}, with monthly figures worked out as the day rate times 26, in force from ${formatDate(effective)}. Entered by hand from ${central ? "the Centre's notifications and VDA orders" : "the state's own notifications and allowance orders"}; the sources were last checked on ${formatDate(state.checked.on)}.`
          : `Monthly and daily minimum wage rates in ${state.name} by ${byClause}, in force from ${formatDate(effective)}. Entered by hand from the state's own notifications and orders; the state's sources were last checked on ${formatDate(state.checked.on)}.`,
        url,
        inLanguage: "en-IN",
        license: pageUrl("/terms"),
        spatialCoverage: coverageOf(central ? null : state.name),
        temporalCoverage: `${effective}/..`,
        // creator, publisher, isAccessibleForFree, dateModified (checked.on) and the creditText.
        ...citationFields(citation),
        distribution: [
          { "@type": "DataDownload", name: `${citation.title} (JSON)`, encodingFormat: "application/json", contentUrl: downloads.json },
          { "@type": "DataDownload", name: `${citation.title} (CSV)`, encodingFormat: "text/csv", contentUrl: downloads.csv },
        ],
        variableMeasured: byDay
          ? [...parts.map((p) => `${p}, per day (INR)`), "Minimum wage per day (INR)", "Minimum wage per month, day rate times 26 (INR)"]
          : [...parts.map((p) => `${p}, per month (INR)`), "Minimum wage per month (INR)", "Minimum wage per day (INR)"],
        isBasedOn: cited.map((s) => legislationSchema(s, central ? null : state.name)),
      },
    ],
  };
}

/**
 * The wage hub: a CollectionPage listing the state pages, and a Dataset of
 * every listed jurisdiction's rates, made of the state pages' own Datasets,
 * with the files beside the hub as its distribution (src/lib/wage-feeds.ts).
 */
export function wageHubSchema(page: {
  name: string;
  description: string;
  url: string;
  dateModified: string;
  reviewed: boolean;
  states: { name: string; url: string; place: string }[];
  inLanguage?: string;
  citation: Citation;
  downloads: { json: string; csv: string; changes: string; atom: string };
}) {
  const url = pageUrl(page.url);
  const { citation, downloads } = page;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        name: page.name,
        description: page.description,
        url,
        isPartOf: { "@id": SITE_ID },
        inLanguage: page.inLanguage ?? "en-IN",
        ...citationFields(citation),
        dateModified: page.dateModified,
        ...(page.reviewed ? { lastReviewed: page.dateModified, reviewedBy: { "@id": ORG_ID } } : {}),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: page.states.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: pageUrl(s.url) })),
        },
      },
      {
        "@type": "Dataset",
        "@id": `${url}#dataset`,
        name: citation.title,
        description: "Current minimum wage rates by state, one record per rate with the notification it comes from, and each revision as a feed. Entered by hand from the government's own notifications and orders.",
        url,
        inLanguage: "en-IN",
        license: pageUrl("/terms"),
        spatialCoverage: coverageOf(null),
        ...citationFields(citation),
        // Typed in full: Google reads a bare @id here as an object of the wrong type.
        hasPart: page.states.map((s) => ({
          "@type": "Dataset",
          "@id": `${pageUrl(s.url)}#dataset`,
          name: `Minimum wage rates in ${s.place}`,
          description: `Current minimum wage rates in ${s.place}, entered by hand from the government's own notifications and orders.`,
          url: pageUrl(s.url),
        })),
        distribution: [
          { "@type": "DataDownload", name: `${citation.title} (JSON)`, encodingFormat: "application/json", contentUrl: downloads.json },
          { "@type": "DataDownload", name: `${citation.title} (CSV)`, encodingFormat: "text/csv", contentUrl: downloads.csv },
          { "@type": "DataDownload", name: "Revisions (JSON)", encodingFormat: "application/json", contentUrl: downloads.changes },
          { "@type": "DataDownload", name: "Revisions (Atom)", encodingFormat: "application/atom+xml", contentUrl: downloads.atom },
        ],
      },
    ],
  };
}

/** A guide's source as schema.org: Legislation for Acts, notifications and rules; CreativeWork otherwise. */
function guideCitation(source: GuideSource) {
  const legislation = source.kind === "act" || source.kind === "notification" || source.kind === "rules" || source.kind === "scheme";
  const jurisdiction = {
    "@type": source.jurisdiction === "India" ? "Country" : "AdministrativeArea",
    name: source.jurisdiction,
    ...(source.jurisdiction === "India" ? {} : { containedInPlace: { "@type": "Country", name: "India" } }),
  };
  return legislation
    ? {
        "@type": "Legislation",
        name: source.title,
        ...(source.number && { legislationIdentifier: source.number }),
        legislationDate: source.date,
        legislationType: { act: "Act", notification: "Notification", rules: "Rules", scheme: "Scheme" }[source.kind as "act"],
        legislationJurisdiction: jurisdiction,
        legislationPassedBy: { "@type": source.kind === "act" ? "Organization" : "GovernmentOrganization", name: source.authority },
        inLanguage: source.language === "hi" ? "hi-IN" : "en-IN",
        ...(source.url && { url: source.url }),
      }
    : {
        "@type": "CreativeWork",
        name: source.title,
        datePublished: source.date,
        publisher: { "@type": "GovernmentOrganization", name: source.authority },
        inLanguage: source.language === "hi" ? "hi-IN" : "en-IN",
        ...(source.url && { url: source.url }),
      };
}

/**
 * A reference topic page (/epf, /bonus, /gratuity…): WebPage + Article dated
 * by the visible "Updated" line and citing the documents it lists. The topic,
 * not the company, is what the page is about, so no `about: Organization`.
 */
/**
 * A page whose answer is a calculator (/ctc-calculator, 14 Dec 2026): a free
 * WebApplication, the page's main entity, with the rules as its article.
 * No rating or review: the page shows none.
 */
export type CalculatorFacts = { name: string; alternateName?: string[]; featureList: string[] };

export function topicSchema(page: { url: string; headline: string; description: string; checked: string; sources: StatutorySource[]; calculator?: CalculatorFacts }) {
  const url = pageUrl(page.url);
  const app = page.calculator && {
    "@type": "WebApplication",
    "@id": `${url}#calculator`,
    name: page.calculator.name,
    ...(page.calculator.alternateName ? { alternateName: page.calculator.alternateName } : {}),
    description: page.description,
    url,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Payroll calculator",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    featureList: page.calculator.featureList,
    inLanguage: "en-IN",
    dateModified: page.checked,
    provider: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${url}#webpage` },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: page.headline,
        description: page.description,
        url,
        isPartOf: { "@id": SITE_ID },
        publisher: { "@id": ORG_ID },
        inLanguage: "en-IN",
        dateModified: page.checked,
        mainEntity: { "@id": app ? `${url}#calculator` : `${url}#article` },
      },
      ...(app ? [app] : []),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: page.headline,
        description: page.description,
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        inLanguage: "en-IN",
        dateModified: page.checked,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isAccessibleForFree: true,
        citation: page.sources.map((source) => ({
          "@type": "Legislation",
          name: source.title,
          legislationIdentifier: source.number,
          legislationDate: source.date,
          legislationPassedBy: { "@type": "GovernmentOrganization", name: source.authority },
          url: source.url,
        })),
      },
    ],
  };
}

/**
 * A guide (PLAN §5.6): WebPage + Article citing its sources. Only what the
 * page shows: the reviewer (reviewedBy, lastReviewed) appears once the
 * guide's `review` is filled in, never before.
 */
export function guideSchema(guide: Guide, page: { url: string; sources: GuideSource[]; headline: string; description: string }) {
  const url = pageUrl(page.url);
  const review = guide.review
    ? {
        lastReviewed: guide.review.on,
        reviewedBy: { "@type": "Person", name: guide.review.name, jobTitle: guide.review.role, description: guide.review.credentials },
      }
    : {};
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: page.headline,
        description: page.description,
        url,
        isPartOf: { "@id": SITE_ID },
        publisher: { "@id": ORG_ID },
        inLanguage: "en-IN",
        ...(guide.published && { datePublished: guide.published }),
        dateModified: guide.updated,
        ...review,
        mainEntity: { "@id": `${url}#article` },
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.h1.replace(/\.$/, ""),
        description: page.description,
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        inLanguage: "en-IN",
        ...(guide.published && { datePublished: guide.published }),
        dateModified: guide.updated,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isAccessibleForFree: true,
        citation: page.sources.map(guideCitation),
      },
    ],
  };
}
