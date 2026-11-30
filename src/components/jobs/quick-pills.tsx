"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Answers as large buttons: a radio group, or toggles when `multi`. Each
 * carries a mark that says how it is picked before anyone taps (owner, 1 Dec
 * 2026: people did not see the options as choices): an empty circle that
 * fills for one answer, an empty box that ticks for several.
 */
export function Pills({
  options,
  labels,
  selected,
  onPick,
  labelledBy,
  multi = false,
  small = false,
  disabled = false,
}: {
  options: readonly string[];
  labels: Record<string, string>;
  selected: (value: string) => boolean;
  onPick: (value: string) => void;
  labelledBy: string;
  multi?: boolean;
  small?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className={cn("quick-pills", small && "is-small")} role={multi ? "group" : "radiogroup"} aria-labelledby={labelledBy}>
      {options.map((value) => (
        <button
          key={value}
          type="button"
          disabled={disabled}
          role={multi ? undefined : "radio"}
          aria-checked={multi ? undefined : selected(value)}
          aria-pressed={multi ? selected(value) : undefined}
          className={cn("quick-pill", selected(value) && "is-selected")}
          onClick={() => onPick(value)}
        >
          <span className={cn("quick-pill-mark", multi ? "is-box" : "is-dot")} aria-hidden="true">
            {multi && selected(value) && <Check size={14} strokeWidth={3} />}
          </span>
          {labels[value] ?? value}
        </button>
      ))}
    </div>
  );
}
