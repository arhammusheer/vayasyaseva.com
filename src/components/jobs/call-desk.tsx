import { ArrowDown, Phone } from "lucide-react";
import { callDeskFor, displayLine, telLine } from "@/content/jobs-call-lines";
import { jobsLocale, type JobsLocale, type Locale } from "@/lib/i18n";

/**
 * The hiring lines, first on a jobs hub for people who scanned a poster or
 * handbill (src/content/jobs-call-lines.ts). On a phone the block is the
 * whole first screen: one short line, the three numbers (the first a gold
 * button, so there is one obvious tap), and "or fill the form" at the
 * bottom, which scrolls down to the form. No other words (owner, 11 Dec
 * 2026: numbers first, nothing around them).
 *
 * Rendered for everyone, shown only when the session came from that print
 * campaign: the boot script sets <html data-call-desk=market> before paint
 * and bootCss hides every other desk, so nothing moves after load.
 * data-nosnippet keeps the numbers out of search snippets.
 */
const COPY: Record<JobsLocale, { team: string; title: string; call: string; next: string; form: string }> = {
  "en-IN": { team: "Hiring team", title: "Call us for a job", call: "Call", next: "No answer? Next one", form: "Or fill the form" },
  "hi-IN": { team: "भर्ती टीम", title: "नौकरी के लिए कॉल करें", call: "कॉल करें", next: "न उठे, तो अगला", form: "या फ़ॉर्म भरें" },
  "hi-Latn-IN": { team: "Bharti team", title: "Naukri ke liye call karein", call: "Call karein", next: "Na uthe, to agla", form: "Ya form bharein" },
  "pa-IN": { team: "ਭਰਤੀ ਟੀਮ", title: "ਨੌਕਰੀ ਲਈ ਕਾਲ ਕਰੋ", call: "ਕਾਲ ਕਰੋ", next: "ਨਾ ਚੁੱਕਿਆ, ਤਾਂ ਅਗਲਾ", form: "ਜਾਂ ਫ਼ਾਰਮ ਭਰੋ" },
  "kn-IN": { team: "ನೇಮಕಾತಿ ತಂಡ", title: "ಕೆಲಸಕ್ಕಾಗಿ ಕರೆ ಮಾಡಿ", call: "ಕರೆ ಮಾಡಿ", next: "ಉತ್ತರ ಇಲ್ಲವೇ? ಮುಂದಿನದು", form: "ಅಥವಾ ಫಾರ್ಮ್ ತುಂಬಿ" },
};

function Line({ digits, label, mark, n, first }: { digits: string; label: string; mark: string; n: number; first?: boolean }) {
  return (
    <a className={first ? "call-line call-line-first" : "call-line"} href={telLine(digits)} data-line={n} aria-label={`${label}: ${displayLine(digits)}`}>
      <span className="call-line-icon" aria-hidden="true">
        <Phone strokeWidth={2.25} />
      </span>
      <span className="call-line-number">{displayLine(digits)}</span>
      <span className="call-line-mark" aria-hidden="true">
        {mark}
      </span>
    </a>
  );
}

/** place: the hub's short name ("हरिद्वार"), so the block reads as the poster's own desk. */
export function CallDesk({ market, place, locale }: { market: string; place: string; locale: Locale }) {
  const desk = callDeskFor(market);
  if (!desk) return null;
  const t = COPY[jobsLocale(locale)];
  const [first, ...rest] = desk.lines;
  return (
    <aside className="call-desk" data-m={market} data-nosnippet aria-label={t.title}>
      <div className="call-desk-lines">
        <p className="call-desk-kicker">
          <span>
            {place} · {t.team}
          </span>
        </p>
        <p className="call-desk-title">{t.title}</p>
        <Line digits={first} label={t.call} mark={t.call} n={1} first />
        {rest.length > 0 && (
          <p className="call-desk-next">
            {t.next}
            <ArrowDown aria-hidden="true" />
          </p>
        )}
        {rest.map((line, i) => (
          <Line key={line} digits={line} label={t.call} mark={String(i + 2)} n={i + 2} />
        ))}
      </div>
      <a className="call-desk-form" href="#jobs-heading">
        {t.form}
        <ArrowDown aria-hidden="true" />
      </a>
    </aside>
  );
}
