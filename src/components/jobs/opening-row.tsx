import { ArrowRight } from "lucide-react";

/**
 * One job in a list (owner, 1 Dec 2026, after an independent review): the
 * title with a plain arrow (↗ read as "leaves the site"), then the pay first
 * and heavier with its basis after it, then the place. The last day to apply
 * is on the job's own page, not repeated on every row.
 */
export function OpeningRowContent({ title, pay, place }: { title: string; pay: { figure: string; basis: string } | null; place: string }) {
  return (
    <>
      <span className="open-now-title">
        {title} <ArrowRight size={18} aria-hidden="true" />
      </span>
      <span className="open-now-meta">
        {pay && (
          <span className="open-now-pay">
            <strong>{pay.figure}</strong>, {pay.basis}
          </span>
        )}
        <span className="open-now-place">{place}</span>
      </span>
    </>
  );
}
