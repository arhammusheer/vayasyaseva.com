/**
 * Marks a not-found page, so AnalyticsTracker records its page view as
 * /_404/<requested path> (a plain slug only, else /_404/other). No event:
 * Umami's own referrer and journey reports say where the visitor came from.
 */
export function NotFoundMark() {
  return <span hidden data-not-found="" />;
}
