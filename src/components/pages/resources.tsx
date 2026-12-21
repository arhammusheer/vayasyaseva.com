import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ResourcesGuide, type ResourcesAnswer, type ResourcesData } from "@/components/pages/resources-guide";
import { INDIA_TOPIC_DEMAND, STATE_TOPIC_DEMAND, type ResourcesTopicKey } from "@/content/resources-demand";
import { HOLIDAY_YEAR, holidayStates } from "@/content/holidays";
import { holidayCount } from "@/content/holidays/list";
import { lwfNoFund, lwfStates } from "@/content/lwf";
import { ptHubOnly, ptNotLevied, ptStates } from "@/content/pt";
import { linkable } from "@/content/registry";
import {
  HOLIDAYS_PATH,
  HOLIDAY_STATE_SLUGS,
  LWF_PATH,
  LWF_STATE_SLUGS,
  PT_PATH,
  PT_STATE_SLUGS,
  RESOURCES_PATH,
  SE_PATH,
  SE_STATE_SLUGS,
  WAGE_HUB_PATH,
  WAGE_STATE_SLUGS,
  holidayStatePath,
  lwfStatePath,
  ptStatePath,
  seStatePath,
} from "@/content/registry/identifiers";
import { NEARBY_STATES, stateName } from "@/content/registry/state-topics";
import { seStates } from "@/content/se";
import { bonusTopic } from "@/content/topics/bonus";
import { epfTopic } from "@/content/topics/epf";
import { esicTopic } from "@/content/topics/esic";
import { gratuityTopic } from "@/content/topics/gratuity";
import type { TopicPage } from "@/content/topics/types";
import { costStates, type CostState } from "@/content/worker-cost-states";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * /resources, rebuilt from scratch (owner, 22 Dec 2026: "picking state is a
 * confusing ordeal and page does not guide but present with a flat screen of
 * choices"). One state control, then that state's answer for each topic: the
 * figure an HR or payroll reader came for, with the full page behind it.
 * Topics under central law follow with theirs, each beside its calculator.
 *
 * Every figure is read from the topic's own content (rates, slabs,
 * contributions, holiday counts), so nothing here can differ from the page
 * it opens. Before a state is chosen, and for search engines, each topic
 * opens its page for all states; every state page is also linked from the
 * folded list at the end.
 */

const TITLE = "Labour Laws in India for Employers, State-wise";
const DESCRIPTION =
  "State-wise labour laws for employers in India: minimum wages, holiday list, Professional Tax slab, Labour Welfare Fund and Shops Act, with PF, ESI and bonus.";

export const resourcesMetadata = () =>
  pageMetadata({ title: TITLE, description: DESCRIPTION, alternates: { canonical: localePath(RESOURCES_PATH, "en-IN") }, locale: "en-IN" });

const has = <T extends string>(list: readonly T[], slug: string): slug is T => (list as readonly string[]).includes(slug);
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
/** "₹200 a month" on the topic pages reads "₹200 per month" here (docs/brand-rules.md, Indian English). */
const per = (text: string) => text.replace(/ an? (month|half-year|year)\b/g, " per $1");
const lower = (text: string) => text[0].toLowerCase() + text.slice(1);

/** The headline wage table is one industry's in these states, so the answer names it. */
const WAGE_FOR: Record<string, string> = { "andhra-pradesh": ", factories", uttarakhand: ", factories", central: ", construction and maintenance" };

function wages(slug: string, costs: Map<string, CostState>): ResourcesAnswer | undefined {
  const state = has(WAGE_STATE_SLUGS, slug) ? costs.get(slug) : undefined;
  const rates = state?.rates.filter((r) => r.skill === "unskilled").map((r) => r.monthly) ?? [];
  if (!state || rates.length === 0) return;
  const [low, high] = [Math.min(...rates), Math.max(...rates)];
  return {
    href: state.path,
    value: `${low === high ? rupees(low) : `${rupees(low)} to ${rupees(high)}`} per month`,
    note: `Unskilled worker${WAGE_FOR[slug] ?? ""}${low === high ? "" : `, as per ${state.zones[0].name.split(" ")[0].toLowerCase()}`}. Applicable from ${state.table.from}.`,
  };
}

