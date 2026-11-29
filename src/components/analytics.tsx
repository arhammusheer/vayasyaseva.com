"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { pageLocale } from "@/components/analytics-tracker";
import { MeasurementTags } from "@/components/measurement/tags";
import { setSession } from "@/lib/measurement/gateway";
import { currentContext } from "@/context/runtime";

/**
 * Measurement for a page (src/lib/measurement): every tag, on every visit.
 * Mounted by the layouts only when a GA4 id is set.
 */
export function Analytics({ gaId }: { gaId: string }) {
  const pathname = usePathname();
  const locale = pageLocale(pathname);

  // Umami session data, so any report can be filtered by language and the
  // visitor context's holdout (src/context: 10% of sessions get no inferred
  // market). Campaign tags are not repeated here: Umami reads them from the
  // page URL.
  useEffect(() => {
    const ctx = currentContext();
    setSession({ locale, ...(ctx ? { holdout: ctx.holdout ? "yes" : "no" } : {}) });
  }, [locale]);

  return <MeasurementTags gaId={gaId} />;
}
