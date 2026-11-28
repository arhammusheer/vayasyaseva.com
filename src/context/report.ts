"use client";
/**
 * The visitor context in analytics (docs/visitor-context.md, "Measurement").
 *
 * - The decision is Umami session data (ctx_*), set on each page view and
 *   again when a pick or audience note changes it: it describes the visit,
 *   it is not something the visitor did, so it is never an event.
 * - A market link or the "Jobs in" row tapped is one `market_pick` event,
 *   with what the site had put first on that side at that moment.
 */
import { setSession, track } from "@/lib/measurement/gateway";
import type { PickOutcome } from "@/lib/measurement/catalogue/events";
import type { VisitorContext } from "./core";
import { CONTEXT_VERSION } from "./weights";

const joined = (list: readonly string[]) => list.join("+") || "none";

/** The decision as session data: the latest one wins in Umami. */
export function reportContext(ctx: VisitorContext) {
  setSession({
    ctx_v: CONTEXT_VERSION,
    ctx_basis: ctx.region.basis,
    ctx_band: ctx.region.band,
    ctx_aud: ctx.audience.value,
    ctx_intent: joined(ctx.region.markets),
    ctx_jobs: joined(ctx.sides.jobs),
    ctx_business: joined(ctx.sides.business),
    ctx_lang: joined(ctx.language.top),
    holdout: ctx.holdout ? "yes" : "no",
  });
}

/** A pick against what the site had decided: nothing decided, one of those decided, or another. */
export const pickOutcome = (market: string, decided: readonly string[]): PickOutcome =>
  !decided.length ? "self_chosen" : decided.includes(market) ? "confirmed" : "corrected";

/**
 * The visitor tapped a market (a labelled market link, a market list, the
 * "Jobs in" row). Call it before notePick, while `ctx` is still the
 * decision the visitor saw. `explicit`: the link names the market (a pick
 * the context remembers), not a door that only happens to lead there.
 */
export function reportMarketPick(
  ctx: VisitorContext | null,
  market: string,
  at: { surface: string; side: "business" | "jobs"; position: number; explicit: boolean },
) {
  const decided = ctx?.sides[at.side] ?? [];
  track("market_pick", {
    market,
    surface: at.surface,
    outcome: pickOutcome(market, decided),
    decided: joined(decided),
    band: ctx?.region.band ?? "unknown",
    position: at.position,
    explicit: at.explicit ? "yes" : "no",
    v: CONTEXT_VERSION,
  });
}