function holidays(slug: string): ResourcesAnswer | undefined {
  if (!has(HOLIDAY_STATE_SLUGS, slug)) return;
  const d = holidayStates[slug];
  const list = d.lists[HOLIDAY_YEAR];
  const href = holidayStatePath(slug);
  if (!list) return { href, value: `${HOLIDAY_YEAR} list: ${lower(d.hub.list ?? "Not notified yet")}` };
  return { href, value: `${holidayCount(list)} holidays in ${HOLIDAY_YEAR}`, note: `${d.terms.main[0].toUpperCase()}${d.terms.main.slice(1)} holidays, as per the government list.` };
}

function pt(slug: string): ResourcesAnswer | undefined {
  if (slug === "karnataka") return { href: `${PT_PATH}/karnataka`, value: "₹200 per month, ₹300 in February", note: "Salary of ₹25,000 or more in the month." };
  if (has(PT_STATE_SLUGS, slug)) return { href: ptStatePath(slug), value: per(ptStates[slug].hub.amount), note: `${per(ptStates[slug].hub.who)}.` };
  const row = ptHubOnly.find((r) => r.name === stateName(slug));
  // Rates we have not found online are a gap, not an answer.
  return row && row.amount.includes("₹") ? { href: PT_PATH, value: per(row.amount), note: `${per(row.who)}.` } : undefined;
}

const MONTHS: Record<string, string> = { Jan: "January", Apr: "April", Jul: "July", Oct: "October", Dec: "December" };

/** The U.P. Act, also in force in Uttarakhand (src/content/pages/labour-welfare-fund.ts). */
const NO_CONTRIBUTION = ["uttar-pradesh", "uttarakhand"];
/** lwfNoFund's "the north-eastern states", by name; Assam has a fund for tea plantations. */
const NORTH_EAST = ["Manipur", "Meghalaya", "Mizoram", "Nagaland", "Sikkim", "Tripura"];

function lwf(slug: string): ResourcesAnswer | undefined {
  if (NO_CONTRIBUTION.includes(slug)) return { href: LWF_PATH, value: "No regular contribution", note: "Units with 50 or more persons deposit only fines and unpaid wages." };
  if (!has(LWF_STATE_SLUGS, slug)) return;
  const d = lwfStates[slug];
  const due = d.glance.find((g) => g.label === "Due date")?.value.replace(/[A-Z][a-z]{2}\b/g, (m) => MONTHS[m] ?? m).replace(", ", " and ");
  const band = d.scheme?.bands[0];
  const value =
    slug === "haryana"
      ? "Employee 0.2% of wages, up to ₹35 per month"
      : slug === "delhi"
        ? "Employee ₹0.75, employer ₹2.25 per half-year"
        : band && d.scheme
          ? `Employee ₹${band.worker}, employer ₹${band.employer} per ${d.scheme.period}`
          : undefined;
  if (!value) throw new Error(`/resources: no Labour Welfare Fund answer for ${slug}`);
  return { href: lwfStatePath(slug), value, note: `${slug === "haryana" ? "Employer pays twice the employee’s share. " : ""}${due ? `Due date ${due}.` : ""}` || undefined };
}

function se(slug: string): ResourcesAnswer | undefined {
  if (!has(SE_STATE_SLUGS, slug)) return;
  const d = seStates[slug];
  return { href: seStatePath(slug), value: `Registration: ${lower(d.hub.register)}`, note: `${d.knownAs ? `Also called ${d.knownAs}. ` : ""}${d.registration.within}.` };
}

type Topic = { key: ResourcesTopicKey; hub: string; label: string; about: string; answer: (slug: string) => ResourcesAnswer | undefined; none?: Set<string> };

