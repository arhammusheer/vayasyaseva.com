import type { HolidayStateSlug } from "@/content/registry/identifiers";
import type { StatutorySource } from "@/content/statutory";
import type { HolidayStateDetail } from "./types";
import { holidayState as andhraPradesh } from "./states/andhra-pradesh";
import { holidayState as bihar } from "./states/bihar";
import { holidayState as central } from "./states/central";
import { holidayState as delhi } from "./states/delhi";
import { holidayState as haryana } from "./states/haryana";
import { holidayState as karnataka } from "./states/karnataka";
import { holidayState as maharashtra } from "./states/maharashtra";
import { holidayState as odisha } from "./states/odisha";
import { holidayState as punjab } from "./states/punjab";
import { holidayState as tamilNadu } from "./states/tamil-nadu";
import { holidayState as telangana } from "./states/telangana";
import { holidayState as uttarPradesh } from "./states/uttar-pradesh";
import { holidayState as uttarakhand } from "./states/uttarakhand";
import { holidayState as westBengal } from "./states/west-bengal";
import { holidayState as kerala } from "./states/kerala";
import { holidayState as gujarat } from "./states/gujarat";
import { holidayState as madhyaPradesh } from "./states/madhya-pradesh";
import { holidayState as rajasthan } from "./states/rajasthan";
import { holidayState as assam } from "./states/assam";
import { holidayState as jharkhand } from "./states/jharkhand";
import { holidayState as goa } from "./states/goa";
import { holidayState as himachalPradesh } from "./states/himachal-pradesh";
import { holidayState as jammuAndKashmir } from "./states/jammu-and-kashmir";
import { holidayState as puducherry } from "./states/puducherry";
import { holidayState as meghalaya } from "./states/meghalaya";
import { holidayState as manipur } from "./states/manipur";
import { holidayState as tripura } from "./states/tripura";
import { holidayState as sikkim } from "./states/sikkim";
import { holidayState as nagaland } from "./states/nagaland";

export { HOLIDAY_PREVIOUS_YEAR, HOLIDAY_YEAR, HOLIDAY_YEARS } from "./types";

/** Every jurisdiction with a holiday page, by slug. */
export const holidayStates: Record<HolidayStateSlug, HolidayStateDetail> = {
  central,
  "tamil-nadu": tamilNadu,
  odisha,
  "uttar-pradesh": uttarPradesh,
  uttarakhand,
  delhi,
  haryana,
  punjab,
  karnataka,
  telangana,
  "andhra-pradesh": andhraPradesh,
  maharashtra,
  "west-bengal": westBengal,
  kerala,
  gujarat,
  "madhya-pradesh": madhyaPradesh,
  rajasthan,
  assam,
  jharkhand,
  goa,
  "himachal-pradesh": himachalPradesh,
  "jammu-and-kashmir": jammuAndKashmir,
  puducherry,
  meghalaya,
  manipur,
  tripura,
  sikkim,
  nagaland,
  bihar,
};

/** The documents the holiday pages cite, merged into statutorySources so <Sources> finds them by id. */
export const holidaySources: StatutorySource[] = Object.values(holidayStates).flatMap((s) => s.sources);
