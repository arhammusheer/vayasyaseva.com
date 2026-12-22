// "Where do you live?" on every jobs form (28 Oct 2026): the page's own answers
// ranked with location guesses, any place in India by search, and the answer
// the application files under (src/markets/home.ts, india.ts).
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";
import { importTs } from "../scripts/lib/register-ts.mjs";

const rules = await importTs("src/lib/talent-intake/rules.ts");
const india = await importTs("src/markets/india.ts");
const { NAMED_PLACES, placeNames } = await importTs("src/markets/place-names.ts");
const { areaForPlace, namesPlace, placeChoice, placeOfChoice, rankHomeChoices } = await importTs("src/markets/home.ts");
const { MARKET_IDS } = await importTs("src/markets/index.ts");
const { areaOptions } = await importTs("src/content/pages/quick-apply.ts");
const search = await importTs("src/markets/home-search.ts");
const list = JSON.parse(readFileSync(new URL("../src/markets/home-places/list.json", import.meta.url), "utf8"));
const hindi = JSON.parse(readFileSync(new URL("../src/markets/home-places/names-hi.json", import.meta.url), "utf8"));
const { homeGuess } = await importTs("src/context/home-guess.ts");

const HOME_IDS = Object.keys(rules.QUICK_ANSWERS.home);
const values = (choices) => choices.map((c) => c.value);

test("every home place has a position or state row, a name in every script, and valid filing", () => {
  assert.equal(HOME_IDS.length, Object.keys(india.STATE_ROWS).length + Object.keys(india.CITY_ROWS).length);
  assert.deepEqual([...NAMED_PLACES].sort(), [...HOME_IDS].sort());
  for (const id of HOME_IDS) {
    const row = india.placeRow(id);
    assert.ok(row, `${id} has no row`);
    assert.ok(id.length <= 40, `${id} is longer than the contract allows`);
    if (!india.isStateId(id)) assert.ok(row.lat !== undefined && row.lon !== undefined, `${id} has no position`);
    for (const area of row.areas ?? []) assert.ok(Object.hasOwn(rules.AREA_CLUSTERS, area), `${id}: unknown area ${area}`);
    if (row.market) assert.ok(Object.hasOwn(rules.AREA_CLUSTERS, `market:${row.market}`) || !row.areas, `${id}: market ${row.market}`);
  }
  for (const locale of ["hi-IN", "pa-IN", "kn-IN"]) {
    const names = placeNames(locale);
    for (const id of HOME_IDS) assert.ok(names[id]?.trim(), `${locale} ${id}`);
  }
});

test("a place files under the form's own answer, else its market, else the form's outside answer", () => {
  const haridwar = areaOptions("haridwar", "page");
  assert.equal(areaForPlace("uk:roorkee", haridwar), "roorkee-bhagwanpur");
  assert.equal(areaForPlace("uk:haldwani", haridwar), "market:uttarakhand");
  assert.equal(areaForPlace("wb:kolkata", haridwar), "outside");
  assert.equal(areaForPlace("ka:peenya", haridwar), "market:bengaluru");
  assert.equal(areaForPlace("pb:ludhiana", areaOptions("jalandhar", "page")), "market:punjab");
  assert.equal(areaForPlace("ka:peenya", areaOptions("bengaluru", "page")), "bengaluru:north");
  assert.equal(areaForPlace("wb:kolkata", areaOptions(null)), "market:other");
  assert.equal(areaForPlace("uk:dehradun", areaOptions(null)), "market:dehradun");
  // The filing rule is unchanged: Kolkata on the Haridwar page files under Haridwar, and the home is kept beside it.
  assert.equal(rules.submissionCluster("haridwar", { area: ["outside"], home: ["wb:kolkata"] }), "haridwar");
  assert.deepEqual(rules.cleanQuickAnswers({ area: ["outside"], home: ["wb:kolkata", "nowhere"] }), { area: ["outside"], home: ["wb:kolkata"] });
});

test("Kolkata on the Haridwar page: Kolkata first, Haridwar's own areas kept, no 'Outside Haridwar'", () => {
  const intent = areaOptions("haridwar", "page");
  const choices = rankHomeChoices({ intent, source: "page", market: "haridwar", near: ["wb:kolkata", "wb:howrah"], confident: true, state: "wb" });
  const list = values(choices);
  assert.equal(list[0], placeChoice("wb:kolkata"));
  for (const own of ["sidcul-bahadrabad", "haridwar-jwalapur", "roorkee-bhagwanpur", "laksar"]) assert.ok(list.includes(own), own);
  assert.ok(!list.includes(placeChoice("wb")), "a whole state is not an answer");
  assert.ok(!list.includes("outside"));
  assert.equal(choices[0].why, "ip");
});

