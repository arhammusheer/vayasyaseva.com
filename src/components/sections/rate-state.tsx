"use client";
import { ChevronDown } from "lucide-react";
import { noteRateState } from "@/context/runtime";
import { useVisitorContext } from "@/context/use-context";

/**
 * The state the manday rate is worked out for. The name on show is one of
 * the .ctx-rate candidates, so it is right before paint; the select lies
 * over it and changes the state for the rest of the visit.
 */
export function RateState({ states, fixed }: { states: { region: string; name: string }[]; fixed: string }) {
  const region = useVisitorContext()?.region.rate ?? fixed;
  return (
    <div className="rate-state">
      <span className="ctx-rate" aria-hidden="true">
        {states.map((s) => (
          <span key={s.region} data-r={s.region} data-fixed={s.region === fixed ? "" : undefined}>
            {s.name}
          </span>
        ))}
      </span>
      <ChevronDown size={20} aria-hidden="true" />
      <select aria-label="State for the manday rate" value={region} onChange={(e) => noteRateState(e.target.value)}>
        {states.map((s) => (
          <option key={s.region} value={s.region}>
            {s.name}
          </option>
        ))}
      </select>
    </div>
  );
}
