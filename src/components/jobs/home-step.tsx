"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { LocateFixed, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { HomeGuess } from "@/context/home-guess";
import type { Locale } from "@/lib/i18n";
import { HOME_STATES, homeSlug, isHomePlace, type HomeState } from "@/lib/talent-intake/rules";
import { areaForPlace, placeChoice, placeOfChoice, rankHomeChoices, type HomeSignals } from "@/markets/home";
import { OWN_PLACES, namesState, nearHome, ownName, readHomePlaces, scriptOf, searchHome, type HomeNamesFile, type HomePlace, type HomePlacesFile, type NameScript } from "@/markets/home-search";
import { isStateId, placeRow, type HomeId } from "@/markets/india";
import { placeName, placeNames } from "@/markets/place-names";
import type { QuickApplyCopy } from "@/content/pages/quick-apply";
import { Pills } from "@/components/jobs/quick-pills";

/** What a pick on the step gives the form: the answer it files under, the place, and how it was found (analytics). */
export type HomePick = {
  area: string;
  home?: HomeId;
  /** page, market, ip, state, language (a listed choice), search, nearby (listed before typing), device, typed, or saved. */
  pick: string;
  /** Its place in the list it was picked from; -1 for a place typed because it isn't listed. */
  position: number;
  /** How many listed choices were guesses. */
  guesses: number;
};

/**
 * The location guess, asked once per page load and kept in memory only: the
 * nearest towns are never written to storage (no city is kept: owner
 * decision, 18 Oct 2026).
 */
let asked: Promise<HomeGuess | null> | null = null;
const askGuess = () =>
  (asked ??= fetch("/api/context/near", { cache: "no-store" })
    .then((res) => (res.ok ? (res.json() as Promise<HomeGuess>) : null))
    .catch(() => {
      asked = null;
      return null;
    }));

/** Every town and industrial area, fetched once when the search opens; the form's own places work until then. */
let listed: Promise<HomePlace[]> | null = null;
const loadPlaces = () =>
  (listed ??= import("@/markets/home-places/list.json")
    .then((m) => readHomePlaces(m.default as unknown as HomePlacesFile))
    .catch((e) => {
      listed = null;
      throw e;
    }));
const NAMES: Record<NameScript, () => Promise<{ default: unknown }>> = {
  hi: () => import("@/markets/home-places/names-hi.json"),
  pa: () => import("@/markets/home-places/names-pa.json"),
  kn: () => import("@/markets/home-places/names-kn.json"),
};
const PAGE_SCRIPT: Partial<Record<Locale, NameScript>> = { "hi-IN": "hi", "pa-IN": "pa", "kn-IN": "kn" };
const SCRIPT_LOCALE: Record<NameScript, Locale> = { hi: "hi-IN", pa: "pa-IN", kn: "kn-IN" };

/**
 * "Where do you live?": the form's own answers ranked with guesses from
 * where the visitor seems to be (src/markets/home.ts), then a search of every
 * town and industrial area in India, which can also use the phone's location
 * when tapped (matched here, never sent). A whole state is never an answer
 * (owner, 22 Dec 2026): typing one lists its places, and a place that is not
 * listed is typed with its state, so nobody is stopped here. `guessing` is
 * off for the holdout and until the visitor context has loaded.
 */
