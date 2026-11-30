import type { HolidayStateSlug } from "@/content/registry/identifiers";
import type { StatutorySource } from "@/content/statutory";
import type { HolidayStateDetail } from "./types";
import { holidayState as andhraPradesh } from "./states/andhra-pradesh";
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

export { HOLIDAY_YEAR } from "./types";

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
};

/** The documents the holiday pages cite, merged into statutorySources so <Sources> finds them by id. */
export const holidaySources: StatutorySource[] = Object.values(holidayStates).flatMap((s) => s.sources);
