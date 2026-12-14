"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SCHEMES, lawCounts, type Counts, type Nature, type Scheme } from "@/content/worker-cost";

/**
 * The pieces of /ctc-calculator's configurator (owner, 14 Dec 2026): the
 * amount field, the "counts for" ticks a pay component carries for each
 * due, and the picker that adds a component, a cost or a deduction by
 * name, from a list or of the reader's own.
 */

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const grouped = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const toNumber = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;

/** A number field that shows grouped digits until it is being typed in. `prefix` (₹) and `suffix` (%) sit inside the box. */
export function Amount({
  label,
  labelledBy,
  value,
  onChange,
  onFocus,
  prefix = "₹",
  inputRef,
}: {
  label: string;
  labelledBy?: string;
  value: number;
  onChange: (n: number) => void;
  onFocus?: () => void;
  prefix?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <span className="ctc-money">
      {prefix && <span aria-hidden="true">{prefix}</span>}
      <input
        ref={inputRef}
        aria-label={labelledBy ? undefined : label}
        aria-labelledby={labelledBy}
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={draft ?? grouped(value)}
        onFocus={(e) => {
          setDraft(String(value));
          e.target.select();
          onFocus?.();
        }}
        onChange={(e) => {
          setDraft(e.target.value);
          onChange(toNumber(e.target.value));
        }}
        onBlur={() => setDraft(null)}
      />
    </span>
  );
}

export const SCHEME_LABELS: Record<Scheme, string> = { epf: "EPF", esic: "ESIC", bonus: "Bonus", gratuity: "Gratuity", leave: "Leave pay" };
const SCHEME_TITLES: Record<Scheme, string> = {
  epf: "PF wages",
  esic: "ESI wages",
  bonus: "bonus wages",
  gratuity: "gratuity wages",
  leave: "the day's pay for leave and holidays",
};

export const differsFromLaw = (counts: Counts, nature: Nature) => {
  const law = lawCounts(nature);
  return SCHEMES.some((k) => counts[k] !== law[k]);
};

/** The ticks: which dues a component is applicable for, as payroll marks a pay head ("PF applicable"). Pressed is applicable. */
export function CountsFor({ name, counts, nature, onChange }: { name: string; counts: Counts; nature: Nature; onChange: (c: Counts) => void }) {
  const off = differsFromLaw(counts, nature);
  return (
    <div className="ctc-counts">
      <div className="ctc-ticks" role="group" aria-label={`What ${name || "this pay"} is applicable for`}>
        <span className="ctc-ticks-label" aria-hidden="true">
          Applicable for
        </span>
        {SCHEMES.map((k) => (
          <button
            key={k}
            type="button"
            className="ctc-tick"
            aria-pressed={counts[k]}
            title={`${counts[k] ? "Included in" : "Excluded from"} ${SCHEME_TITLES[k]}`}
            onClick={() => onChange({ ...counts, [k]: !counts[k] })}
          >
            {SCHEME_LABELS[k]}
          </button>
        ))}
      </div>
      {off && (
        <p className="ctc-counts-off">
          Differs from the labour codes ·{" "}
          <button type="button" className="ctc-link" onClick={() => onChange(lawCounts(nature))}>
            Reset
          </button>
        </p>
      )}
    </div>
  );
}

export type PickOption = { id: string; label: string; hint?: string; group?: string };

/**
 * "+ Add …": a search box over a short list, grouped, that also takes a
 * name of the reader's own (the combobox pattern: arrows move, Enter adds,
 * Escape closes).
 */
export function AddPicker({
  button,
  placeholder,
  options,
  ownHint,
  onPick,
}: {
  button: string;
  placeholder: string;
  options: PickOption[];
  /** What a component of the reader's own starts as, e.g. "Part of wages". */
  ownHint: string;
  onPick: (choice: { option?: PickOption; name: string }) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);

  const q = query.trim().toLowerCase();
  const shown = options.filter((o) => !q || o.label.toLowerCase().includes(q) || o.hint?.toLowerCase().includes(q));
  const own = q && !options.some((o) => o.label.toLowerCase() === q) ? query.trim() : "";
  const items: { option?: PickOption; name: string }[] = [...shown.map((o) => ({ option: o, name: o.label })), ...(own ? [{ name: own }] : [])];
  const current = Math.min(active, Math.max(items.length - 1, 0));

  useEffect(() => {
    if (!open) return;
    // Phones: no keyboard over the list until the reader taps the box.
    if (!window.matchMedia("(pointer: coarse)").matches) field.current?.focus();
    const away = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const close = (focusButton = true) => {
    setOpen(false);
    setQuery("");
    setActive(0);
    if (focusButton) toggle.current?.focus();
  };
  const choose = (item: { option?: PickOption; name: string }) => {
    onPick(item);
    close(false);
  };

  let lastGroup: string | undefined;
  return (
    <div className="ctc-adder" ref={root}>
      <button ref={toggle} type="button" className="ctc-add" aria-expanded={open} aria-controls={`${id}-pick`} onClick={() => (open ? close() : setOpen(true))}>
        <span aria-hidden="true">+</span> {button}
      </button>
      {open && (
        <div className="ctc-pick" id={`${id}-pick`}>
          <input
            ref={field}
            className="ctc-pick-field"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={items.length ? `${id}-o${current}` : undefined}
            aria-autocomplete="list"
            aria-label={placeholder}
            placeholder={placeholder}
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((current + 1) % Math.max(items.length, 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((current - 1 + items.length) % Math.max(items.length, 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                if (items[current]) choose(items[current]);
              } else if (e.key === "Escape") {
                e.preventDefault();
                close();
              }
            }}
          />
          <ul className="ctc-pick-list" id={`${id}-list`} role="listbox" aria-label={button}>
            {items.map((item, i) => {
              const heading = item.option?.group !== lastGroup && item.option?.group ? item.option.group : undefined;
              lastGroup = item.option?.group;
              return (
                <li key={item.option?.id ?? "own"} role="presentation">
                  {heading && (
                    <span className="ctc-pick-group" aria-hidden="true">
                      {heading}
                    </span>
                  )}
                  <div
                    id={`${id}-o${i}`}
                    role="option"
                    aria-selected={i === current}
                    className="ctc-pick-option"
                    onPointerEnter={() => setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(item)}
                  >
                    <span>{item.option ? item.name : <>Add &ldquo;{item.name}&rdquo;</>}</span>
                    <small>{item.option ? item.option.hint : ownHint}</small>
                  </div>
                </li>
              );
            })}
            {items.length === 0 && <li className="ctc-pick-empty">Type a name to add your own</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
