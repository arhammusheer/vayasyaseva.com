import { lwfBespoke, type LwfStateDetail } from "@/content/lwf-states";
import type { LwfStateSlug } from "@/content/registry/identifiers";
import type { StatutorySource } from "@/content/statutory";
import { lwfState as andhraPradesh } from "./states/andhra-pradesh";
import { lwfState as chandigarh } from "./states/chandigarh";
import { lwfState as goa } from "./states/goa";
import { lwfState as gujarat } from "./states/gujarat";
import { lwfState as karnataka } from "./states/karnataka";
import { lwfState as kerala } from "./states/kerala";
import { lwfState as madhyaPradesh } from "./states/madhya-pradesh";
import { lwfState as maharashtra } from "./states/maharashtra";
import { lwfState as odisha } from "./states/odisha";
import { lwfState as punjab } from "./states/punjab";
import { lwfState as tamilNadu } from "./states/tamil-nadu";
import { lwfState as telangana } from "./states/telangana";
import { lwfState as westBengal } from "./states/west-bengal";

/**
 * Every Labour Welfare Fund state page, by slug: Haryana and Delhi with
 * their own figures (src/content/lwf-states.ts), the rest on the shared
 * template (./states, 1 Dec 2026).
 */
export const lwfStates: Record<LwfStateSlug, LwfStateDetail> = {
  ...lwfBespoke,
  maharashtra,
  karnataka,
  "tamil-nadu": tamilNadu,
  "west-bengal": westBengal,
  gujarat,
  "andhra-pradesh": andhraPradesh,
  telangana,
  kerala,
  "madhya-pradesh": madhyaPradesh,
  punjab,
  goa,
  odisha,
  chandigarh,
};

/** New documents the state pages cite, merged into statutorySources so <Sources> finds them by id. */
export const lwfSources: StatutorySource[] = Object.values(lwfStates).flatMap((s) => s.documents ?? []);

/**
 * States and union territories with no Labour Welfare Fund contribution, or
 * one we could not confirm from a live primary source, for the hub
 * (research 1 Dec 2026, cross-checked against payroll and compliance
 * publishers). Uttar Pradesh and Uttarakhand are in the hub's table from the
 * wage pages' dues (no regular contribution).
 */
export const lwfNoFund = [
  "Rajasthan",
  "Bihar",
  "Jharkhand",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Assam (a separate fund for tea plantations only)",
  "the north-eastern states",
  "Puducherry",
];
