import type { FaqItem } from "../types";
import type { LocaleTag, LocationCluster, WageStateSlug } from "@/content/registry/identifiers";
import type { PlaceId } from "@/markets/places";
import type { JobsMarketId } from "@/markets/data";

/**
 * One location page (owner direction, 17 Oct 2026): a hero with Request a
 * crew, the client strip, one paragraph on the place with its areas linked
 * inline and the crews we supply, four questions, the crew band. Every
 * market's page has this structure. English, plus `translations` where a
 * region has them (the registry lists the languages). Every fact in the
 * paragraph and answers is backed by `sources` (kept for checking, not shown).
 * No tenant names, registrations, headcount or shift claims
 * (docs/claims-register.md).
 */
export type LocationCopy = {
  cluster: LocationCluster;
  /** The estate slug; absent on a region hub. */
  estate?: string;
  /** Short name for breadcrumbs, the section label and links ("Peenya", "Delhi NCR"). */
  name: string;
  /**
   * The jobs market whose hub the page's job seekers are sent to, when it is
   * not the region's: an estate in a jobs market of its own (Kapurthala and
   * Phagwara, in the Jalandhar region's buyer page, since 20 Oct 2026).
   */
  jobsMarket?: JobsMarketId;
  /** The #location= id the Request manpower link prefills (src/markets/places.ts). */
  placeId: PlaceId;
  /** Up to 55 characters before " | Vayasya Seva". */
  metaTitle: string;
  /** 140 to 160 characters. */
  description: string;
  /** The H1, one line, ending with a period. */
  heading: string;
  /** One sentence under the H1. */
  lede: string;
  /**
   * One paragraph on the place: what it is, who runs it, what is made there.
   * On a hub, `{areas}` marks where the linked area names go.
   */
  paragraph: string;
  /** Hubs: the areas named inline at `{areas}`, each a link once it has a page (plain text until then). */
  areas?: { href?: string; name: string }[];
  /**
   * Four, one covering wages and the state's rules. A deepened estate page
   * (Peenya first, owner 22 Dec 2026) may carry up to eight.
   */
  faqs: [FaqItem, FaqItem, FaqItem, FaqItem, ...FaqItem[]];
  /**
   * Estates, English: the place at a glance, beside the paragraph (owner,
   * 21 Dec 2026: people looking up "<area> industrial area" scan for who
   * runs it, how to get there and what a worker costs; they do not read
   * a paragraph for it). At most three short facts; the cost a day is
   * added from `wageZones`. Each backed by `sources`.
   */
  facts?: { label: string; value: string }[];
  /**
   * The minimum wage zone(s) of the place: the English wages answer then
   * ends with what an unskilled worker costs a day there, from the CTC
   * calculator's defaults (owner, 21 Dec 2026). Several zones where the
   * address decides.
   */
  wageZones?: { state: WageStateSlug; zones: string[] };
  /**
   * Deepened estates (owner, 22 Dec 2026, after the SuperGig teardown): the
   * place's trades mapped to the roles we supply, then the deployment steps
   * and the manday cost by grade. Wording mixes what buyers type into search
   * with Indian procurement terms (manday, deployment, relievers, muster roll).
   */
  trades?: { trade: string; roles: string; work: string }[];
  /**
   * The buyer's order on a region hub, English only (owner, 22 Dec 2026, on
   * trial on SIDCUL Haridwar): what we supply, what a worker costs, how
   * deployment starts. Needs `wageZones` for the cost.
   */
  buyerFirst?: boolean;
  /** When the page's facts were last checked against `sources` (ISO date), shown under the glance. */
  checked?: string;
  /** Where each fact comes from. Only `official` ones are shown, beside `checked`. */
  sources: { label: string; url: string; official?: boolean }[];
  /**
   * The page in other languages, same facts and order. Drafts pending native
   * review, like the other hi-IN pages; keep them in step with the English.
   */
  translations?: Partial<Record<Exclude<LocaleTag, "en-IN">, LocationText>>;
};

/** What a translation replaces. */
export type LocationText = Pick<LocationCopy, "name" | "metaTitle" | "description" | "heading" | "lede" | "paragraph" | "areas" | "faqs">;
