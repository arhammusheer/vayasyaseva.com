/**
 * The search behind "Where do you live?" on the jobs forms: every town and
 * industrial area in India (owner, 22 Dec 2026). The form's own places
 * (./india.ts) are searchable at once; the full list (./home-places, about
 * 12,000, built by scripts/build-home-places.mjs) is fetched when someone
 * opens the search. A state is never an answer: typing one lists its places.
 *
 * Layer 2: pure functions; the caller loads the files.
 */
import { HOME_STATES, homeSlug, homeStateOf, type HomeState } from "@/lib/talent-intake/rules";
import { CITY_ROWS, distanceKm, englishName, placeRow, type HomeId } from "./india";
import { near as oneSlip, norm } from "./site-suggest";

/** Scripts the list carries names in, by the letters typed. */
export type NameScript = "hi" | "pa" | "kn";
export const scriptOf = (text: string): NameScript | undefined =>
  /[\u0900-\u097f]/.test(text) ? "hi" : /[\u0a00-\u0a7f]/.test(text) ? "pa" : /[\u0c80-\u0cff]/.test(text) ? "kn" : undefined;

/** ./home-places/list.json, as scripts/build-home-places.mjs writes it. */
export type HomePlacesFile = { districts: Record<string, string[]>; places: Record<string, (string | number)[][]> };
/** ./home-places/names-<script>.json: the same order; 0 where there is no name. */
export type HomeNamesFile = { districts: Record<string, (string | 0)[]>; places: Record<string, (string | 0)[]> };

export type HomePlace = {
  id: HomeId;
  state: HomeState;
  name: string;
  /** Search text: the name, then other spellings, lower case Latin. */
  key: string;
  aka: readonly string[];
  /** 3 a metro or big city, 2 a city or major area, 1 a town. */
  w: number;
  estate?: boolean;
  district?: string;
  lat?: number;
  lon?: number;
  /** The form's own place it files like (home.ts areaForPlace). */
  as?: HomeId;
  /** Its place in the names files. */
  at?: number;
  districtAt?: number;
};

/** The form's own places, in the list's shape. */
export const OWN_PLACES: readonly HomePlace[] = [...Object.keys(CITY_ROWS), "dl", "ch"].map((id) => {
  const row = placeRow(id)!;
  const name = englishName(id)!;
  // "Rishikesh / Doiwala" is found by either name.
  const [first, ...rest] = name.split(/\s*\/\s*/).map(norm);
  return { id, state: homeStateOf(id)!, name, key: first, aka: [...rest, ...(row.aka ?? [])], w: row.w, lat: row.lat, lon: row.lon };
});

export function readHomePlaces(file: HomePlacesFile): HomePlace[] {
  const out: HomePlace[] = [...OWN_PLACES];
  for (const [state, rows] of Object.entries(file.places) as [HomeState, (string | number)[][]][])
    rows.forEach(([name, size, d = -1, lat = 0, lon = 0, aka = "", as = "", slug = ""], at) => {
      out.push({
        id: `${state}:${slug || homeSlug(name as string)}`,
        state,
        name: name as string,
        key: norm(name as string),
        aka: aka ? (aka as string).split("|") : [],
        w: Math.abs(size as number),
        ...((size as number) < 0 && { estate: true }),
        ...((d as number) >= 0 && { district: file.districts[state][d as number], districtAt: d as number }),
        ...(lat && { lat: lat as number, lon: lon as number }),
        ...(as && { as: `${state}:${as}` }),
        at,
      });
    });
  return out;
}

export type HomeSearch = {
  /** Names in the page's or the typed script, the form's own places and states by id. */
  names?: Readonly<Record<string, string>>;
  list?: HomeNamesFile;
  /** Where the person seems to be: nearer places of the same name come first. */
  centre?: { lat: number; lon: number };
  limit?: number;
};

const fold = (s: string) => s.normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
/** A place's name in the script, when there is one. */
export const ownName = (p: HomePlace, s: Pick<HomeSearch, "names" | "list">): string =>
  s.names?.[p.id] || (p.at !== undefined && s.list?.places[p.state]?.[p.at]) || "";

const starts = (text: string, q: string) => text.startsWith(q) || text.includes(` ${q}`);

/** How well typed text names a place: 0 for not at all. */
function score(p: HomePlace, q: string, qn: string, own: string): number {
  if (q) {
    if (p.key === q) return 120;
    if (p.aka.includes(q)) return 105;
    if (p.key.startsWith(q)) return 90;
    if (starts(p.key, q)) return 75;
    if (p.aka.some((a) => starts(a, q))) return 65;
    if (q.length >= 4 && p.key.includes(q)) return 40;
  }
  if (qn && own) {
    const o = fold(own);
    if (o === qn) return 120;
    if (o.startsWith(qn)) return 90;
    if (starts(o.replaceAll("/", " "), qn)) return 75;
  }
  return 0;
}

