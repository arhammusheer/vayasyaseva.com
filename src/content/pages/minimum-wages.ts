/**
 * Copy for the English minimum wage pages (PLAN §5.5): lean answer pages.
 * The worker-first Hindi hub is in ./minimum-wages.hi.ts. Wage rates are not
 * typed here: they come from the dataset (src/content/wages), so the copy
 * and the tables cannot drift. The method (÷ 26, VDA, Delhi's base + DA)
 * lives once, on /minimum-wages/how-we-check (src/content/editorial.ts).
 *
 * Reference pages are read by buyers and workers alike: short sentences,
 * contractor vocabulary and no agency words; the layout's header carries
 * the business phone. A state page names
 * only the markets whose pages are live in that state (src/markets), so it
 * never implies we supply crews anywhere else.
 */
import { jobMarkets, marketSurfaces } from "@/context/surfaces";
import { WAGE_STATE_REGIONS, WAGE_STATE_SLUGS, type WageStateSlug } from "@/content/registry/identifiers";
import { isStateWide, marketForRegion, marketsForState, standInFor } from "@/markets/index";
import { businessLabel, jobsLinkLabel, marketName } from "@/markets/labels";
import { employmentFigure, formatDate, formatMonth, formatRupees, formatShortDate, formatShortMonth, getWageState, isCentralSphere, type Skill, type WageState } from "@/content/wages";

/** A rate from the dataset, by table, zone and skill. Throws if it is missing, so a typo fails the build. */
export function rate(state: WageState, table: string, zone: string, skill: Skill) {
  const found = state.tables.find((t) => t.id === table)?.rates.find((r) => r.zone === zone && r.skill === skill);
  if (!found) throw new Error(`${state.state}: no ${table}/${zone}/${skill} rate`);
  return found;
}
const rs = (state: WageState, table: string, zone: string, skill: Skill) => formatRupees(rate(state, table, zone, skill).monthly);

/** A figure from the "Every scheduled employment" list, as the page shows it, by group and row label. Throws if it is missing. */
function listed(state: WageState, group: string, label: string, column = 0) {
  const schedule = state.employments;
  const g = schedule?.groups.find((x) => x.id === group);
  const row = g?.rows?.find((r) => r.label === label || r.label.startsWith(`${label}:`));
  if (!schedule || !g || !row) throw new Error(`${state.state}: no "${label}" in employments ${group}`);
  if (g.quashed) throw new Error(`${state.state}: employments ${group} rests on a quashed notification; do not quote its figures as the rate`);
  return formatRupees(employmentFigure(schedule, g, row, column));
}

/**
 * The freshness stamp in the meta descriptions: "Checked Oct 2026" once a
 * named person signs the figures off, "Updated Oct 2026" until then (the
 * same wording as the line under each H1).
 */
export const stamp = (states: readonly WageState[]) =>
  `${states.every((s) => s.checked.by) ? "Checked" : "Updated"} ${formatShortMonth(states.map((s) => s.checked.on).sort()[0])}`;

/** " November 2026" in a title while the last check is this month, else " 2026" (titleDate). */
const dated = (year: string | null, month: string | null) => (month ? ` ${month}` : year ? ` ${year}` : "");

type FaqItem = { question: string; answer: string };
type LinkItem = { href: string; label: string };

export type WageStateCopy = {
  /**
   * Page title before " | Vayasya Seva", without the date: the year, or the
   * month of the last check ("October 2026"), added while the page is
   * current. Searchers type the month ("haryana minimum wages october 2026").
   */
  title: (year: string | null, month: string | null) => string;
  description: string;
  /** One sentence under the H1: the rate and when it took effect. */
  answer: string;
  /** Uttarakhand: which of its two tables applies, as a switch above them. legend: the question, where "Where do you work?" does not fit (the central sphere's tables are by work). */
  whichTable?: { rule: string; labels: Record<string, string>; legend?: string };
  /** A line under a table's heading, by table id: who it is for, where a reader could take the wrong one (22 Dec 2026). */
  tableNotes?: Record<string, string>;
  /** One line under the tables. */
  note?: { text: string; link: LinkItem };
  /** A second line under the tables, pointing to another page (Delhi: the central sphere's rates). */
  also?: { text: string; link: LinkItem };
  /**
   * Sections of prose between the rates and the employer dues (the central
   * sphere: who it covers, what the Code on Wages changed, paying wages).
   * links: pages the section points to, shown once they are published.
   */
  sections?: { id: string; heading: string; paragraphs: string[]; links?: LinkItem[] }[];
  /** Two questions, for the page and its FAQPage schema. */
  faqs: [FaqItem, FaqItem];
  /**
   * The state Labour Department's site, shown as the official source where
   * the state has no jobs hub (the doors come from src/markets: stateDoors
   * below). heading: the door's heading where "<name> Labour Department."
   * would be wrong (the central sphere's is the Chief Labour Commissioner).
   */
  labourDepartment: LinkItem & { heading?: string };
  /** The H1's place name where the state's name alone is ambiguous (Punjab is also a province of Pakistan). */
  headingPlace?: string;
  /** The opening line of "Every scheduled employment", where the generic one would be untrue (Karnataka: two kinds of VDA). */
  scheduleIntro?: string;
  /**
   * Karnataka: the notification's standing in court, as found on a date,
   * and the label for the rates it replaced (the headline table's history,
   * shown closed under the prose).
   */
  standing?: { heading: string; paragraphs: string[]; earlier: string };
};

