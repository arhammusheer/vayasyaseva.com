/**
 * Monthly Google searches in each state for the five state-by-state topics
 * (Keyword Planner, 10 Dec 2026: one fixed set of head and state-named terms
 * per topic, the same for every state; Telangana's "labour licence" counted
 * as Shops and Establishments). /resources lists a state's topics in this
 * order. Archive: VSPL Search Data/keyword-planner/api/2026-12-10/
 * resources-topic-demand__states.json (script compliance-raw/res_demand.py).
 */
export type ResourcesTopicKey = "holidays" | "pt" | "wages" | "se" | "lwf";

export const STATE_TOPIC_DEMAND: Readonly<Record<string, Record<ResourcesTopicKey, number>>> = {
  "andhra-pradesh": { holidays: 4420, pt: 13970, wages: 840, se: 190, lwf: 520 },
  "assam": { holidays: 23220, pt: 3320, wages: 1240, se: 200, lwf: 80 },
  "chandigarh": { holidays: 1280, pt: 140, wages: 330, se: 110, lwf: 420 },
  "delhi": { holidays: 18770, pt: 1560, wages: 11760, se: 2560, lwf: 4410 },
  "goa": { holidays: 860, pt: 150, wages: 330, se: 140, lwf: 150 },
  "gujarat": { holidays: 19120, pt: 7910, wages: 6090, se: 1070, lwf: 7360 },
  "haryana": { holidays: 15060, pt: 850, wages: 3900, se: 1420, lwf: 63520 },
  "jharkhand": { holidays: 6280, pt: 1570, wages: 1190, se: 170, lwf: 120 },
  "karnataka": { holidays: 36010, pt: 41430, wages: 5240, se: 4720, lwf: 6640 },
  "kerala": { holidays: 2600, pt: 5840, wages: 1650, se: 840, lwf: 5860 },
  "madhya-pradesh": { holidays: 4790, pt: 2600, wages: 3680, se: 7900, lwf: 630 },
  "maharashtra": { holidays: 19670, pt: 35890, wages: 4910, se: 38390, lwf: 9380 },
  "manipur": { holidays: 830, pt: 580, wages: 90, se: 70, lwf: 30 },
  "mizoram": { holidays: 260, pt: 100, wages: 110, se: 70, lwf: 30 },
  "odisha": { holidays: 14770, pt: 3750, wages: 3270, se: 220, lwf: 370 },
  "punjab": { holidays: 23380, pt: 1280, wages: 2240, se: 370, lwf: 1770 },
  "rajasthan": { holidays: 4060, pt: 690, wages: 3800, se: 850, lwf: 830 },
  "tamil-nadu": { holidays: 54960, pt: 12020, wages: 2480, se: 1590, lwf: 7150 },
  "telangana": { holidays: 16340, pt: 15120, wages: 1680, se: 29530, lwf: 1040 },
  "tripura": { holidays: 1490, pt: 800, wages: 160, se: 70, lwf: 40 },
  "uttar-pradesh": { holidays: 25060, pt: 1550, wages: 8260, se: 1550, lwf: 1540 },
  "uttarakhand": { holidays: 5150, pt: 150, wages: 1230, se: 170, lwf: 160 },
  "west-bengal": { holidays: 23700, pt: 89010, wages: 4880, se: 1170, lwf: 1730 },
  // The central government: its holiday list draws more than its wage rates.
  "central": { holidays: 2, pt: 0, wages: 1, se: 0, lwf: 0 },
};

/** India-wide, for the list before a state is chosen and the national topics (same study). */
export const INDIA_TOPIC_DEMAND: Readonly<Record<string, number>> = {
  holidays: 210000, pt: 168000, wages: 150000, se: 135000, lwf: 46000,
  "/gratuity": 609000, "/epf": 276000, "/esic": 48000, "/bonus": 33000,
};
