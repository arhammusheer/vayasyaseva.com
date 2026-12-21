/**
 * The pre-paint boot script (docs/visitor-context.md, "Before paint"),
 * inlined in every page's <head> by the root layout. It reads the page
 * view's signals (collect.ts), resolves the context (core.ts) and sets the
 * <html data-ctx-*> attributes (attrs.ts) before the body paints, so the
 * CSS in css.ts shows the decided surfaces on the first frame. It also
 * records the page view in sessionStorage and leaves the result on
 * window.__vsctx for the runtime (runtime.ts), which takes over after
 * hydration. Any failure leaves the neutral page.
 *
 * The three functions are inlined with Function.prototype.toString, so
 * they must stay self-contained (tests/context.spec.mjs runs this script).
 */
import { contextAttributes } from "./attrs";
import { collectSignals } from "./collect";
import { resolveContext } from "./core";
import { contextCss } from "./css";
import { LOCALE_CODES, collectData, contextTables } from "./tables";
import { MARKET_IDS } from "@/markets/index";
import { JOB_ROLE_SLUGS } from "@/lib/talent-intake/rules";
import { JOB_GROUP_ROLES } from "@/content/pages/jobs";
import { CALL_DESKS } from "@/content/jobs-call-lines";

import { LEGACY_CHOICE_KEY, SESSION_KEY } from "./keys";

let script: string | undefined;

export function bootScript(): string {
  if (script) return script;
  const d = collectData();
  // The print campaigns that show a jobs hub's hiring lines (jobs-call-lines.ts):
  // the session's arrival key holds the arrival parameters joined by "|".
  const k = { i: d.arrivalParams.indexOf("utm_campaign"), m: Object.fromEntries(CALL_DESKS.flatMap((desk) => desk.campaigns.map((c) => [c, desk.market]))) };
  const data = JSON.stringify({ t: contextTables(), d, c: LOCALE_CODES, k }).replace(/</g, "\\u003c");
  script = `(function(){try{var R=${resolveContext.toString()},C=${collectSignals.toString()},A=${contextAttributes.toString()},D=${data};
var ss=null,lc=null;try{ss=JSON.parse(sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})||"null")}catch(e){}
try{lc=JSON.parse(localStorage.getItem(${JSON.stringify(LEGACY_CHOICE_KEY)})||"null")}catch(e){}
var o=C({now:Date.now(),pathname:location.pathname,search:location.search,cookie:document.cookie,session:ss,legacyChoice:lc,languages:navigator.languages||[navigator.language||""],random:Math.random()},D.d);
try{sessionStorage.setItem(${JSON.stringify(SESSION_KEY)},JSON.stringify(o.session))}catch(e){}
var h=document.documentElement,dc=D.k.m[(((o.session&&o.session.arrival)||"").split("|")[D.k.i]||"").toLowerCase()];if(dc)h.setAttribute("data-call-desk",dc);
var x=R(o.signals,D.t),a=A(x,{locale:o.locale,market:o.signals.page.market},D.c);for(var k in a)h.setAttribute(k,a[k]);
window.__vsctx={pathname:location.pathname,search:location.search,ctx:x,signals:o.signals}}catch(e){}})();`;
  return script;
}

let css: string | undefined;
export const bootCss = () =>
  (css ??=
    contextCss(MARKET_IDS, {
      roles: JOB_ROLE_SLUGS,
      groups: Object.fromEntries(Object.entries(JOB_GROUP_ROLES).flatMap(([g, roles]) => roles.map((r) => [r, g]))),
    }, contextTables().rates.states) +
    // A hub's hiring lines show only in a session its print campaign started.
    // Where it shows, the hub's breadcrumb steps aside so the numbers lead.
    CALL_DESKS.map((desk) => {
      const m = JSON.stringify(desk.market);
      return `html:not([data-call-desk=${m}]) .call-desk[data-m=${m}]{display:none}html[data-call-desk=${m}] .quick-top:has(.call-desk[data-m=${m}]) .crumbs{display:none}`;
    }).join(""));