const copy: Record<WageStateSlug, ((s: WageState) => WageStateCopy) | undefined> = {
  uttarakhand: (s) => {
    const factory = rs(s, "factories-and-industries", "uttarakhand", "unskilled");
    const engineering = rs(s, "engineering-50-plus", "uttarakhand", "unskilled");
    const unskilled = rate(s, "factories-and-industries", "uttarakhand", "unskilled");
    const from = s.tables.find((t) => t.id === "factories-and-industries")!.effectiveFrom;
    return {
      title: (year) => `Uttarakhand Minimum Wages${year ? ` ${year}` : ""}: Rates by Skill`,
      description: `Uttarakhand minimum wage from ${formatShortDate(from)}: ${factory} a month unskilled (notification 289), ${engineering} in engineering units with 50+ workers. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, an unskilled worker in most Uttarakhand factories must get at least ${factory} a month, or ${formatRupees(unskilled.daily ?? 0)} a day.`,
      whichTable: {
        rule: "Pharma, food and packaging units use Most factories, whatever their size.",
        labels: { "factories-and-industries": "Most factories", "engineering-50-plus": "Engineering unit, 50+ workers" },
      },
      faqs: [
        {
          question: `Does the ${engineering} rate apply to my pharma or food factory?`,
          answer: "No. The April 2026 order covers engineering units with 50 or more workers only. A pharma, food or packaging factory follows notification 289, or its own employment's notification, whatever its size.",
        },
        {
          question: "Is the rate different in Haridwar and Dehradun?",
          answer: "No. Uttarakhand has one rate for the whole state, so the same figures apply in SIDCUL Haridwar, Roorkee and Dehradun. The kind of work and the skill level decide the rate, not the city.",
        },
      ],
      labourDepartment: { href: "https://labour.uk.gov.in/", label: "Labour Department, Uttarakhand" },
    };
  },
  "uttar-pradesh": (s) => {
    const t = "scheduled-employments";
    const [c1, c2, c3] = ["category-1", "category-2", "category-3"].map((z) => rs(s, t, z, "unskilled"));
    const from = s.tables.find((table) => table.id === t)!.effectiveFrom;
    return {
      title: (year, month) => `Uttar Pradesh Minimum Wage${dated(year, month)}: UP Rates`,
      description: `UP minimum wage from ${formatShortDate(from)}, unskilled: ${c1} Noida/Ghaziabad, ${c2} Nagar Nigam districts, ${c3} elsewhere. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, unskilled work in Uttar Pradesh pays at least ${c1} a month in Gautam Buddha Nagar (Noida) and Ghaziabad, ${c2} in other Nagar Nigam districts and ${c3} everywhere else.`,
      faqs: [
        {
          question: "Why is the rate higher in Noida?",
          answer: "The April 2026 order put Gautam Buddha Nagar and Ghaziabad in Category I, the highest. Its preamble says the state weighed industry, city infrastructure and the cost of living, and that employers and workers agreed to the three categories.",
        },
        {
          question: "Which rate applies in Lucknow, Kanpur or Saharanpur?",
          answer: `Category II, ${c2} a month for unskilled work. Each of these districts has a Nagar Nigam.`,
        },
      ],
      labourDepartment: { href: "https://uplabour.gov.in/", label: "Labour Department, Uttar Pradesh" },
    };
  },
  delhi: (s) => {
    const t = "all-scheduled-employments";
    const unskilled = rate(s, t, "delhi", "unskilled");
    const from = s.tables[0].effectiveFrom;
    const latest = s.sources.find((x) => x.id === "dl-2025-04")!;
    return {
      title: (year, month) => `Delhi Minimum Wage${dated(year, month)}: ${formatRupees(unskilled.monthly)}/month`,
      description: `Delhi minimum wage from ${formatShortDate(from)}: ${rs(s, t, "delhi", "unskilled")} a month (${formatRupees(unskilled.daily ?? 0)} a day) unskilled, ${rs(s, t, "delhi", "semi-skilled")} semi-skilled, ${rs(s, t, "delhi", "skilled")} skilled. Latest order. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, Delhi's minimum wage is ${formatRupees(unskilled.monthly)} a month for unskilled work, ${rs(s, t, "delhi", "semi-skilled")} semi-skilled and ${rs(s, t, "delhi", "skilled")} skilled.`,
      note: {
        text: "One rate covers all of Delhi. Gurugram and Faridabad are in Haryana, and Noida and Ghaziabad are in Uttar Pradesh.",
        link: { href: "/minimum-wages/uttar-pradesh", label: "UP rates" },
      },
      also: {
        text: "Work for a central government establishment, a railway, a bank or a central public sector company follows the Centre's rates.",
        link: { href: "/minimum-wages/central", label: "Central rates" },
      },
      faqs: [
        {
          question: "Why do some websites show a higher Delhi rate?",
          answer: `Check whether the Labour Department lists the order they quote. When we checked on ${formatDate(s.checked.on)}, its newest order was the one dated ${formatDate(latest.date)}. The rates on this page come from that order.`,
        },
        {
          question: `Why hasn't Delhi's rate changed since ${formatMonth(from)}?`,
          answer: `Delhi's notification sets DA revisions every April and October, but the Labour Department's list shows no order after ${formatMonth(from)}. When one appears, we update this page.`,
        },
      ],
      labourDepartment: { href: "https://labour.delhi.gov.in/labour/current-minimum-wage-rate", label: "Labour Department, Delhi" },
    };
  },
  haryana: (s) => {
    const t = "all-employments";
    const u = rate(s, t, "haryana", "unskilled");
    const from = s.tables[0].effectiveFrom;
    return {
      title: (year, month) => `Haryana Minimum Wage${dated(year, month)}: ${formatRupees(u.monthly)}/month`,
      description: `Haryana minimum wage from ${formatShortDate(from)}: ${rs(s, t, "haryana", "unskilled")} a month (${formatRupees(u.daily ?? 0)} a day) unskilled, ${rs(s, t, "haryana", "semi-skilled")} semi-skilled, ${rs(s, t, "haryana", "skilled")} skilled. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, unskilled work anywhere in Haryana pays at least ${formatRupees(u.monthly)} a month, or ${formatRupees(u.daily ?? 0)} a day. One rate covers the whole state.`,
      note: {
        text: "One rate covers all of Haryana, including Gurugram, Manesar, Faridabad and Kundli. Delhi, Noida and Ghaziabad pay their own state's rates.",
        link: { href: "/minimum-wages/delhi", label: "Delhi rates" },
      },
      faqs: [
        {
          question: "Which level is a clerk, a driver or a peon?",
          answer: "The notification lists no jobs. The draft Haryana wage rules of May 2026 place clerks, typists, data entry operators, storekeepers and drivers under Skilled, accountants under Highly skilled, and peons, helpers and loaders under Unskilled. They apply once the rules are final.",
        },
        {
          question: "When does Haryana's rate change next?",
          answer: `Before 2026 Haryana revised its rates every January and July. The draft Code on Wages (Haryana) Rules, 2026 move the dearness allowance to 1 April and 1 October, but no revision had been published when we checked on ${formatDate(s.checked.on)}. When one is, we update this page.`,
        },
      ],
      labourDepartment: { href: "https://hrylabour.gov.in/", label: "Labour Department, Haryana" },
    };
  },
  punjab: (s) => {
    const t = "all-employments";
    const u = rate(s, t, "punjab", "unskilled");
    const from = s.tables[0].effectiveFrom;
    return {
      // No "/month": with "(India)" and "September 2026" it would run past 55 characters.
      title: (year, month) => `Punjab (India) Minimum Wage${dated(year, month)}: ${formatRupees(u.monthly)}`,
      description: `Punjab minimum wage from ${formatShortDate(from)}: ${rs(s, t, "punjab", "unskilled")} a month (${formatRupees(u.daily ?? 0)} a day) unskilled, ${rs(s, t, "punjab", "semi-skilled")} semi-skilled, ${rs(s, t, "punjab", "skilled")} skilled, plus staff rates. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, unskilled work anywhere in Punjab pays at least ${formatRupees(u.monthly)} a month, or ${formatRupees(u.daily ?? 0)} a day. One rate covers the whole state.`,
      faqs: [
        {
          question: "Is there a separate rate for office staff?",
          answer: `Yes. Alongside the four skill levels, the notification sets four staff categories, from ${formatRupees(rate(s, "office-staff", "punjab", "staff-d").monthly)} a month for Class IV staff such as peons and attendants, including those supplied through a contractor, to ${formatRupees(rate(s, "office-staff", "punjab", "staff-a").monthly)} for postgraduates and professionals.`,
        },
        {
          question: "Can the rate be split into allowances?",
          answer: "No. The notification fixes these as basic rates and does not allow them to be split into allowances.",
        },
      ],
      labourDepartment: { href: "https://pblabour.gov.in/", label: "Labour Department, Punjab" },
      headingPlace: "Punjab, India",
    };
  },
  karnataka: (s) => {
    const t = "single-notification";
    const u1 = rate(s, t, "zone-1", "unskilled");
    const u3 = rate(s, t, "zone-3", "unskilled");
    const semi1 = rate(s, t, "zone-1", "semi-skilled");
    // The notification prints a day rate beside each month: the basic / 26.
    const basicDay = (r: { basic: number }) => formatRupees(Math.round((r.basic / 26) * 100) / 100);
    // The Labour Commissioner's 2026-27 rate sheets: one per committee employment it lists rates for.
    const own = s.sources.filter((x) => x.id.startsWith("ka-2627-")).length;
    return {
      title: (year, month) => `Karnataka Minimum Wages${dated(year, month)}: All Employments`,
      description: `Karnataka minimum wage, 22 May 2026, unskilled: ${formatRupees(u1.monthly)} a month in Bengaluru, ${formatRupees(u3.monthly)} in Zone 3, plus garment, farm, plantation rates. ${stamp([s])}.`,
      answer: `From 22 May 2026, unskilled work in 79 employments, including engineering, construction, shops, hotels and security, pays at least ${formatRupees(u1.monthly)} a month in Bengaluru city (Zone 1), basic plus VDA. Foundries, power plants and cleaning work pay more, and 19 piece-rated employments, including garments, agriculture and plantations, keep rates of their own.`,
      note: {
        text: "Zone 1 is the Greater Bengaluru Authority area. Industrial areas outside it, such as Bommasandra, Jigani and Attibele, are Zone 3 unless they fall in a city corporation or district headquarters.",
        link: { href: "/jobs/bengaluru", label: "Jobs in Bengaluru" },
      },
      scheduleIntro: `Karnataka sets minimum wages for 102 kinds of work. The 22 May 2026 notification covers 83 of them, in the table above or at a higher rate of their own; those figures are its basic rate plus the VDA of ${formatRupees(u1.vda)} a month. It leaves 19 piece-rated employments to a committee, and until the committee reports, their earlier notifications apply: their figures are the Labour Department's rates for 1 April 2026 to 31 March 2027, basic plus that notification's own VDA; piece rates are shown as set, with the VDA added to them in each note. The department lists rates for ${own} of the 19. Four of those rested on January 2023 notifications the High Court has quashed: spinning mills and cloth dyeing show the 30 December 2017 rates that apply again, and silk and garments are marked.`,
      standing: {
        heading: "The court challenge",
        paragraphs: [
          "Employers, among them the Karnataka Employers' Association, have challenged the 22 May 2026 notification in the Karnataka High Court. They argue it was issued under the Minimum Wages Act, 1948 after the Code on Wages, 2019 had repealed that Act on 21 November 2025.",
          "The court has not stayed it. On 21 September 2026 Justice H.T. Narendra Prasad refused the employers interim relief. There is no final ruling yet.",
          "State circulars of 29 July, 10 August and 9 October 2026 put off the new rates for government departments, local bodies and urban development authorities. The High Court stayed the first two on 18 September 2026, on a petition by the AITUC, AICCTU and CITU unions, and the October circular in mid-October 2026.",
          "So the notification is in force, as found on 19 November 2026. An employer still paying the earlier rates risks arrears from 22 May 2026, and a principal employer is liable for wages its contractor does not pay. This page will change if the court rules otherwise.",
          "A separate case concerns four employments the notification leaves to the committee. On 3 June 2026 the High Court quashed the January 2023 notifications for garments, spinning mills, silk textiles and cloth dyeing and printing, because the proposed rates had not been published for objections; a Division Bench upheld the garments part on 1 October 2026. Until the government revises them, workers in spinning, silk and dyeing are entitled to the rates of 30 December 2017, and the government has to revise garment wages afresh. In the list above, spinning mills and cloth dyeing show their 2017 rates with this year's VDA; silk and garments are marked.",
          `Some sites give ${basicDay(semi1)} a day as the Zone 1 unskilled rate. That is the semi-skilled basic; the unskilled basic in Zone 1 is ${basicDay(u1)} a day, before VDA.`,
          "Court reports: LiveLaw, 21 September 2026; Bar & Bench, 19 September 2026. Judgments: WP 18020/2023 and connected petitions, 3 June 2026; WA 1684/2026, 1 October 2026.",
        ],
        earlier: "Rates before 22 May 2026: shops and commercial establishments",
      },
      faqs: [
        {
          question: "Is the new Karnataka minimum wage in force while it is challenged in court?",
          answer: "Yes. Employers have challenged the 22 May 2026 notification in the Karnataka High Court, but it has not been stayed: in September 2026 the court refused employers interim relief and stayed the circulars that had deferred the new rates. This page will change if the court rules otherwise.",
        },
        {
          question: "Does the 22 May 2026 rate apply to garment factories, farms and plantations?",
          answer: `No. The notification leaves 19 piece-rated, labour-intensive employments to a committee, among them garments and tailoring, agriculture, plantations, beedi, cashew, spinning mills, loading and unloading, and micro, small and medium enterprises. Until the committee reports, their earlier notifications apply: farm work, for example, pays ${listed(s, "agriculture", "Category A", 0)} a day, basic plus that notification's VDA. Garments, spinning mills, silk and cloth dyeing are the exception: the High Court quashed their January 2023 notifications in June 2026. Spinning mills and cloth dyeing now show the 30 December 2017 rates that apply again, from ${listed(s, "spinning", "Unskilled", 3)} a month for unskilled work in Zone IV; garments and silk are marked. Every one is in the list above.`,
        },
      ],
      labourDepartment: { href: "https://karmikaspandana.karnataka.gov.in/en", label: "Labour Department, Karnataka" },
    };
  },
  "andhra-pradesh": (s) => {
    const t = "any-manufacturing";
    const u = rate(s, t, "andhra-pradesh", "unskilled");
    const from = s.tables.find((x) => x.id === t)!.effectiveFrom;
    const cl = rate(s, "contract-labour", "andhra-pradesh", "unskilled");
    const cpi = s.employments!.cpi!;
    return {
      title: (year) => `Andhra Pradesh Minimum Wages${year ? ` ${year}` : ""}: All Employments`,
      description: `AP minimum wage from ${formatShortDate(from)}: ${formatRupees(u.monthly)} a month unskilled in factories, basic plus VDA, and every scheduled employment. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, unskilled work in an Andhra Pradesh factory pays at least ${formatRupees(u.monthly)} a month, basic wage plus VDA. Shops, hotels, security, construction and the other scheduled employments each have their own rates, below.`,
      tableNotes: {
        "contract-labour": `A contract worker in a factory, shop or other scheduled employment is also entitled to the minimum wage of that employment. For unskilled factory work that is the higher rate, ${formatRupees(u.monthly)} per month.`,
      },
      note: {
        text: `Each notification's VDA moves with the price index the Commissioner of Labour declares every April and October: ${cpi.industrial.toLocaleString("en-IN")} points for industrial workers from ${formatDate(cpi.effectiveFrom)}.`,
        link: { href: "/minimum-wages/vda", label: "VDA revisions by state" },
      },
      faqs: [
        {
          question: "Why does each kind of work have a different VDA in Andhra Pradesh?",
          answer: `Each notification links its basic wage to a price index base, such as 525 or 847 points, and sets a VDA rate per point. The VDA is the points the index has risen above that base, times the rate. From ${formatDate(cpi.effectiveFrom)} the index for industrial workers is ${cpi.industrial.toLocaleString("en-IN")} points, so a factory notification based at 847 points adds ${(cpi.industrial - 847).toLocaleString("en-IN")} points of VDA. The next figures are due on 1 April 2027.`,
        },
        {
          question: "Is there a separate minimum wage for contract labour?",
          answer: `Yes. The Commissioner of Labour fixes wages for contract labour under rule 25(v)(b) of the A.P. Contract Labour Rules, 1971, linked to the same price index: from ${formatDate(from)}, ${formatRupees(cl.monthly)} a month unskilled and ${formatRupees(rate(s, "contract-labour", "andhra-pradesh", "skilled").monthly)} skilled. A contract worker in a scheduled employment is also owed that employment's minimum wage.`,
        },
      ],
      labourDepartment: { href: "https://labour.ap.gov.in/", label: "Labour Department, Andhra Pradesh" },
    };
  },
  telangana: (s) => {
    const t = "all-employments";
    const u1 = rate(s, t, "zone-1", "unskilled");
    const u3 = rate(s, t, "zone-3", "unskilled");
    const from = s.tables[0].effectiveFrom;
    return {
      title: (year) => `Telangana Minimum Wages${year ? ` ${year}` : ""}: Rates by Zone`,
      description: `Telangana minimum wage from ${formatShortDate(from)}, unskilled: ${formatRupees(u1.monthly)} a month in municipal corporations, ${formatRupees(u3.monthly)} in rural areas. Basic rates by skill. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, unskilled work in a Telangana municipal corporation (Zone I) pays at least ${formatRupees(u1.monthly)} a month, or ${formatRupees(u1.daily ?? 0)} a day. Municipalities and rural areas pay less.`,
      faqs: [
        {
          question: "Is the new Telangana minimum wage in force while cases are pending?",
          answer: `Yes. The order of 30 May 2026 applies from ${formatDate(from)}, "subject to outcome" of cases before the Telangana High Court, and it replaces every earlier notification, so the old rates by employment no longer apply. A trade union's public interest case asks the court to suspend it; when we checked on ${formatDate(s.checked.on)} the court had not done so. This page will change if it does.`,
        },
        {
          question: "Is a VDA added on top of these rates?",
          answer: `It will be. The order links the basic rates to the state price index at 443 points and adds ₹33.86 a month for each point above it, declared every 1 April and 1 October. None had been declared when we checked on ${formatDate(s.checked.on)}, so the figures above are the basic rates alone.`,
        },
      ],
      labourDepartment: { href: "https://labour.telangana.gov.in/", label: "Labour Department, Telangana" },
    };
  },
  central: (s) => {
    const t = "construction";
    const [a, b, c] = ["a", "b", "c"].map((z) => rate(s, t, z, "unskilled"));
    const day = (r: { daily: number | null }) => formatRupees(r.daily ?? 0);
    const from = s.tables.find((x) => x.id === t)!.effectiveFrom;
    return {
      title: (year, month) => `Central Minimum Wages${dated(year, month)}: Rates by Area`,
      description: `Central sphere minimum wage from ${formatShortDate(from)}: ${day(a)} a day unskilled in Area A construction, ${day(b)} in B, ${day(c)} in C, basic plus VDA. ${stamp([s])}.`,
      answer: `Central minimum wages apply to work for the central government and its undertakings, railways, mines, oil fields, major ports, air transport, telecom, banks and insurers, including contractors' workers there. From ${formatDate(from)}, unskilled construction work pays at least ${day(a)} a day in Area A (${formatRupees(a.monthly)} a month), ${day(b)} in Area B and ${day(c)} in Area C.`,
      whichTable: {
        legend: "Which work?",
        rule: "Stone mines pay piece rates, listed under Every scheduled employment.",
        labels: {
          construction: "Construction",
          agriculture: "Agriculture",
          "sweeping-cleaning": "Sweeping and cleaning",
          "watch-and-ward": "Watch and ward",
          "loading-unloading": "Loading and unloading",
          "non-coal-mines": "Non-coal mines",
        },
      },
      note: {
        text: "The VDA changes every 1 April and 1 October.",
        link: { href: "/minimum-wages/vda", label: "VDA revisions by state" },
      },
      scheduleIntro: "The Centre fixes minimum wages for seven scheduled employments. Six have the day rates above; stone mines pay piece rates, shown here as basic plus the VDA from 1 October 2026.",
      sections: [
        {
          id: "who-it-covers",
          heading: "Central or state rates",
          paragraphs: [
            "The Centre is the appropriate government for establishments run by it or under its authority; for railways, mines, oil fields, major ports, air transport services, telecommunication, and banking and insurance companies; for corporations set up by a Central Act; and for central public sector undertakings, their subsidiaries and autonomous bodies the Centre owns or controls. That includes contractors' establishments working for any of them (Code on Wages, 2019, section 2(d)). Every other establishment follows its state's rates.",
            "Five of the seven central notifications (agriculture, non-coal mines, construction, sweeping and cleaning, and watch and ward) add that where the state's rate for the same employment in that area is higher, the state's rate is the minimum. The stone mines and loading notifications instead keep any higher rate a worker already has under a contract or agreement. Every central rate includes the weekly day of rest and applies to workers engaged through contractors.",
            "Areas A and B are the places listed under each table, with everything within 15 km of their municipal limits; Area C is everywhere else. A place the Ministry of Finance adds or upgrades for central government house rent allowance counts from that date, so the 2017 list may not be complete.",
          ],
        },
        {
          id: "code-on-wages",
          heading: "What changed under the Code on Wages",
          paragraphs: [
            "The Code on Wages, 2019 replaced the Minimum Wages Act, 1948 from 21 November 2025. Section 69(2) keeps notifications made under the old Act in force, to the extent they are not contrary to the Code, until they are replaced. The basic rates here are still those of the notifications of 19 January 2017, S.O. 186(E) to 193(E).",
            "Until April 2026 the Chief Labour Commissioner (Central) revised the VDA. S.O. 2451(E) of 12 May 2026 appointed the Director General, Labour Bureau, under section 7(2) of the Code, to compute the cost of living allowance where the Centre is the appropriate government; it says it is issued in supersession of the 2017 notifications, except for things already done. The Labour Bureau's orders of 30 September 2026 revise the VDA from 1 October 2026 on the basic rates, categories and areas of those notifications.",
            "The Code on Wages (Central) Rules, 2026 fix minimum wages by the day and make a month the day rate × 26 (rule 3), which is how the monthly figures here are worked out, and have the VDA computed before 1 April and 1 October (rule 4). We found no floor wage notified under section 9 of the Code when we checked.",
          ],
        },
        {
          id: "paying-wages",
          heading: "Paying wages",
          paragraphs: [
            "Monthly wages are due before the 7th of the next month, weekly wages before the weekly holiday and daily wages at the end of the shift (Code on Wages, section 17). A contractor fixes wage periods of no more than a month and pays contract labour within seven days after each, by bank transfer where practicable (OSH (Central) Rules, 2026, rule 98).",
            "If the contractor does not pay within seven days, the principal employer pays within 15 days and recovers it from the contractor (rule 98). The Chief Labour Commissioner (Central) can also pay unpaid workers out of the contractor's security deposit (rules 86 and 99). Contract labour doing the same or similar work as the principal employer's own workers get the same holidays, hours and conditions of service (rule 93).",
            "Professional Tax and the Labour Welfare Fund are state levies, not central ones: what is due follows the law of the state where the work is done.",
          ],
          links: [
            { href: "/professional-tax", label: "Professional Tax by state" },
            { href: "/labour-welfare-fund", label: "Labour Welfare Fund by state" },
          ],
        },
      ],
      faqs: [
        {
          question: "Do central or state minimum wages apply to a contractor's workers?",
          answer: "It depends on the establishment they work for. Workers a contractor supplies to a railway, mine, major port, bank, insurer, central public sector company or central government office are in the central sphere and get these rates; the same contractor's workers at a private factory get the state's rates. Where the state's rate for the same work in that area is higher, five of the seven central notifications make the state's rate the minimum.",
        },
        {
          question: "Who sets the central VDA now?",
          answer: `The Labour Bureau. S.O. 2451(E) of 12 May 2026 appointed its Director General to compute the cost of living allowance where the Centre is the appropriate government, which the Chief Labour Commissioner (Central) did until April 2026. The orders for ${formatDate(from)} came from the Labour Bureau, and the Chief Labour Commissioner's site carries them too. The next revision is due from ${formatDate(s.nextRevision.expected)}.`,
        },
      ],
      labourDepartment: { href: "https://clc.gov.in/?page_id=144", label: "Chief Labour Commissioner (Central)", heading: "Chief Labour Commissioner (Central)." },
      headingPlace: "the central sphere",
    };
  },
  gujarat: (s) => {
    const t = "scheduled-employments";
    const [z1, z2] = ["zone-1", "zone-2"].map((z) => rate(s, t, z, "unskilled"));
    const day = (r: { daily: number | null }) => formatRupees(r.daily ?? 0);
    const from = s.tables.find((x) => x.id === t)!.effectiveFrom;
    const allowance = (table: string) => formatRupees(s.tables.find((x) => x.id === table)!.rates[0].vda);
    return {
      title: (year, month) => `Gujarat Minimum Wages${dated(year, month)}: Rates by Zone`,
      description: `Gujarat minimum wage from ${formatShortDate(from)}: ${day(z1)} a day unskilled in Zone I, ${day(z2)} in Zone II, basic plus special allowance, every employment. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, unskilled work in Gujarat's 46 main scheduled employments pays at least ${day(z1)} a day (${formatRupees(z1.monthly)} a month) in Zone I, the municipal and urban development authority areas, and ${day(z2)} a day elsewhere: the basic rate plus a special allowance of ${allowance(t)} a day. Every employer and contractor in these employments must pay it.`,
      whichTable: {
        legend: "Which work?",
        rule: "Piece rates, sugarcane cutting and agarbatti making are under Every scheduled employment.",
        labels: {
          "scheduled-employments": "46 employments",
          "sweeping-cleaning": "Sweeping and cleaning",
          "ship-breaking": "Ship-breaking",
          agriculture: "Agriculture",
          brick: "Brick kilns",
          tobacco: "Tobacco and bidi",
          jari: "Jari",
          garments: "Garments",
          salt: "Salt pans",
        },
      },
      note: {
        text: "The special allowance changes every 1 April and 1 October.",
        link: { href: "/minimum-wages/vda", label: "VDA revisions by state" },
      },
      scheduleIntro: `Gujarat fixes minimum wages for 56 employments in 11 notifications: a basic day rate, plus the special allowance where the notification provides one. Fifty-four are in the tables above, at ${allowance(t)} or ${allowance("agriculture")} a day from ${formatDate(from)}. Piece rates are shown as printed. Sugarcane cutting and agarbatti making have no special allowance clause.`,
      sections: [
        {
          id: "zones",
          heading: "Zones and who is covered",
          paragraphs: [
            "Zone I is the area within a municipal corporation or municipality, and the areas under an urban development authority or nagar palika; the rest of the state is Zone II. A university, agricultural university or cantonment campus pays the rate of the nearest zone. Zone I is defined by these limits, not by a list of places.",
            "Sweeping and cleaning has areas of its own: Area A is Ahmedabad and 10 km around it, and Area B lists seven municipal corporations by name. The nine municipal corporations Gujarat announced in January 2025 are not among them, and we found no amendment adding them. Ship-breaking treats the whole state as Zone I; the other separately notified employments have one rate for the whole state.",
            "The rates apply to piece-rate workers too, who must earn at least the day rate for a normal working day, and to workers engaged through a contractor. Part-time work of up to four hours earns half the day rate and allowance; more than four hours, the full rate. An apprentice on skilled or semi-skilled work may be paid 75% for the first three months.",
          ],
        },
        {
          id: "code-on-wages",
          heading: "The Code on Wages in Gujarat",
          paragraphs: [
            "The Code on Wages, 2019 replaced the Minimum Wages Act, 1948 from 21 November 2025, and the Code on Wages (Gujarat) Rules, 2021 came into force with it. Section 69(2) of the Code keeps notifications made under the old Act in force, to the extent they are not contrary to it, until they are replaced. The basic rates here are those notifications', and the Labour Commissioner's circulars of October 2026 still cite the 1948 Act.",
            "Rule 3(2) of the Gujarat rules makes a month the day rate × 26, which is how the monthly figures here are worked out; the notifications fix day rates only. Rule 5 has the cost of living allowance computed before 1 April and 1 October.",
            "Notifications of 20 May 2026 under the Code require establishments with 10 or more persons to pay wages by cheque, bank transfer or electronic mode (section 15), make the Commissioner of Labour the competent authority to compute the cost of living allowance (section 7(2)), and set the bonus wage limit at ₹21,000 a month (section 26(1)). The October 2026 circular is signed by the Deputy Labour Commissioner as competent authority under the 1948 Act.",
            "For contract workers in employments outside the schedule, the Labour Commissioner's circular of 5 October 2026 sets the same day rates as the 46 employments, by zone, plus the same allowance, under licence conditions of the Contract Labour (Gujarat) Rules, 1972. Those rules were superseded by the Gujarat Occupational Safety, Health and Working Conditions Rules, 2025, which came into force with the OSH Code.",
          ],
        },
        {
          id: "shops",
          heading: "Shops and establishments",
          paragraphs: [
            "The Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2019, as amended by Gujarat Act 1 of 2026 from 16 December 2025, applies to shops and establishments with 20 or more workers, which register within 60 days of starting. One with fewer gives an online intimation instead, also within 60 days.",
            "A worker may work up to 10 hours a day and 48 a week, with a break of at least half an hour after six hours. Overtime is paid at twice the ordinary rate, up to 144 hours in three months. Women may work between 9 pm and 6 am with their consent, where the employer provides a rest room, night creche, ladies' toilet, protection of their safety and from sexual harassment, and transport to their door.",
          ],
        },
      ],
      faqs: [
        {
          question: "Which zone applies to my unit in Gujarat?",
          answer: `Zone I if the unit is within a municipal corporation or municipality, or in an area under an urban development authority or nagar palika; Zone II anywhere else. For unskilled work in the 46 employments the difference is ${formatRupees((z1.daily ?? 0) - (z2.daily ?? 0))} a day. A university, agricultural university or cantonment campus pays the nearest zone's rate.`,
        },
        {
          question: "Is the special allowance part of the minimum wage?",
          answer: `Yes. Each notification fixes the minimum wage as the basic rate plus a special allowance, which the Labour Commissioner revises every 1 April and 1 October from the cost of living index. From ${formatDate(from)} it is ${allowance(t)} a day for the 46 employments, ship-breaking and sweeping and cleaning, and ${allowance("agriculture")} for brick kilns, jari, ready-made garments, salt pans, tobacco and bidi, and agriculture. The next revision is due from ${formatDate(s.nextRevision.expected)}.`,
        },
      ],
      labourDepartment: { href: "https://col.gujarat.gov.in/e-citizen-rates_of_mini_wage.htm", label: "Labour Commissioner, Gujarat" },
    };
  },
  "west-bengal": (s) => {
    const t = "shops-and-industries";
    const [a, b] = ["zone-a", "zone-b"].map((z) => rate(s, t, z, "unskilled"));
    const day = (r: { daily: number | null }) => formatRupees(r.daily ?? 0);
    const from = s.tables.find((x) => x.id === t)!.effectiveFrom;
    const pharma = rate(s, "pharmaceuticals", "zone-a", "unskilled");
    return {
      title: (year, month) => `West Bengal Minimum Wages${dated(year, month)}: Rates by Zone`,
      description: `West Bengal minimum wage from ${formatShortDate(from)}: ${formatRupees(a.monthly)} a month unskilled in Zone A, ${formatRupees(b.monthly)} in Zone B, VDA included, by employment. ${stamp([s])}.`,
      answer: `From ${formatDate(from)}, unskilled work in most West Bengal shops, offices and industries pays at least ${formatRupees(a.monthly)} a month (${day(a)} a day) in Zone A, the municipal and development authority areas, and ${formatRupees(b.monthly)} (${day(b)} a day) in Zone B, the rest of the state. VDA is included, and contract workers get the same rates.`,
      whichTable: {
        legend: "Which work?",
        rule: "Brick kilns, motor transport, cold storage and consultancy firms are under Every scheduled employment.",
        labels: {
          "shops-and-industries": "Shops, offices and most industries",
          "mills-and-older-industries": "Bakeries, mills and godowns",
          "security-and-engineering": "Security and small engineering units",
          construction: "Construction",
          pharmaceuticals: "Pharmaceuticals",
          "agriculture-and-rice-mills": "Agriculture and rice mills",
        },
      },
      note: {
        text: "The rates change every 1 January and 1 July.",
        link: { href: "/minimum-wages/vda", label: "VDA revisions by state" },
      },
      scheduleIntro: "Search for your kind of work. Most employments use one of the tables above; the rest show their own rates here. Where a circular fixes no rate for a skill level, the row says so.",
      sections: [
        {
          id: "zones",
          heading: "Zone A and Zone B",
          paragraphs: [
            "For shops, offices, security and most industries, Zone A is any area under a municipal corporation, municipality, notified area or development authority, and thermal power plant areas with their townships. Everywhere else is Zone B.",
            "Bakeries, mills, godowns, plastic, printing, sweeping and cleaning and the others on the older notifications have a wider Zone A. It also takes in the Kolkata Metropolitan Development Authority areas, every sub-division of Howrah, Hooghly and Burdwan, North 24 Parganas except Barasat and Basirhat, and eight more sub-divisions. A village unit can be in Zone A for one kind of work and Zone B for another.",
            "Construction, agriculture, rice mills, brick kilns and motor transport have one rate for the whole state.",
          ],
        },
        {
          id: "working-out-pay",
          heading: "Working out the pay",
          paragraphs: [
            "The day rate is the month divided by 26, rounded to the nearest rupee, and the week is six day rates. The rates already include the weekly day of rest. A normal day is eight hours of work with half an hour's break.",
            "Work on the rest day, and beyond normal hours, is paid at double the ordinary rate. Men and women get the same rate for the same work, and a worker already on a higher rate keeps it.",
            "In construction, work on a building or structure over 30 feet high, and tunnel work, is paid 20% extra.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the minimum wage in Kolkata?",
          answer: `Kolkata is a municipal corporation, so it is in Zone A. From ${formatDate(from)} most employments there pay at least ${formatRupees(a.monthly)} a month unskilled, ${rs(s, t, "zone-a", "semi-skilled")} semi-skilled, ${rs(s, t, "zone-a", "skilled")} skilled and ${rs(s, t, "zone-a", "highly-skilled")} highly skilled. Pharmaceutical units pay more, from ${formatRupees(pharma.monthly)}.`,
        },
        {
          question: "When do West Bengal's minimum wages change next?",
          answer: `The next revision is due from ${formatDate(s.nextRevision.expected)}. The Labour Commissionerate revises the rates every 1 January and 1 July from the consumer price index, and can publish them after the date: January 2026's circulars were dated 9 January. Public motor transport changes in March and September instead.`,
        },
      ],
      labourDepartment: { href: "https://labour.wb.gov.in/lc/min-wages-act", label: "Labour Commissionerate, West Bengal" },
    };
  },
};

export function getWageStateCopy(slug: WageStateSlug): WageStateCopy | undefined {
  const state = getWageState(slug);
  const build = copy[slug];
  return state && build ? build(state) : undefined;
}

/** "AP" and "UP" in tight lines (hub description); every other state by its name. */
const SHORT_STATE_NAMES: Partial<Record<WageStateSlug, string>> = { "andhra-pradesh": "AP", "uttar-pradesh": "UP", central: "the central sphere" };
export const shortStateName = (s: WageState) => SHORT_STATE_NAMES[s.state] ?? s.name;

/** "a, b and c". */
const andList = (parts: readonly string[]) => (parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0]);