test("near the page's own areas, the guess raises that area instead of adding a place", () => {
  const intent = areaOptions("haridwar", "page");
  const list = values(rankHomeChoices({ intent, source: "page", market: "haridwar", near: ["uk:roorkee", "uk:haridwar"], confident: true, state: "uk" }));
  assert.equal(list[0], "roorkee-bhagwanpur");
  assert.ok(!list.some((v) => v.startsWith("place:")), list.join());
  // Bengaluru on the Bengaluru page: the market's own areas cover it.
  const blr = values(rankHomeChoices({ intent: areaOptions("bengaluru", "page"), source: "page", market: "bengaluru", near: ["ka:bengaluru"], confident: true, state: "ka" }));
  assert.ok(!blr.includes(placeChoice("ka:bengaluru")), blr.join());
});

test("on a neutral form a guessed city replaces its market's answer; the holdout sees the markets only", () => {
  const intent = areaOptions(null);
  const list = values(rankHomeChoices({ intent, source: "ask", market: null, near: ["uk:roorkee"], confident: true, state: "uk" }));
  assert.equal(list[0], placeChoice("uk:roorkee"));
  assert.ok(!list.includes("market:haridwar"), "Roorkee stands for Haridwar / Roorkee");
  assert.ok(!list.includes("market:uttarakhand"), "no 'Elsewhere in Uttarakhand'");
  const holdout = values(rankHomeChoices({ intent, source: "ask", market: null }));
  assert.equal(holdout.length, 7);
  assert.ok(holdout.every((v) => v.startsWith("market:") && v !== "market:other"));
  // The context's markets come first.
  assert.equal(values(rankHomeChoices({ intent, source: "ask", market: null, first: ["kapurthala"] }))[0], "market:kapurthala");
});

test("no form offers a whole state, 'Elsewhere in <state>' or 'outside' (owner, 22 Dec 2026)", () => {
  const states = Object.keys(rules.HOME_STATES);
  for (const market of [null, ...MARKET_IDS])
    for (const source of market ? ["page", "decision"] : ["ask"])
      for (const state of [undefined, ...states]) {
        const intent = areaOptions(market, source);
        const list = values(rankHomeChoices({ intent, source, market, state, languages: ["bn-IN", "te-IN", "ta-IN"], near: state && !india.isWholeState(state) ? [state] : [] }));
        for (const v of list) {
          const id = placeOfChoice(v);
          assert.ok(id ? !india.isWholeState(id) : namesPlace(v), `${market} ${state}: ${v}`);
        }
      }
});

test("a phone language suggests its state's main city when nothing else does", () => {
  const list = values(rankHomeChoices({ intent: areaOptions("haridwar", "page"), source: "page", market: "haridwar", languages: ["bn-IN", "en-IN"] }));
  assert.ok(list.includes(placeChoice("wb:kolkata")));
});

test("search covers every town and industrial area in India, and a state only lists its places", () => {
  const places = search.readHomePlaces(list);
  assert.ok(places.length > 12_000, `${places.length} places`);
  assert.equal(new Set(places.map((p) => p.id)).size, places.length, "an id twice");
  for (const p of places) assert.ok(rules.isHomePlace(p.id) && !india.isWholeState(p.id), p.id);
  for (const p of places) if (p.as) assert.ok(india.placeRow(p.as), `${p.id} files like ${p.as}`);
  for (const s of Object.keys(rules.HOME_STATES)) assert.ok(places.some((p) => p.state === s), `${s} has no places`);
  const ids = (q, o) => search.searchHome(places, q, o).map((p) => p.id);
  assert.equal(ids("calcutta")[0], "wb:kolkata");
  assert.equal(ids("ludh")[0], "pb:ludhiana");
  assert.equal(ids("gurgaon")[0], "hr:gurugram");
  assert.equal(ids("kanth")[0], "up:kanth");
  assert.equal(ids("bettiah")[0], "br:bettiah");
  assert.equal(ids("moradabd")[0], "up:moradabad", "one letter missing");
  assert.equal(ids("kanth moradabad")[0], "up:kanth");
  assert.ok(ids("sanand gidc").includes("gj:sanand-gidc"));
  assert.ok(ids("bihar").every((id) => id.startsWith("br:")), ids("bihar").join());
  assert.ok(ids("up").every((id) => id.startsWith("up:")));
  assert.deepEqual(ids("   "), []);
  assert.ok(search.namesState("Bihar") && search.namesState("up") && !search.namesState("delhi") && !search.namesState("kanth"));
  const hi = { names: placeNames("hi-IN"), list: hindi };
  assert.equal(ids("हरिद्वार", hi)[0], "uk:haridwar");
  assert.equal(ids("कैराना", hi)[0], "up:kairana");
  // Before the list has loaded, the form's own places are found.
  assert.equal(search.searchHome(search.OWN_PLACES, "ਲੁਧਿ", { names: placeNames("pa-IN") })[0].id, "pb:ludhiana");
  // Near a point: towns, the bigger ones first when close.
  assert.equal(search.nearHome(places, { lat: 28.84, lon: 78.77 })[0].id, "up:moradabad");
  execFileSync(process.execPath, ["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/build-home-places.mjs", "--check"], { cwd: new URL("..", import.meta.url), stdio: "pipe" });
});

