"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { usePhone } from "@/lib/use-phone";

/**
 * A section that is one tappable row on a phone and plain on wider screens
 * (/jobs, owner 1 Dec 2026: on a phone the page leads with the jobs; the
 * places and kinds of work wait behind a row each). Open in the server HTML,
 * so every link is there for search engines and without JavaScript; a phone
 * closes it on load. Wider screens never show the summary row.
 */
export function PhoneFold({ summary, children }: { summary: string; children: ReactNode }) {
  // Closed on a phone until tapped; open everywhere else (and in the server HTML).
  const phone = usePhone();
  const [toggled, setToggled] = useState<boolean | null>(null);
  const open = toggled ?? !phone;
  return (
    <details
      className="phone-fold"
      open={open}
      onToggle={(e) => {
        if (e.currentTarget.open !== open) setToggled(e.currentTarget.open);
      }}
    >
      <summary className="phone-fold-summary">
        {summary} <ChevronDown size={22} aria-hidden="true" />
      </summary>
      {children}
    </details>
  );
}