/** "1 October 2025, 1 April 2026 and 1 October 2026". */
export const listDates = (dates: string[]) => andList(dates.map(formatDate));

export const wageHubCopy = {
  title: (year: string | null) => `Minimum Wages${year ? ` ${year}` : ""} by State: Rates by Skill Level`,
  /**
   * Every published state, by the short name searchers use (AP, UP), so the
   * snippet never falls behind a newly published page (Karnataka and Telangana
   * were missing from a hand-typed list). The oldest check across them, so the
   * stamp is true for every one.
   */
  description: (states: readonly WageState[]) =>
    // With the central sphere and Gujarat the list runs long: "as notified" keeps it within 160 characters, and with West Bengal too even that goes.
    states.some(isCentralSphere)
      ? `Minimum wages in ${andList(states.map(shortStateName))}, by skill${states.length > 10 ? "" : ", as notified"}. ${stamp(states)}.`
      : `Minimum wages in ${andList(states.map(shortStateName))} by skill level, from each state's notification. ${stamp(states)}.`,
  heading: (year: string | null) => (year ? `Minimum wages in ${year}, by state.` : "Minimum wages by state."),
  /**
   * The answer, first: the hero lede carries what the old one-question FAQ
   * and the "no national minimum wage" caption said (owner direction,
   * 17 Oct 2026: no filler on the hub).
   */
  lede: (lowest: string, highest: string, central = false) =>
    central
      ? `Each state sets its own, and the Centre sets rates for its own establishments and their contractors; there is no national rate. Across the states, unskilled work pays from ${lowest} to ${highest}.`
      : `Each state sets its own; there is no national rate. For unskilled work it runs from ${lowest} to ${highest}.`,
  /** What changed in the last revision, under the in-force date; none where nothing did. */
  lastChange: {
    uttarakhand: (s: WageState) => `VDA up to ${formatRupees(rate(s, "factories-and-industries", "uttarakhand", "unskilled").vda)}; DA for engineering units of 50+`,
    "uttar-pradesh": () => "Split into three district categories",
    "andhra-pradesh": (s) => `VDA on ${s.employments!.cpi!.industrial.toLocaleString("en-IN")} index points; each employment has its own rates`,
  } as Partial<Record<WageStateSlug, (s: WageState) => string>>,
};

