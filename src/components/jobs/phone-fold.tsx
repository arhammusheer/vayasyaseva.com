"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * A section that is one tappable row on a phone and plain on wider screens
 * (/jobs, owner 1 Dec 2026: on a phone the page leads with the jobs; the
 * places and kinds of work wait behind a row each). Every link is in the
 * server HTML, for search engines.
 *
 * CSS alone decides what shows before a tap (globals.css, .phone-fold): on a
 * phone the body is hidden until the row is opened, on wider screens the row
 * is hidden and the body always shows. The HTML is the same for both, so
 * nothing opens or closes on load. It used to be a <details> that a phone
 * closed after hydration, which moved the footer: Lighthouse mobile CLS
 * 0.318 on /jobs (benchmark, 21 Dec 2026).
 */
export function PhoneFold({ summary, children }: { summary: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const body = useId();
  return (
    <div className="phone-fold" data-open={open || undefined}>
      <button type="button" className="phone-fold-summary" aria-expanded={open} aria-controls={body} onClick={() => setOpen((o) => !o)}>
        {summary} <ChevronDown size={22} aria-hidden="true" />
      </button>
      <div id={body} className="phone-fold-body">
        {children}
      </div>
    </div>
  );
}