/** The states a text names: whole ("bihar", "up"), or its first letters, from three ("utt" is two). */
function statesNamed(q: string, qn: string, names: HomeSearch["names"] = {}): Map<HomeState, "whole" | "part"> {
  const out = new Map<HomeState, "whole" | "part">();
  for (const [id, name] of Object.entries(HOME_STATES) as [HomeState, string][]) {
    const aka = placeRow(id)?.aka ?? [];
    const own = names[id] ? fold(names[id]) : "";
    if ((q && (norm(name) === q || aka.includes(q))) || (qn && own === qn)) out.set(id, "whole");
    else if ((q.length >= 3 && norm(name).startsWith(q)) || (qn.length >= 3 && own.startsWith(qn))) out.set(id, "part");
  }
  return out;
}

/** Whether a text is a state's name and nothing more: its town is still to be typed. */
export const namesState = (text: string, names: HomeSearch["names"] = {}): boolean => {
  const found = [...statesNamed(norm(text), scriptOf(text) ? fold(text) : "", names)].filter(([, how]) => how === "whole");
  return found.some(([id]) => id !== "dl" && id !== "ch");
};

const bySize = (a: { p: HomePlace; s: number }, b: { p: HomePlace; s: number }) => b.s - a.s || Number(!!a.p.estate) - Number(!!b.p.estate) || a.p.name.localeCompare(b.p.name);

/**
 * Places for typed text, best first: the name, then other spellings, then
 * "town state" or "town district" typed together, then one-letter slips. A
 * state's name lists that state's places, the biggest first.
 */
export function searchHome(places: readonly HomePlace[], text: string, search: HomeSearch = {}): HomePlace[] {
  const q = norm(text);
  const qn = scriptOf(text) ? fold(text) : "";
  if (!q && !qn) return [];
  const { centre } = search;
  const nearness = (p: HomePlace) => (centre && p.lat !== undefined ? 12 * Math.max(0, 1 - distanceKm(centre.lat, centre.lon, p.lat, p.lon!) / 400) : 0);
  const size = (p: HomePlace) => p.w * 6 - (p.estate ? 4 : 0) + nearness(p);
  const found: { p: HomePlace; s: number }[] = [];
  const states = statesNamed(q, qn, search.names);
  for (const p of places) {
    const own = qn ? ownName(p, search) : "";
    const s = score(p, q, qn, own);
    // A state typed whole lists its own places before names that only begin with it (Biharia).
    const inState = states.get(p.state) === "whole" ? 130 : states.has(p.state) ? 20 : 0;
    if (s || inState) found.push({ p, s: Math.max(s, inState) + size(p) });
  }
  const { limit = [...states.values()].includes("whole") ? 12 : 8 } = search;
  const tokens = q.split(" ");
  if (!found.length && tokens.length > 1)
    // "kanth up", "kanth moradabad": every word names the place, its district or its state.
    for (const p of places) {
      const district = norm(p.district ?? "");
      const state = `${norm(HOME_STATES[p.state])} ${(placeRow(p.state)?.aka ?? []).join(" ")} ${p.state}`;
      const name = `${p.key} ${p.aka.join(" ")}`;
      if (starts(name, tokens[0]) && tokens.every((t) => starts(name, t) || starts(district, t) || starts(state, t))) found.push({ p, s: 50 + size(p) });
    }
  if (found.length < 3 && q.length >= 4 && !states.size)
    for (const p of places) if (!found.some((f) => f.p === p) && [p.key, ...p.aka].some((n) => oneSlip(n, q))) found.push({ p, s: 30 + size(p) });
  return found.sort(bySize).slice(0, limit).map(({ p }) => p);
}

/**
 * The places nearest a point, nearest first. A bigger place a little further
 * away beats a village next door (10 km per size step). Industrial areas are
 * left out: they are found by name.
 */
export function nearHome(places: readonly HomePlace[], centre: { lat: number; lon: number }, { limit = 6, withinKm = 150 } = {}): HomePlace[] {
  return places
    .flatMap((p) => (p.lat === undefined || p.estate ? [] : [{ p, km: distanceKm(centre.lat, centre.lon, p.lat, p.lon!) }]))
    .filter((x) => x.km <= withinKm)
    .sort((a, b) => a.km - 10 * a.p.w - (b.km - 10 * b.p.w))
    .slice(0, limit)
    .map(({ p }) => p);
}