type Door = { eyebrow: string; heading: string; text: string; link: LinkItem; external?: boolean };

/** The doors band at the foot of each wage page (PLAN §5.5). */
export const wageDoors = {
  /**
   * A state's own jobs market (src/markets): "across" for the state-wide
   * one, whose form also files the state's other markets' applicants under
   * their own, so those are named before "the rest of the state".
   */
  jobsIn: (market: string, stateWide: boolean, others: readonly string[], link: LinkItem): Door => ({
    eyebrow: "Looking for work",
    heading: `Factory and warehouse jobs ${stateWide ? "across" : "in"} ${market}.`,
    text: `${stateWide && others.length ? `${andList([...others, "the rest of the state"])}. ` : ""}Full 8-hour shifts. There is no fee to apply.`,
    link,
  }),
  /** The hub covers several states, so its jobs door is the national jobs page, not one city's. Every published jobs hub, by name. */
  get jobsAll(): Door {
    return {
      eyebrow: "Looking for work",
      heading: "Factory and warehouse jobs.",
      text: `In ${andList(jobMarkets().map((id) => marketName(id, "en-IN") ?? id))}. Full 8-hour shifts. There is no fee to apply.`,
      link: { href: "/jobs", label: "See jobs" },
    };
  },
  business: {
    eyebrow: "Hiring for a unit",
    heading: "Need manpower at your site?",
    text: "Tell us the work, the headcount and the shifts.",
    link: { href: "/contact", label: "Request manpower" },
  } satisfies Door,
  /**
   * A state with no jobs hub of its own: the state's Labour Department as
   * the official source, not as a place to complain (owner direction, 17
   * Oct 2026: a complaint door read to employers as if we might act against
   * them).
   */
  officialSource: (name: string, department: LinkItem & { heading?: string }): Door => ({
    eyebrow: "Official source",
    heading: department.heading ?? `${name} Labour Department.`,
    text: "Notifications, registrations and forms, from the government itself.",
    link: { href: department.href, label: department.label },
    external: true,
  }),
  /**
   * The crew door where a buyer page covers the state (src/markets), so an
   * employer reading these rates lands on their own region. `places` are
   * the state's markets with live buyer pages.
   */
  crewIn: (state: string, places: readonly string[], href: string): Door => ({
    eyebrow: "For employers",
    heading: `Hiring in ${state}?`,
    text: `We supply manpower in ${andList(places)}.`,
    link: { href, label: "Request manpower" },
  }),
  /** A neutral crew door, where no location page covers the state. */
  neutral: {
    eyebrow: "For employers",
    heading: "Hiring for a unit?",
    text: "Tell us where your site is, and we'll say plainly whether we can staff it.",
    link: { href: "/contact", label: "Request manpower" },
  } satisfies Door,
};
export type { Door as WageDoor };

