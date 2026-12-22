// Builds src/markets/home-places/*.json: every place the jobs form's "Where do
// you live?" can find in India (owner, 22 Dec 2026), and their names in the
// page's script. Sources: the towns (src/markets/india-towns.json, Wikidata),
// the industrial areas and cities behind Request manpower
// (src/markets/site-places/*.json), and the jobs form's own places
// (src/markets/india.ts), which keep their ids and are not repeated.
//
//   node scripts/build-home-places.mjs          write the files
//   node scripts/build-home-places.mjs --check  fail if they are stale
import { importTs, root } from "./lib/register-ts.mjs";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const { CITY_ROWS } = await importTs("src/markets/india.ts");
const { AREA_CLUSTERS, HOME_CITIES, HOME_STATES, homeSlug, isHomePlace } = await importTs("src/lib/talent-intake/rules.ts");
const { canonicalRegion, isStateWide, marketForPlace } = await importTs("src/markets/index.ts");
const { norm } = await importTs("src/markets/site-suggest.ts");

const read = (path) => JSON.parse(readFileSync(resolve(root, path), "utf8"));
const OUT = resolve(root, "src/markets/home-places");
const SCRIPTS = ["hi", "pa", "kn"];

const km = (a, b) => 111 * Math.hypot(a.lat - b.lat, (a.lon - b.lon) * Math.cos((a.lat * Math.PI) / 180));
const districtKey = (d) => norm(d ?? "").replace(/ /g, "");

/** The form's own cities, by state, with the names they go by. */
const own = Object.entries(CITY_ROWS).map(([id, r]) => {
  const parts = HOME_CITIES[id].split(/\s*\/\s*/).map(norm);
  return { id, state: id.slice(0, 2), first: parts[0], words: [...parts, ...(r.aka ?? []).map(norm)], ...r };
});
const ownIn = (state) => own.filter((o) => o.state === state);

/* ---------- Towns, then the industrial areas and cities that add to them ---------- */

const places = [];
const byName = new Map();
const add = (p) => {
  places.push(p);
  for (const n of [p.name, ...p.aka]) {
    const k = `${p.state}:${norm(n)}`;
    byName.set(k, [...(byName.get(k) ?? []), p]);
  }
};
for (const [state, rows] of Object.entries(read("src/markets/india-towns.json")))
  for (const [name, lat, lon, w, district = "", aka = "", hi = "", pa = "", kn = ""] of rows)
    add({ state, name, lat, lon, w, district, aka: aka ? aka.split(" | ") : [], names: { hi, pa, kn } });

const regional = readdirSync(resolve(root, "src/markets/site-places")).filter((f) => f.endsWith(".json")).sort().flatMap((f) => read(`src/markets/site-places/${f}`));
const regionalById = new Map(regional.map((r) => [r.id, r]));
const position = (r, depth = 0) => {
  if (r.lat !== undefined) return { lat: r.lat, lon: r.lon };
  if (!r.near || depth > 3) return undefined;
  if (CITY_ROWS[r.near]) return { lat: CITY_ROWS[r.near].lat, lon: CITY_ROWS[r.near].lon };
  const next = regionalById.get(r.near);
  return next && next !== r ? position(next, depth + 1) : undefined;
};
for (const r of regional) {
  const state = r.state.toLowerCase();
  const at = position(r);
  const aka = (r.aka ?? []).map(norm).filter((a) => a && a !== norm(r.name));
  if (r.kind === "city") {
    const same = [r.name, ...aka].flatMap((n) => byName.get(`${state}:${norm(n)}`) ?? []).find((p) => !at || p.lat === undefined || km(p, at) < 40 || districtKey(p.district) === districtKey(r.district));
    if (same) {
      same.w = Math.max(same.w, r.scale);
      same.aka = [...new Set([...same.aka, ...aka])].filter((a) => a !== norm(same.name));
      continue;
    }
  }
  add({ state, name: r.name.trim(), ...at, w: r.kind === "city" ? r.scale : Math.min(r.scale, 2), estate: r.kind !== "city", district: r.district ?? "", aka, names: {} });
}

/* ---------- Where each files, ids, and the ones the form already has ---------- */

// A place in one of our city markets files like the form's nearest place there
// ("as"); one elsewhere files by its state (src/markets/home.ts areaForPlace).
function filesAs(p, near) {
  const region = canonicalRegion(p.state.toUpperCase());
  const market = marketForPlace(p.name, { region, match: "word" }) ?? (p.district ? marketForPlace(p.district, { region, match: "word" }) : undefined);
  // The nearest of the form's places decides before a name does: "SIDCUL Pantnagar" is not Haridwar's.
  const own = near && near.km <= 12 ? near.o.market : market;
  if (!own || !Object.hasOwn(AREA_CLUSTERS, `market:${own}`) || isStateWide(own, region)) return undefined;
  const there = ownIn(p.state).filter((o) => o.market === own);
  const named = there.find((o) => o.words.some((w) => w.length > 3 && ` ${norm(p.name)} `.includes(` ${w} `)));
  if (named) return named.id;
  return p.lat === undefined ? there[0]?.id : there.sort((a, b) => km(a, p) - km(b, p))[0]?.id;
}

