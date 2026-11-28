"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TURNSTILE_SCRIPT_URL, TURNSTILE_SITE_KEY } from "./turnstile";

/**
 * Cloudflare accepts a token for 300 seconds. One older than this is treated
 * as gone: a phone that slept in the background may not have fired the
 * expiry callback yet, and the server would refuse it.
 */
const TOKEN_MAX_AGE_MS = 270_000;
/** Before loading the script a second time after a failed load (a dropped connection). */
const SCRIPT_RETRY_MS = 3_000;

/**
 * Own the widget with its DOM container, including replacement forms.
 * `challenged`: Turnstile asked the visitor to interact, reported on the
 * form's submit and error events rather than as an event of its own.
 *
 * `waitForToken` lets a form that is sent before the check has finished
 * (slow networks, a token being refreshed, a challenge waiting for a tap)
 * carry on as soon as a token arrives, instead of failing and asking the
 * person to press Send again. The check itself is unchanged.
 */
export function useTurnstile(action: string, form: string, language = "en") {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [widget, setWidget] = useState<string | null>(null);
  const [challenged, setChallenged] = useState(false);
  // For the async waiters: the current token and when it came, and who is waiting.
  const latest = useRef<{ value: string; at: number } | null>(null);
  const waiters = useRef(new Set<(value: string) => void>());
  const widgetRef = useRef<string | null>(null);
  const challengedRef = useRef(false);
  const retried = useRef(false);
  const onReady = useCallback(() => setReady(true), []);

  /**
   * The script failed to load (a dropped connection on a phone): load it
   * once more, a few seconds later. A second failure leaves the form's
   * verification message to say so.
   */
  const onError = useCallback(() => {
    if (retried.current || typeof document === "undefined") return;
    retried.current = true;
    window.setTimeout(() => {
      if (window.turnstile) return setReady(true);
      const script = document.createElement("script");
      script.src = TURNSTILE_SCRIPT_URL;
      script.async = true;
      script.onload = () => setReady(true);
      document.head.appendChild(script);
    }, SCRIPT_RETRY_MS);
  }, []);

  useEffect(() => {
    if (!box || !ready || !window.turnstile) return;
    let active = true;
    const clear = () => {
      latest.current = null;
      setToken(null);
    };
    const id = window.turnstile.render(box, {
      sitekey: TURNSTILE_SITE_KEY, action, language, appearance: "interaction-only",
      callback: (value: string) => {
        if (!active) return;
        latest.current = { value, at: Date.now() };
        setToken(value);
        for (const resolve of waiters.current) resolve(value);
        waiters.current.clear();
      },
      "expired-callback": () => { if (active) clear(); },
      "error-callback": () => { if (active) clear(); },
      "before-interactive-callback": () => {
        if (!active) return;
        challengedRef.current = true;
        setChallenged(true);
      },
    });
    widgetRef.current = id;
    // The public reset handler uses state so callers never read refs during render.
    setWidget(id);
    return () => {
      active = false;
      window.turnstile?.remove(id);
      widgetRef.current = null;
      latest.current = null;
      setWidget(null);
      setToken(null);
    };
  }, [box, ready, action, form, language]);

  const reset = useCallback(() => {
    latest.current = null;
    setToken(null);
    if (widget) window.turnstile?.reset(widget);
  }, [widget]);

  /** A token the server will still accept, or null; an old one is dropped and a new one asked for. */
  const fresh = useCallback((): string | null => {
    const current = latest.current;
    if (current && Date.now() - current.at < TOKEN_MAX_AGE_MS) return current.value;
    if (current) {
      latest.current = null;
      setToken(null);
      if (widgetRef.current) window.turnstile?.reset(widgetRef.current);
    }
    return null;
  }, []);

  /** Resolves with a fresh token as soon as there is one, or null after `ms`. */
  const waitForToken = useCallback(
    (ms: number) =>
      new Promise<string | null>((resolve) => {
        const now = fresh();
        if (now) return resolve(now);
        const done = (value: string | null) => {
          window.clearTimeout(timer);
          waiters.current.delete(done);
          resolve(value);
        };
        const timer = window.setTimeout(() => done(null), ms);
        waiters.current.add(done);
      }),
    [fresh],
  );

  /** Whether the check has asked for a tap, read at call time (for code that awaits). */
  const isChallenged = useCallback(() => challengedRef.current, []);

  return { box: setBox, onReady, onError, token, reset, fresh, waitForToken, isChallenged, interactive: challenged, challenged: challenged ? ("yes" as const) : ("no" as const) };
}
