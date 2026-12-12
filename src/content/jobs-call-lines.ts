/**
 * The hiring lines printed material and the market's Search ads send job
 * seekers to (owner, 11 Dec 2026; ads 12 Dec 2026): posters and handbills
 * scan to a jobs hub, almost always on a phone,
 * and the first thing that page shows is these numbers, in this order, each
 * one tap from the dialler (order revised 12 Dec 2026). Staff mobiles, not the business line
 * (business-contact.ts), so no names on the page.
 *
 * The block shows only in a session that a campaign listed here started
 * (src/context/boot.ts sets <html data-call-desk>); every other visitor
 * gets the hub as before, form first. `pnpm phone:check` allows tel: links
 * to these numbers on jobs pages and still fails on the business phone and
 * the WhatsApp number.
 *
 * Keep this file free of imports: scripts/check-jobs-phone.mjs reads it
 * directly with Node.
 */
export interface CallDesk {
  /** The jobs hub (market id) that shows the block. */
  market: string;
  /** utm_campaign values of the printed material and ads that land there. */
  campaigns: readonly string[];
  /** Ten-digit Indian mobiles, first choice first. */
  lines: readonly string[];
}

export const CALL_DESKS: readonly CallDesk[] = [
  {
    market: "haridwar",
    campaigns: ["haridwar_naukri", "jobs_haridwar"],
    lines: ["8860574517", "8869020388", "9045512778"],
  },
];

export const callDeskFor = (market: string) => CALL_DESKS.find((d) => d.market === market);

/** 88605 74517: how people read a mobile number aloud. */
export const displayLine = (digits: string) => `${digits.slice(0, 5)} ${digits.slice(5)}`;
export const telLine = (digits: string) => `tel:+91${digits}`;