export function HomeStep({
  locale,
  intent,
  source,
  market,
  first,
  guessing,
  area,
  home,
  labels,
  copy,
  labelledBy,
  disabled,
  onPick,
}: {
  locale: Locale;
  intent: readonly string[];
  source: HomeSignals["source"];
  market: string | null;
  first: readonly string[];
  guessing: boolean;
  area: string | undefined;
  home: HomeId | undefined;
  labels: Record<string, string>;
  copy: QuickApplyCopy["home"];
  labelledBy: string;
  disabled: boolean;
  onPick: (pick: HomePick) => void;
}) {
  const [guess, setGuess] = useState<HomeGuess | null>(null);
  const [languages, setLanguages] = useState<readonly string[]>([]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [places, setPlaces] = useState<readonly HomePlace[]>(OWN_PLACES);
  const [lists, setLists] = useState<Partial<Record<NameScript, HomeNamesFile>>>({});
  const [device, setDevice] = useState<HomePlace[] | null>(null);
  // "My place isn't listed": the typed name and its state.
  const [unlisted, setUnlisted] = useState(false);
  const [state, setState] = useState("");
  // What a place picked from the full list is called, for its answer above.
  const [pickedNames, setPickedNames] = useState<Record<HomeId, string>>({});
  const [status, setStatus] = useState<"locating" | "denied" | null>(null);
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!guessing) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLanguages([...navigator.languages]);
    let live = true;
    void askGuess().then((g) => live && g && setGuess(g));
    return () => {
      live = false;
    };
  }, [guessing]);

  const deferred = useDeferredValue(query);
  const typed = scriptOf(deferred);
  const script = typed ?? PAGE_SCRIPT[locale];

  useEffect(() => {
    if (!open) return;
    // The search takes the list's place, right under the question, so a phone's keyboard leaves its results in view.
    search.current?.focus({ preventScroll: true });
    document.getElementById(labelledBy)?.scrollIntoView({ block: "start" });
    let live = true;
    loadPlaces().then((list) => live && setPlaces(list), () => {});
    return () => {
      live = false;
    };
  }, [open, labelledBy]);

  // Names in the page's script, or in the one typed (a Hindi keyboard on the English page).
  useEffect(() => {
    if (!open || !script || lists[script]) return;
    let live = true;
    NAMES[script]().then((m) => live && setLists((l) => ({ ...l, [script]: m.default as HomeNamesFile })), () => {});
    return () => {
      live = false;
    };
  }, [open, script, lists]);

  const names = useMemo(() => placeNames(locale), [locale]);
  const choices = useMemo(
    () => rankHomeChoices({ intent, source, market, first, ...(guessing && guess ? { near: guess.near, confident: guess.confident, state: guess.state } : {}), languages: guessing ? languages : [] }),
    [intent, source, market, first, guessing, guess, languages],
  );
  const guesses = choices.filter((c) => c.why === "ip" || c.why === "state" || c.why === "language").length;
  // The answer already given stays on the list (a search pick, a restored draft).
  const values = useMemo(() => {
    const list = choices.map((c) => c.value);
    const given = home ? placeChoice(home) : area;
    return given && !list.includes(given) ? [...list, given] : list;
  }, [choices, home, area]);

  const pageList = PAGE_SCRIPT[locale] && lists[PAGE_SCRIPT[locale]];
  const nameOf = (p: HomePlace) => ownName(p, { names, list: pageList }) || p.name;
  /** "Kanth, Moradabad, Uttar Pradesh": there is more than one Rampur. */
  const fullName = (p: HomePlace) => {
    const name = nameOf(p);
    const own = p.districtAt !== undefined && pageList?.districts[p.state]?.[p.districtAt];
    // A district without a name in the page's script is left out.
    const district = own || (PAGE_SCRIPT[locale] ? "" : p.district);
    const parts = [name, district && !name.includes(district) ? district : "", isStateId(p.id) ? "" : placeName(p.state, names)];
    return parts.filter(Boolean).join(", ");
  };

  const allLabels = {
    ...labels,
    ...Object.fromEntries(values.flatMap((v) => (placeOfChoice(v) ? [[v, pickedNames[placeOfChoice(v)!] ?? placeName(placeOfChoice(v)!, names)]] : []))),
  };

  // Where the person seems to be: the phone's position, else the guess's.
  const centre = useMemo(() => {
    const row = guess?.near?.[0] ? placeRow(guess.near[0]) : undefined;
    return row?.lat !== undefined && row.lon !== undefined ? { lat: row.lat, lon: row.lon } : undefined;
  }, [guess]);
  const results = useMemo(() => {
    if (deferred.trim()) return searchHome(places, deferred, { names: typed ? placeNames(SCRIPT_LOCALE[typed]) : names, list: script && lists[script], centre });
    if (device) return device;
    // Before typing: towns near where the person seems to be, that are not above already.
    return centre ? nearHome(places, centre, { limit: 12 }).filter((p) => !values.includes(placeChoice(p.id))).slice(0, 6) : [];
  }, [deferred, typed, script, places, lists, names, device, centre, values]);
  const byChoice = new Map(results.map((p) => [placeChoice(p.id), p]));
  const resultLabels = Object.fromEntries(results.map((p) => [placeChoice(p.id), fullName(p)]));

  const place = query.trim();
  const ownId = state ? `${state}:${homeSlug(place)}` : "";
  const onlyState = namesState(place, typed ? placeNames(SCRIPT_LOCALE[typed]) : names);
  // Offered when nothing matches, or when asked for.
  const adding = place.length >= 2 && !onlyState && place === deferred.trim() && (unlisted || !results.length);
  const states = useMemo(
    () => (Object.keys(HOME_STATES) as HomeState[]).map((id) => [id, placeName(id, names)] as const).sort((a, b) => a[1].localeCompare(b[1], locale)),
    [names, locale],
  );

  const selected = (v: string) => {
    const id = placeOfChoice(v);
    return id ? home === id : !home && area === v;
  };

  function pick(value: string, how: string, position: number) {
    const id = placeOfChoice(value);
    const found = byChoice.get(value);
    if (id && found) setPickedNames((n) => ({ ...n, [id]: nameOf(found) }));
    onPick({ area: id ? areaForPlace(id, intent, found?.as) : value, home: id, pick: how, position, guesses });
    close();
  }

  function close() {
    setOpen(false);
    setQuery("");
    setUnlisted(false);
    setState("");
  }

  /** A place that is not in the list, as typed; when the list has it in that state, the list's own entry. */
  function addPlace() {
    const id = `${ownId}`;
    if (!state || !isHomePlace(id)) return;
    const known = places.find((p) => p.id === id);
    setPickedNames((n) => ({ ...n, [id]: known ? nameOf(known) : place }));
    onPick({ area: areaForPlace(id, intent, known?.as), home: id, pick: "typed", position: -1, guesses });
    close();
  }

  function locate() {
    if (!("geolocation" in navigator)) return setStatus("denied");
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const at = { lat: coords.latitude, lon: coords.longitude };
        void loadPlaces()
          .catch(() => OWN_PLACES)
          .then((list) => {
            const near = nearHome(list, at);
            setDevice(near.length ? near : null);
            setQuery("");
            setStatus(near.length ? null : "denied");
          });
      },
      () => setStatus("denied"),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 600_000 },
    );
  }

  return (
    <>
      {!open && (
        <>
          <Pills
            labelledBy={labelledBy}
            options={values}
            labels={allLabels}
            disabled={disabled}
            selected={selected}
            onPick={(v) => pick(v, choices.find((c) => c.value === v)?.why ?? "saved", values.indexOf(v))}
          />
          <div className="quick-pills is-more">
            <button type="button" className="quick-pill quick-more" disabled={disabled} onClick={() => setOpen(true)}>
              <Search size={18} aria-hidden="true" />
              {copy.more}
            </button>
          </div>
        </>
      )}
      {open && (
        <div id="quick-home-search" className="quick-search">
          <label htmlFor="quick-home-input" id="quick-home-label" className="quick-label">{copy.search}</label>
          <Input
            ref={search}
            id="quick-home-input"
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            placeholder={copy.placeholder}
            value={query}
            disabled={disabled}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
              e.preventDefault();
              // Only for what the list shows for this text, and only once something is typed.
              if (place && place === deferred.trim() && results[0]) pick(placeChoice(results[0].id), "search", 0);
            }}
            className="mt-2 h-12 max-w-sm rounded-(--corner-l) border-input bg-background px-4 text-base shadow-none placeholder:text-neutral-500 focus-visible:border-gold-600 focus-visible:ring-gold-500/25 md:text-base"
          />
          {!place && (
            <button type="button" className="quick-locate" disabled={disabled || status === "locating"} onClick={locate}>
              <LocateFixed size={16} aria-hidden="true" />
              {copy.near}
            </button>
          )}
          <p className="quick-hint" aria-live="polite">
            {status === "locating" ? copy.locating : status === "denied" ? copy.denied : adding && !results.length ? copy.none : onlyState ? copy.town : ""}
          </p>
          {results.length > 0 && (
            <Pills
              small
              labelledBy="quick-home-label"
              options={results.map((p) => placeChoice(p.id))}
              labels={resultLabels}
              disabled={disabled}
              selected={selected}
              onPick={(v) => pick(v, deferred.trim() ? "search" : device ? "device" : "nearby", results.findIndex((p) => placeChoice(p.id) === v))}
            />
          )}
          {adding ? (
            <div className="quick-own">
              <label htmlFor="quick-home-state" className="quick-label">{copy.inState(place)}</label>
              <div className="quick-own-row">
                <select id="quick-home-state" className="crew-select" value={state} disabled={disabled} onChange={(e) => setState(e.target.value)}>
                  <option value="">{copy.pickState}</option>
                  {states.map(([id, name]) => (
                    <option key={id} value={id}>{name}</option>
                  ))}
                </select>
                <button type="button" className="quick-pill" disabled={disabled || !state || !isHomePlace(ownId)} onClick={addPlace}>
                  {copy.use}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="quick-skip"
              disabled={disabled}
              onClick={() => {
                setUnlisted(true);
                search.current?.focus();
              }}
            >
              {copy.skip}
            </button>
          )}
          {unlisted && place.length < 2 && <p className="quick-hint" role="status">{copy.typeName}</p>}
          <button type="button" className="quick-skip" disabled={disabled} onClick={close}>
            {copy.back}
          </button>
        </div>
      )}
    </>
  );
}
