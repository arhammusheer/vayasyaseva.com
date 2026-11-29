/**
 * The privacy notice's §3 table (/privacy#analytics), built from the purpose
 * registry so the notice and the code can't drift apart. Layer 1 (pure).
 * src/content/privacy.ts exports it as analyticsSummary.
 */
import { PURPOSES } from "./purposes";

export type NoticeTableRow = { what: string; gets: string };

/** One row per purpose with a table row, in registry order. */
export function noticeRows(): NoticeTableRow[] {
  return PURPOSES.flatMap((p) => (p.notice.row ? [{ what: p.notice.row.what, gets: p.notice.row.gets }] : []));
}