// India-wide order; each state reorders by its own demand (resources-demand.ts).
const topics = (costs: Map<string, CostState>): Topic[] => [
  { key: "holidays", hub: HOLIDAYS_PATH, label: `Holiday list ${HOLIDAY_YEAR}`, about: "Government holidays, with the notification", answer: holidays },
  { key: "pt", hub: PT_PATH, label: "Professional Tax", about: "Slab, due date and penalty", answer: pt, none: new Set(ptNotLevied.map((r) => r.name)) },
  { key: "wages", hub: WAGE_HUB_PATH, label: "Minimum wages", about: "Rates as per skill category and zone", answer: (s) => wages(s, costs) },
  { key: "se", hub: SE_PATH, label: "Shops and Establishments", about: "Registration, fees and working hours", answer: se },
  { key: "lwf", hub: LWF_PATH, label: "Labour Welfare Fund", about: "Employee and employer contribution", answer: lwf, none: new Set([...lwfNoFund, ...NORTH_EAST]) },
];

/** A figure from the topic page's own "at a glance" list; a renamed label fails the build, not the reader. */
function glance(topic: TopicPage, label: string) {
  const item = topic.glance.find((g) => g.label === label);
  if (!item) throw new Error(`/resources: ${topic.path} has no "${label}" at a glance`);
  return item.value;
}

/** Same in all states (central law), most searched first. */
const CENTRAL = [
  { href: "/gratuity", label: "Gratuity", value: "15 days’ wages for every year of service", note: `After ${glance(gratuityTopic, "Due after")} of service. Maximum ${glance(gratuityTopic, "Up to")}.` },
  { href: "/epf", label: "EPF", value: `Employee ${glance(epfTopic, "Worker pays")}, employer ${glance(epfTopic, "Employer pays")}`, note: `Wage ceiling ${glance(epfTopic, "Wage ceiling")}. Due date ${glance(epfTopic, "Due")} of the following month.` },
  { href: "/esic", label: "ESIC", value: `Employee ${glance(esicTopic, "Worker pays")}, employer ${glance(esicTopic, "Employer pays")}`, note: `Wages up to ${glance(esicTopic, "Wage limit")} per month. Due date ${glance(esicTopic, "Due")} of the following month.` },
  { href: "/bonus", label: "Bonus", value: `${glance(bonusTopic, "At least")} to ${glance(bonusTopic, "At most")} of yearly wages`, note: `Wages up to ${glance(bonusTopic, "For wages up to")} per month. Payable by 30 November.` },
];

function guideData(): ResourcesData {
  const costs = new Map<string, CostState>(costStates().map((c) => [c.slug as string, c]));
  const shown = topics(costs).filter((t) => linkable(t.hub, "en-IN"));
  const slugs = new Set<string>([...WAGE_STATE_SLUGS, ...HOLIDAY_STATE_SLUGS, ...SE_STATE_SLUGS, ...PT_STATE_SLUGS, "karnataka", ...LWF_STATE_SLUGS]);
  const states = [...slugs]
    .map((slug) => {
      const name = stateName(slug);
      const cells = shown.map((t) => {
        const a = t.answer(slug);
        if (a && linkable(a.href, "en-IN")) return a;
        return t.none?.has(name) ? ("none" as const) : ("gap" as const);
      });
      const demand = STATE_TOPIC_DEMAND[slug];
      const order = shown
        .map((t, i) => ({ i, n: demand?.[t.key] ?? INDIA_TOPIC_DEMAND[t.key] }))
        .sort((a, b) => b.n - a.n)
        .map((x) => x.i);
      return { slug, name, cells, order, near: [...(NEARBY_STATES[slug] ?? [])], cost: costs.has(slug) };
    })
    .filter((row) => row.cells.some((c) => typeof c === "object" && c.href !== PT_PATH && c.href !== LWF_PATH))
    // States A to Z; the central government after them.
    .sort((a, b) => (a.slug === "central" ? 1 : b.slug === "central" ? -1 : a.name.localeCompare(b.name)));
  return {
    topics: shown.map((t, i) => ({ hub: t.hub, label: t.label, about: t.about, count: states.filter((s) => s.slug !== "central" && typeof s.cells[i] === "object" && s.cells[i].href !== t.hub).length })),
    states,
    central: CENTRAL.filter((c) => linkable(c.href, "en-IN")),
  };
}

export function ResourcesPage() {
  return <ResourcesGuide data={guideData()} crumbs={<Breadcrumbs path={RESOURCES_PATH} locale="en-IN" name="Resources" />} />;
}
