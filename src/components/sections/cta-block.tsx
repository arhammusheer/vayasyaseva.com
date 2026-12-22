import Link from "@/components/i18n/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { businessPhone, businessPhoneHref } from "@/content/business-contact";
import type { Locale } from "@/lib/i18n";

type BandCopy = { heading: [string, string]; aria: string; link: string };

/**
 * The closing band: one line of type across the page, with the button and
 * the phone right under it (owner, 22 Dec 2026: a button alone at the far
 * right looked lost). The ask (roles, headcount, shifts) is in the home
 * hero, and the reply time on /contact. Hindi and Hinglish are drafts for
 * native review.
 */
const copy = {
  "en-IN": {
    heading: ["Need workers", "on your site?"],
    aria: "Request manpower from Vayasya Seva",
    link: "Request manpower",
  },
  "hi-IN": {
    heading: ["अपनी साइट पर", "कामगार चाहिए?"],
    aria: "Vayasya Seva से कामगार माँगें",
    link: "कामगार माँगें",
  },
  "hi-Latn-IN": {
    heading: ["Apni site par", "workers chahiye?"],
    aria: "Vayasya Seva se workers maangein",
    link: "Workers maangein",
  },
  "kn-IN": {
    heading: ["ನಿಮ್ಮ ಸೈಟ್‌ಗೆ", "ಕೆಲಸಗಾರರು ಬೇಕೇ?"],
    aria: "Vayasya Seva ನಿಂದ ಕೆಲಸಗಾರರು ಬೇಕು",
    link: "ಕೆಲಸಗಾರರು ಬೇಕು",
  },
  "te-IN": {
    heading: ["మీ సైట్‌కి", "వర్కర్లు కావాలా?"],
    aria: "Vayasya Seva నుండి వర్కర్ల కోసం అడగండి",
    link: "వర్కర్ల కోసం అడగండి",
  },
  "pa-IN": {
    heading: ["ਆਪਣੀ ਸਾਈਟ 'ਤੇ", "ਕਾਮੇ ਚਾਹੀਦੇ ਹਨ?"],
    aria: "Vayasya Seva ਤੋਂ ਕਾਮੇ ਮੰਗੋ",
    link: "ਕਾਮੇ ਮੰਗੋ",
  },
} satisfies Record<Locale, BandCopy>;

/** The Setu product page: its next step is a Setu conversation, not a crew. */
const setuCopy: BandCopy = {
  heading: ["Want to see", "Setu at work?"],
  aria: "Ask Vayasya Seva about Setu",
  link: "Ask about Setu",
};

/** The PF and ESI consultants page: its reader wants compliance help, not workers. */
const complianceCopy: BandCopy = {
  heading: ["PF or ESI dues", "pending?"],
  aria: "Get compliance help from Vayasya Seva",
  link: "Get compliance help",
};

/**
 * `href` lets a location page keep its prefill, e.g. "/contact#location=peenya".
 * `variant="setu"` swaps the crew request for the Setu enquiry, and
 * `variant="compliance"` for compliance help (both English only).
 */
export function CtaBlock({
  locale = "en-IN",
  href = "/contact",
  variant = "crew",
}: { locale?: Locale; href?: string; variant?: "crew" | "setu" | "compliance" }) {
  const t: BandCopy = variant === "setu" ? setuCopy : variant === "compliance" ? complianceCopy : copy[locale];
  return (
    <section className="contact-invitation">
      <div className="site-shell invitation-inner">
        <h2>
          {t.heading[0]} <br />
          {t.heading[1]}
        </h2>
        <div className="invitation-actions">
          <Link href={href} className="band-button" aria-label={t.aria}>
            <span>{t.link}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
          {/* Buyers call before they fill a form; hidden from a visitor the
              context reads as a job seeker (src/context/css.ts). */}
          <a href={businessPhoneHref} className="band-phone ctx-aud-default">
            <Phone aria-hidden="true" /> {businessPhone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
