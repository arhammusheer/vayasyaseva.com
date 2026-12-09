import type { SeStateSlug } from "@/content/registry/identifiers";
import type { StatutorySource } from "@/content/statutory";
import { SE_CODES_SOURCES } from "./codes";
import type { SeHubOnly, SeStateDetail } from "./types";
import { seState as andhraPradesh } from "./states/andhra-pradesh";
import { seState as delhi } from "./states/delhi";
import { seState as gujarat } from "./states/gujarat";
import { seState as haryana } from "./states/haryana";
import { seState as karnataka } from "./states/karnataka";
import { seState as kerala } from "./states/kerala";
import { seState as madhyaPradesh } from "./states/madhya-pradesh";
import { seState as maharashtra } from "./states/maharashtra";
import { seState as punjab } from "./states/punjab";
import { seState as rajasthan } from "./states/rajasthan";
import { seState as tamilNadu } from "./states/tamil-nadu";
import { seState as telangana } from "./states/telangana";
import { seState as uttarPradesh } from "./states/uttar-pradesh";
import { seState as uttarakhand } from "./states/uttarakhand";
import { seState as westBengal } from "./states/west-bengal";

/** Every state with a Shops and Establishments page on the shared template, by slug. */
export const seStates: Record<SeStateSlug, SeStateDetail> = {
  maharashtra,
  "madhya-pradesh": madhyaPradesh,
  telangana,
  karnataka,
  delhi,
  "tamil-nadu": tamilNadu,
  "uttar-pradesh": uttarPradesh,
  gujarat,
  "west-bengal": westBengal,
  haryana,
  "andhra-pradesh": andhraPradesh,
  kerala,
  punjab,
  uttarakhand,
  rajasthan,
};

/** States listed in the hub without a page of their own. None yet: the hub lists published pages only. */
export const seHubOnly: SeHubOnly[] = [];

/** The smallest headcount at which the state asks for a registration (0 where every shop registers). */
export function seRegisterFrom(d: SeStateDetail): number {
  return d.registration.tiers.find((t) => t.action === "register")?.from ?? Infinity;
}

/** The documents the state pages cite, merged into statutorySources so <Sources> finds them by id. */
export const seSources: StatutorySource[] = [...Object.values(seStates).flatMap((s) => s.sources), ...SE_CODES_SOURCES];

export { SE_CODES_RULES, SE_CODES_SOURCE_IDS } from "./codes";