/**
 * The state's own jobs hub (the jobs door's link), or null where the state
 * has no jobs market with a live hub. Also the job-seeker line under a state
 * page's H1, so a worker who lands on the rates (ChatGPT sends many) sees
 * the work without scrolling to the foot.
 */
export function stateJobsLink(slug: WageStateSlug): LinkItem | null {
  const home = marketForRegion(WAGE_STATE_REGIONS[slug]);
  const hub = home && marketSurfaces()[home]?.jobs;
  return home && hub ? { href: hub, label: jobsLinkLabel(home, "en-IN") ?? marketName(home, "en-IN") ?? home } : null;
}

/**
 * The doors at the foot of a state page, worked out from src/markets and
 * the published pages, so a new market reaches them with no edit here.
 * Jobs: the state's own market (marketForRegion) where its jobs hub is
 * live, else the Labour Department as the official source. Crew: the buyer
 * page for that market (or the one standing in for it, Jalandhar for
 * Punjab), else the first live one in the state (Delhi NCR for UP), else
 * the neutral door.
 */
export function stateDoors(slug: WageStateSlug, name: string, department: LinkItem & { heading?: string }): Door[] {
  const region = WAGE_STATE_REGIONS[slug];
  const surfaces = marketSurfaces();
  const inState = marketsForState(region);
  const home = marketForRegion(region);
  const label = (id: string) => marketName(id, "en-IN") ?? id;

  const jobsLink = stateJobsLink(slug);
  const jobs =
    home && jobsLink
      ? wageDoors.jobsIn(
          label(home),
          isStateWide(home, region),
          inState.filter((id) => id !== home && surfaces[id]?.jobs).map(label),
          jobsLink,
        )
      : wageDoors.officialSource(name, department);

  return [jobs, stateBuyerDoor(slug, name) ?? wageDoors.neutral];
}

