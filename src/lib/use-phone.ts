"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(max-width: 640px)";
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/** Whether the screen is phone-sized (the CSS breakpoint for phones). False on the server, so the HTML is the wide version. */
export function usePhone(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