const taken = new Map();
const rows = [];
const problems = [];
places.sort((a, b) => a.state.localeCompare(b.state) || b.w - a.w || Number(!!a.estate) - Number(!!b.estate) || a.name.localeCompare(b.name) || a.district.localeCompare(b.district));
for (const p of places) {
  const name = norm(p.name);
  const mine = ownIn(p.state);
  const near = p.lat === undefined ? undefined : mine.map((o) => ({ o, km: km(o, p) })).sort((a, b) => a.km - b.km)[0];
  // The form's own city under its first name, or under another spelling at the same spot.
  if (!p.estate && mine.some((o) => (o.first === name && (p.lat === undefined || km(o, p) < 40)) || (o.words.includes(name) && p.lat !== undefined && km(o, p) < 4))) continue;
  // City-states are answers of their own.
  if (["dl", "ch"].includes(p.state) && ["delhi", "new delhi", "chandigarh"].includes(name)) continue;
  let slug = homeSlug(p.name);
  if (taken.has(`${p.state}:${slug}`) || Object.hasOwn(HOME_CITIES, `${p.state}:${slug}`)) {
    const other = taken.get(`${p.state}:${slug}`);
    if (!p.district || (other && districtKey(other.district) === districtKey(p.district))) continue;
    slug = homeSlug(`${p.name} ${p.district}`);
  }
  const id = `${p.state}:${slug}`;
  if (taken.has(id)) continue;
  if (!isHomePlace(id)) problems.push(`${id}: not an id the contract takes`);
  taken.set(id, p);
  rows.push({ ...p, id, slug, as: filesAs(p, near) });
}
for (const s of Object.keys(HOME_STATES)) if (!rows.some((r) => r.state === s) && !["ch"].includes(s)) problems.push(`${s}: no places`);
if (problems.length) {
  console.error(`home places: ${problems.length} problem(s)\n- ${problems.slice(0, 40).join("\n- ")}`);
  process.exit(1);
}

/* ---------- Compact files: loaded when someone opens the search ---------- */

const nameIn = new Map(places.map((p) => [`${p.state}:${norm(p.name)}`, p.names]));
const files = {};
const districts = {};
const list = {};
for (const r of rows) {
  const ds = (districts[r.state] ??= []);
  let d = r.district ? ds.indexOf(r.district) : -1;
  if (r.district && d < 0) d = ds.push(r.district) - 1;
  // [name, size (negative for an industrial area), district, lat, lon, other spellings, files as, slug when the name does not give it]
  const row = [r.name, r.estate ? -r.w : r.w, d, r.lat === undefined ? 0 : Math.round(r.lat * 100) / 100, r.lon === undefined ? 0 : Math.round(r.lon * 100) / 100, r.aka.slice(0, 6).join("|"), r.as ? r.as.slice(3) : "", r.slug === homeSlug(r.name) ? "" : r.slug];
  while (!row[row.length - 1]) row.pop();
  (list[r.state] ??= []).push(row);
}
files["list.json"] = { districts, places: list };
for (const s of SCRIPTS) {
  // The names, in the list's order, and the districts' (the town of the same name).
  files[`names-${s}.json`] = {
    districts: Object.fromEntries(Object.entries(districts).map(([st, ds]) => [st, ds.map((d) => nameIn.get(`${st}:${norm(d)}`)?.[s] || 0)])),
    places: Object.fromEntries(Object.keys(list).map((st) => [st, rows.filter((r) => r.state === st).map((r) => r.names[s] || 0)])),
  };
}

let stale = 0;
if (!existsSync(OUT)) mkdirSync(OUT);
for (const [name, data] of Object.entries(files)) {
  const path = resolve(OUT, name);
  const json = `${JSON.stringify(data)}\n`;
  if (!process.argv.includes("--check")) writeFileSync(path, json);
  else if (!existsSync(path) || readFileSync(path, "utf8") !== json) stale++;
}
if (stale) {
  console.error("src/markets/home-places is stale: run node scripts/build-home-places.mjs");
  process.exit(1);
}
console.log(`Home places: ${rows.length} (${rows.filter((r) => r.estate).length} industrial areas, ${rows.filter((r) => r.as).length} in our city markets) in ${Object.keys(list).length} states.`);