/**
 * "Hiring in Karnataka? We supply manpower in Bengaluru": the employer door
 * of a state that has a location page, to that page; null where none covers
 * the state.
 */
function stateBuyerDoor(slug: WageStateSlug, name: string): Door | null {
  const region = WAGE_STATE_REGIONS[slug];
  const surfaces = marketSurfaces();
  const inState = marketsForState(region);
  const home = marketForRegion(region);
  const buyers = inState.filter((id) => surfaces[id]?.business);
  const buyer = [home, home && standInFor(home, "business"), ...buyers].find((id) => id && surfaces[id]?.business);
  const buyerHub = buyer && surfaces[buyer]?.business;
  if (!buyer || !buyerHub) return null;
  // The narrower markets by name, then the state-wide one as "the rest of" the state.
  const narrow = buyers.filter((id) => !isStateWide(id, region)).map(businessLabel);
  const wide = buyers.some((id) => isStateWide(id, region));
  const places = wide ? (narrow.length ? [...narrow, `the rest of ${name}`] : [name]) : narrow.length ? narrow : [businessLabel(buyer)];
  return wageDoors.crewIn(name, places, buyerHub);
}

/**
 * The employer door of a state topic page (holidays, Professional Tax, LWF,
 * Shops and Establishments): the state's location page where one covers it,
 * as on its wage page, else the plain Request manpower door (owner, 21 Dec
 * 2026: Karnataka's readers are employers' HR staff and reached no buyer page).
 */
