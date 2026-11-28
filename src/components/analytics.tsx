"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { pageLocale } from "@/components/analytics-tracker";
import { ConsentBanner } from "@/components/measurement/consent-banner";
import { ConsentTags } from "@/components/measurement/consent-tags";
import { setSession } from "@/lib/measurement/gateway";
import { currentContext } from "@/context/runtime";
import { useConsent } from "@/lib/measurement/react";

export { AnalyticsPreferencesButton } from "@/components/measurement/preferences-button";

/**
 * Consent and measurement for a page (src/lib/measurement): the tags, each
 * gated by its purpose, and the banner. Mounted by the layouts only when a
 * GA4 id is set.
 */
export function Analytics({ gaId }: { gaId: string }) {
  const consent = useConsent();
  const pathname = usePathname();
  const locale = pageLocale(pathname);
  const consentState = consent === "loading" ? null : (consent ?? "none");

  // Umami session data, so any report can be filtered by language, consent
  // (none = the prompt was shown and not answered) and the visitor context's
  // holdout (src/context: 10% of sessions get no inferred market). Campaign
  // tags are not repeated here: Umami reads them from the page URL.
  useEffect(() => {
    if (!consentState) return;
    const ctx = currentContext();
    setSession({ locale, consent: consentState, ...(ctx ? { holdout: ctx.holdout ? "yes" : "no" } : {}) });
  }, [consentState, locale]);

  return (
    <>
      <ConsentTags gaId={gaId} />
      <ConsentBanner consent={consent} locale={locale} />
    </>
  );
}
