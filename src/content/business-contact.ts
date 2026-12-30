/**
 * The business phone line, for businesses hiring workers or services:
 * answered at any hour by our phone assistant (vayasyaseva/vspl-phone-agent),
 * which files each request in Twenty (owner, 30 Dec 2026). It
 * appears on business, location and reference pages (wages, statutory
 * topics, guides), never on a jobs page or the privacy notice and terms the
 * jobs forms link to (owner decision, 29 Nov 2026).
 *
 * Jobs and legal code cannot import this file (ESLint no-restricted-imports
 * in eslint.config.mjs), and the shared header and footer receive the phone
 * as a prop from the layouts that show it. After a build, `pnpm phone:check`
 * (also run by `pnpm seo:check`) fails if the number reaches a jobs page,
 * the legal pages, llms.txt or the jobs routes in the OpenAPI spec.
 *
 * Keep this file free of imports: scripts/check-jobs-phone.mjs reads it
 * directly with Node.
 */
export const businessPhone = {
  /** As shown on the page. */
  display: "080-6558-8000",
  /** For tel: links and JSON-LD. */
  e164: "+918065588000",
  /** The ten digits, for checks that look for the number in any spacing. */
  digits: "8065588000",
} as const;

export const businessPhoneHref = `tel:${businessPhone.e164}`;

/** WhatsApp for enquiries, on a mobile our team answers: the phone line above has no WhatsApp. The contact page only. */
export const enquiryWhatsApp = "917292014101";