export function stateBusinessDoor(slug: string, name: string): Door {
  const wage = (WAGE_STATE_SLUGS as readonly string[]).includes(slug) && slug !== "central" ? (slug as WageStateSlug) : null;
  return (wage && stateBuyerDoor(wage, name)) ?? wageDoors.business;
}

/** Labels the wage page components use. */
export const wageUi = {
  minimumWages: "Minimum wages",
  /** Before the jobs link under a page's H1 (stateJobsLink; the hub: every job market). */
  lookingForWork: "Looking for work?",
  seeJobs: "See jobs",
  /** The H1, dated as the title is (titleDate): "November 2026" while the last check is this month, else "2026". */
  stateHeading: (name: string, when: string | null) => `Minimum wages in ${name}${when ? `, ${when}` : ""}.`,
  /** After the answer when the rates predate the month of the check and no revision is overdue: the dated search's answer. */
  stillApplies: (month: string) => `No newer notification was listed when we checked in ${month}, so these rates still apply.`,
  /** The line under each H1: who checked and when, or the unsigned wording until someone signs off. */
  checked: (by: string | null, date: string) => (by ? `Checked ${date} by ${by}` : `Updated ${date}`),
  /** After it, when the daily monitor has since read every listing of the state and found nothing added. */
  listingRead: (date: string) => `The state's listing showed nothing new on ${date}.`,
  /** The same for the central sphere, whose orders are listed by the Labour Bureau and the Chief Labour Commissioner. */
  listingReadCentral: (date: string) => `The Labour Bureau's and the Chief Labour Commissioner's listings showed nothing new on ${date}.`,
  howWeCheck: "How we check",
  /** The preferred citation: the line at the foot of a state page and the VDA tracker, and the creditText in their JSON-LD (src/lib/wage-citation.ts). */
  cite: {
    lead: "Cite:",
    stateTitle: (name: string) => `Minimum wages in ${name}`,
    hubTitle: "Minimum wages by state",
    vdaTitle: "VDA revisions by state",
    updated: (date: string) => `updated ${date}`,
  },
  dues: {
    heading: (name: string) => `What employers owe in ${name}`,
    caption: (name: string) => `Who pays what for EPF, ESIC and the Labour Welfare Fund in ${name}`,
    what: "Who pays what",
    worker: "Worker",
    employer: "Employer",
    /** The line a due's working details open from (rates-first pages). */
    more: (due: string) => `More on the ${due}`,
    help: "Any compliance pending? The Vayasya Network of CAs, labour lawyers and compliance consultants can help.",
  },
  inLanguage: { hi: "In Hindi", kn: "In Kannada", te: "In English and Telugu", gu: "In Gujarati" } as Record<"hi" | "kn" | "te" | "gu", string>,
  notice: {
    staleStrong: "These rates may have been revised.",
    staleText: "Check the latest notification.",
    staleLink: "Latest notifications from the state",
    staleLinkCentral: "Latest orders",
    many: (dates: string) => `Revisions due ${dates} not yet notified.`,
    one: (date: string) => `Revision due ${date} not yet notified.`,
  },
  table: {
    caption: (title: string, name: string, date: string) => `${title}: minimum wages in ${name} from ${date}, in rupees`,
    skill: "Skill",
    month: "Per month",
    day: "Per day",
    dayDerived: "Per day (÷ 26)",
    /** Under "Skill" in a table of day rates (the central sphere): the day as fixed, then the month worked out from it. */
    unitsByDay: "a day, then a month (× 26)",
    /** Column heads of a one-zone table of day rates (Gujarat's whole-state notifications): the day as fixed, then the month. */
    monthByDay: "Per month (× 26)",
    /** Under "Skill" in a zoned table: what the two figures in each cell are. */
    units: "a month, then a day",
    unitsDerived: "a month, then a day (÷ 26)",
    /** A zoned table whose notification sets no daily rate. */
    unitsMonth: "a month",
    notSet: "Not set",
    breakdown: "Show breakdown",
    source: (date: string, kind: string, number: string) => `In force from ${date}. ${kind} ${number}.`,
    range: (from: string, to: string) => `${from} to ${to}`,
    which: "Where do you work?",
  },
  /** The full list of scheduled employments under the main tables (Uttarakhand). */
  schedule: {
    heading: "Every scheduled employment",
    intro: (name: string, count: number, vda: string, date: string) =>
      `${name} sets a minimum wage for ${count} kinds of work, each in its notification. Every figure below is the notification's basic wage plus the VDA of ${vda} from ${date}, a month.`,
    /** Andhra Pradesh: each notification links its basic wage to a price index, so each has its own VDA. */
    introIndex: (name: string, count: number, date: string) =>
      `${name} sets its minimum wages in ${count} notifications, each for its own kind of work. The figures below are the notification's basic wage plus the VDA in force from ${date}, a month unless a row says otherwise; piece rates, and the few notifications with no VDA, show the rate as fixed. The VDA differs by notification: the points the price index has risen above the notification's base, times its rate per point.`,
    find: "Search your industry or designation",
    introOneRate: (name: string) => `${name}'s rates above cover every kind of work in this list, except the rows that show their own rates or say why none are shown.`,
    /** Three kinds of work the list has: the central sphere has no hotels. */
    findHint: (employments: string[]) => {
      const text = employments.join(" ").toLowerCase();
      const have = ["hotel", "bakery", "school", "hospital", "construction", "loading", "mines"].filter((w) => text.includes(w.slice(0, 5)));
      return `For example ${have.slice(0, 2).join(", ")} or ${have[2]}`;
    },
    /** The list names businesses; people type jobs. */
    noMatch: "No match. The list goes by industry, not designation: a security guard, driver or helper gets the rate of the establishment they work in, as per skill category. Search by industry instead.",
    /** Where the list takes in every shop, office and factory (Delhi, Haryana, Punjab), a job not named in it is still covered. */
    noMatchAllCovered: (name: string) => `The rates above apply. ${name}'s list covers all shops, offices and factories, so a security guard, driver or helper gets the rate as per skill category.`,
    showAll: (count: number) => `Show all ${count} kinds of work`,
    andMore: (names: string, count: number) => `${names} and ${count} more`,
    found: "Covered:",
    jobsOnly: "No industry by that name. These industries have it as a designation, each with its own rate.",
    only: (amount: string, unit?: string) => `${amount}${unit ? ` ${unit.toLowerCase()}` : ""}`,
    work: "Work",
    from: (amount: string, unit?: string) => `From ${amount}${unit ? ` ${unit.toLowerCase()}` : ""}`,
    allowance: (label: string, amount: string) => `${label} ${amount}`,
    inTable: "In the table above",
    notOnline: "Rates not online",
    seeTable: "These rates are in the table above:",
    quashedSummary: "Notification quashed",
    quashedLead: "Notification quashed.",
    quashed: (date: string, court: string, upheld?: string) => `The High Court quashed this notification on ${date} (${court})${upheld ? `, and its order was upheld on appeal (${upheld})` : ""}.`,
    quashedRates: "The rates below are the Labour Commissioner's 2026-27 sheet under the quashed notification, kept for reference.",
    judgment: "Read the judgment",
    restoredLead: "Restored by the High Court.",
    restored: (date: string, court: string, replaced: string, own: string) =>
      `On ${date} the High Court quashed notification ${replaced} for this work (${court}). Until the government revises it, workers are entitled to the rates of the earlier notification ${own}, shown here.`,
    unpublished: (number: string, date: string, vda: string) =>
      `The labour department cites notification ${number} of ${date} for this work but has not put it on its website; the 2019 notification it replaced is the one still listed there. The minimum is the basic wage in notification ${number} plus the VDA of ${vda}.`,
    /** The group's instrument by its kind: a Labour Commissioner's order or letter is not a notification. */
    notification: (number: string, date: string, kind: "notification" | "order" | "corrigendum" = "notification") =>
      `${{ notification: "Notification", order: "Order", corrigendum: "Corrigendum" }[kind]} ${number} of ${date}`,
    perMonth: "A month",
    plusVda: (vda: string) => `Basic wage plus VDA of ${vda}.`,
    /** "Basic wage plus VDA: 1,433 points (1,958 − 525) at ₹6.40 a point." */
    plusPoints: (points: string, current: string, base: string, rate: string | null) =>
      `Basic wage plus VDA: ${points} points (${current} − ${base}) at ${rate ? `${rate} a point` : "each category's rate per point"}.`,
    captionIndex: (work: string, name: string, date: string) => `${work}: minimum wages in ${name}, in rupees, basic wage plus VDA from ${date}`,
    captionStated: (work: string, name: string, unit: string) => `${work}: minimum wages in ${name}, in rupees, ${unit.toLowerCase()}`,
    caption: (work: string, name: string, vda: string) => `${work}: minimum wages in ${name}, in rupees a month, basic wage plus VDA of ${vda}`,
  },
  sourceKind: (kind: "notification" | "order" | "corrigendum") => (kind === "notification" ? "Notification" : kind === "order" ? "Order" : "Amendment"),
  /** After a document we host: the link to where the state (or a third party) publishes it. */
  original: (host: string) => `Original on ${host}`,
  /** The link to a cited file: "PDF, Hindi, 120 KB" or "Excel sheet, 22 KB". */
  file: (kind: "pdf" | "xls", language: "en" | "hi" | "kn" | "te" | "gu", size: string | null) =>
    `${kind === "xls" ? "Excel sheet" : "PDF"}${language === "hi" ? ", Hindi" : language === "kn" ? ", Kannada" : language === "te" ? ", English and Telugu" : language === "gu" ? ", Gujarati" : ""}${size ? `, ${size}` : ""}`,
  sections: {
    rates: (name: string) => `Pay rates in ${name}`,
    questions: "Questions.",
    documents: "Sources",
    wageDocs: "Wage rates",
    duesDocs: "EPF, ESIC, welfare fund and licence",
  },
  hub: {
    state: "State",
    unskilled: "Unskilled",
    semiSkilled: "Semi-skilled",
    skilled: "Skilled",
    perMonth: "per month",
    inForce: "In force from",
    byCategory: "by district category",
    byArea: "by area",
    byZone: "by zone",
    mayBeRevised: "may have been revised",
    checked: "Updated from each state's own notifications.",
    checkedWithCentre: "Updated from each state's and the Centre's own notifications.",
    vda: "VDA revisions by state",
    /** "Data: all states as JSON or CSV, and a feed of changes." Links on JSON, CSV and the feed. */
    data: { lead: "Data: all states as", or: "or", and: ", and a", feed: "feed of changes" },
  },
};
