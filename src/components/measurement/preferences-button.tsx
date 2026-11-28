"use client";

import { gaId } from "@/lib/measurement/config";
import { openPreferences } from "@/lib/measurement/store";

/** The footer's "Privacy choices": opens the consent banner again. */
export function AnalyticsPreferencesButton() {
  if (!gaId) return null;
  return (
    <button
      type="button"
      className="inline-flex min-h-6 items-center transition-colors hover:text-gold-500"
      onClick={openPreferences}
    >
      Privacy choices
    </button>
  );
}
