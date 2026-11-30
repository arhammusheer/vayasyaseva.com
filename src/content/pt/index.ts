import type { PtStateSlug } from "@/content/registry/identifiers";
import type { StatutorySource } from "@/content/statutory";
import { ptHubSources } from "./hub";
import type { PtStateDetail } from "./types";
import { ptState as andhraPradesh } from "./states/andhra-pradesh";
import { ptState as assam } from "./states/assam";
import { ptState as gujarat } from "./states/gujarat";
import { ptState as jharkhand } from "./states/jharkhand";
import { ptState as kerala } from "./states/kerala";
import { ptState as madhyaPradesh } from "./states/madhya-pradesh";
import { ptState as maharashtra } from "./states/maharashtra";
import { ptState as manipur } from "./states/manipur";
import { ptState as mizoram } from "./states/mizoram";
import { ptState as punjab } from "./states/punjab";
import { ptState as tamilNadu } from "./states/tamil-nadu";
import { ptState as telangana } from "./states/telangana";
import { ptState as tripura } from "./states/tripura";
import { ptState as westBengal } from "./states/west-bengal";

/** Every state with a Professional Tax page on the shared template, by slug. */
export const ptStates: Record<PtStateSlug, PtStateDetail> = {
  maharashtra,
  "west-bengal": westBengal,
  "andhra-pradesh": andhraPradesh,
  telangana,
  gujarat,
  kerala,
  "tamil-nadu": tamilNadu,
  "madhya-pradesh": madhyaPradesh,
  punjab,
  assam,
  jharkhand,
  tripura,
  manipur,
  mizoram,
};

/** The documents the state pages cite, merged into statutorySources so <Sources> finds them by id. */
export const ptSources: StatutorySource[] = [...Object.values(ptStates).flatMap((s) => s.sources), ...ptHubSources];

export { ptHubOnly, ptNotLevied } from "./hub";