test("a place from the full list files under its market, and one typed by hand is kept by name", () => {
  const places = new Map(search.readHomePlaces(list).map((p) => [p.id, p]));
  const file = (id, intent) => areaForPlace(id, intent, places.get(id)?.as);
  const haridwar = areaOptions("haridwar", "page");
  assert.equal(file("uk:manglaur", haridwar), "roorkee-bhagwanpur");
  assert.equal(file("uk:manglaur", areaOptions(null)), "market:haridwar");
  assert.equal(file("uk:nainital", haridwar), "market:uttarakhand");
  assert.equal(file("up:kanth", haridwar), "outside");
  assert.equal(file("pb:zirakpur", areaOptions(null)), "market:punjab");
  const typed = `up:${rules.homeSlug("  Rampur Khas ")}`;
  assert.equal(typed, "up:rampur-khas");
  assert.deepEqual(rules.cleanQuickAnswers({ area: [areaForPlace(typed, haridwar)], home: [typed] }), { area: ["outside"], home: [typed] });
  assert.equal(rules.homeLabel(typed), "Rampur Khas, Uttar Pradesh");
  assert.equal(rules.homeLabel("gj:sanand-gidc"), "Sanand GIDC, Gujarat");
  assert.equal(rules.homeLabel(`up:${rules.homeSlug("रामपुर ख़ास")}`), "रामपुर ख़ास, Uttar Pradesh".normalize("NFC"));
  for (const bad of ["up:", "xx:town", "up:9876543210", "up:ram-9876543210", "up:<b>", "up:a--b", `up:${"a".repeat(90)}`, "nowhere"]) assert.ok(!rules.isHomePlace(bad), bad);
});

test("the IP guess: nearest places and state, India only, nothing else", () => {
  const h = (o) => new Headers(o);
  const kolkata = homeGuess(h({ "x-vercel-ip-country": "IN", "x-vercel-ip-country-region": "WB", "x-vercel-ip-city": "Kolkata", "x-vercel-ip-latitude": "22.57", "x-vercel-ip-longitude": "88.36" }));
  assert.deepEqual(Object.keys(kolkata).sort(), ["confident", "near", "state"]);
  assert.equal(kolkata.state, "wb");
  assert.equal(kolkata.near[0], "wb:kolkata");
  assert.equal(kolkata.confident, true);
  assert.deepEqual(homeGuess(h({ "x-vercel-ip-country": "US", "x-vercel-ip-latitude": "40", "x-vercel-ip-longitude": "-74" })), {});
  assert.equal(homeGuess(h({ "x-vercel-ip-country": "IN", "x-vercel-ip-country-region": "OR" })).state, "od");
  assert.equal(homeGuess(h({ "x-vercel-ip-country": "IN", "x-vercel-ip-country-region": "UT", "x-vercel-ip-latitude": "29.94", "x-vercel-ip-longitude": "78.1" })).state, "uk");
  // A city the IP names but a position far from it: the position wins, without confidence.
  const far = homeGuess(h({ "x-vercel-ip-country": "IN", "x-vercel-ip-city": "Mumbai", "x-vercel-ip-latitude": "28.64", "x-vercel-ip-longitude": "77.22" }));
  assert.equal(far.near[0], "dl");
  assert.equal(far.confident, undefined);
  assert.deepEqual(homeGuess(h({ "x-vercel-ip-country": "IN", "x-vercel-ip-latitude": "abc", "x-vercel-ip-longitude": "" })), {});
  // A city name only counts inside the IP's state: Bilaspur, Himachal is not Bilaspur, Chhattisgarh.
  assert.deepEqual(homeGuess(h({ "x-vercel-ip-country": "IN", "x-vercel-ip-country-region": "HP", "x-vercel-ip-city": "Bilaspur" })), { state: "hp" });
  assert.deepEqual(homeGuess(h({ "x-vercel-ip-country": "IN", "x-vercel-ip-country-region": "CT", "x-vercel-ip-city": "Bilaspur" })), { state: "cg", near: ["cg:bilaspur"], confident: true });
});
