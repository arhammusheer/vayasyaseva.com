/**
 * The WhatsApp Business number, +91 78958 50598 (Fast2SMS, co-existence with
 * the Business app). Application acknowledgements go out from it, and the
 * team answers messages there. Messages only, not calls. Shown on the jobs
 * form as a click-to-chat link (owner decision, 29 Nov 2026), so job seekers
 * who can't finish the form can still reach us. The business phone stays off
 * the jobs pages (scripts/check-jobs-phone.mjs, which imports this file
 * without the site's aliases, so it has no imports).
 */
export const WHATSAPP_NUMBER = "917895850598";
export const WHATSAPP_DISPLAY = "+91 78958 50598";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}`;
