/**
 * How much each signal counts (docs/visitor-context.md). The only file that
 * changes when the weights are tuned: bump CONTEXT_VERSION with any change,
 * so analytics can tell the models' data apart, and rewrite the golden
 * scenarios in tests/context.spec.mjs on purpose.
 *
 * 4 (18 Oct 2026): replaces area intent model 3 (src/lib/intent) with
 * families, per-audience weights, stated picks, bands and the holdout
 * (owner decisions, 18 Oct 2026).
 * 5 (18 Oct 2026): Dehradun becomes a market (Dehradun-district places no
 * longer name the rest of Uttarakhand); the weights are unchanged.
 * 6 (20 Oct 2026): Kapurthala becomes a jobs market (Kapurthala-district
 * places, Phagwara included, no longer name Jalandhar's); weights unchanged.
 * 7 (22 Oct 2026): Visakhapatnam and Andhra Pradesh become markets (AP no
 * longer looks to Bengaluru; Odisha looks to Visakhapatnam); weights unchanged.
 * 8 (27 Oct 2026): Hyderabad and Telangana become markets (Telangana no
 * longer looks to Bengaluru and Andhra Pradesh; TG reads as TS); weights
 * unchanged.
 * 9 (28 Oct 2026): the holdout no longer sees nearby markets first (it did
 * in the jobs menu and form), and decisions are reported once per context
 * session, not once per tab; weights unchanged. Compare lift from 9 only.
 * 10 (24 Nov 2026): Telugu (te-IN) is a locale and leads the Andhra set
 * (Visakhapatnam, Hyderabad); weights unchanged. Compare lift from 10 only.
 * 11 (24 Nov 2026): a page's own regional language ranks above Hindi in the
 * picker; weights unchanged. Compare lift from 11 only.
 * 12 (1 Dec 2026): what work: the visitor's roles (WORK) order the jobs
 * lists; the market weights are unchanged.
 */
import type { AudienceWeights, ContextTables, RegionWeights } from "./core";

export const CONTEXT_VERSION = 12;

/**
 * Job seekers: where they live decides, so the IP (roughly where the phone
 * is) and the form's area answer count most among the guesses; browsing
 * counts little (people tap around).
 */
const JOBS: RegionWeights = {
  pickOld: 12,
  answerOld: 12,
  site: 0,
  param: 8,
  utm: 6,
  landing: 6,
  agree: 2,
  page: 5,
  view: 1,
  viewCap: 3,
  wageView: 1,
  wageViewCap: 2,
  ipCity: 5,
  ipState: 3,
  deviceLang: 2,
  langPick: 3,
};

/**
 * Clients: where their site is decides. The crew form's site place is the
 * strongest evidence (owner decision, 18 Oct 2026), browsing estates and
 * state wage pages counts, and the IP (their head office) barely does.
 */
const BUSINESS: RegionWeights = {
  pickOld: 10,
  answerOld: 0,
  site: 14,
  param: 8,
  utm: 6,
  landing: 6,
  agree: 2,
  page: 5,
  view: 2,
  viewCap: 6,
  wageView: 3,
  wageViewCap: 6,
  ipCity: 1,
  ipState: 1,
  deviceLang: 0,
  langPick: 0,
};

const AUDIENCE: AudienceWeights = {
  page: 5,
  earlierPage: 2,
  earlierPageCap: 6,
  arrival: 8,
  regionalLanguage: 4,
  deviceLanguage: 1,
  pickOld: 6,
  margin: 4,
};

export const WEIGHTS = { jobs: JOBS, business: BUSINESS, audience: AUDIENCE } as const;

/** How far the decision may act (docs/visitor-context.md, "Bands"). */
export const BANDS: ContextTables["bands"] = {
  /** Two markets show when the leader has less than twice the runner-up's points. */
  clearWin: 2,
  confidentShare: 0.67,
  confidentPoints: 8,
  leaningPoints: 3,
};

/** How long a pick counts, in days. */
export const PICK_DAYS: ContextTables["days"] = {
  link: 90,
  // Where someone lives is a standing fact, but people move (owner decision, 18 Oct 2026).
  answer: 30,
  site: 90,
  audience: 90,
  // The work someone wants changes faster than where they live.
  work: 30,
};

/**
 * What work (model 12): the jobs form's work answer decides this session;
 * an older answer, an arrival naming a role and role pages viewed add up.
 * A role counts from `min` points: one role page view is not enough alone.
 */
export const WORK: ContextTables["work"] = { pickOld: 6, arrival: 8, view: 3, viewCap: 9, min: 6 };

/** Share of sessions that get no inferred market, whatever was inferred (owner decision, 18 Oct 2026). */
export const HOLDOUT_SHARE = 0.1;
