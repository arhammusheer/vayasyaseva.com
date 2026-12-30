// Check C7 (PLAN §7.3): the business phone stays off the jobs pages.
//
//   pnpm phone:check                       -> http://localhost:3000 (after pnpm build && pnpm start)
//   pnpm phone:check https://www.vayasyaseva.com
//
// Also run by `pnpm seo:check`, which CI runs after the build.
//
// Fails when
// - a jobs page (/jobs/** in every locale), the privacy notice or terms
//   (every jobs form and footer links them), or the jobs 404 (an unknown
//   URL under /jobs, in each jobs language), has a tel: link, the phone
//   digits in any spacing, or a JSON-LD "telephone". Location, wage and
//   guide pages show the phone (owner decision, 29 Nov 2026);
// - a script those pages load carries the phone digits;
// - llms.txt or llms-full.txt carries the phone (agents were handing it to
//   job seekers);
// - the jobs routes of the OpenAPI spec, or the schemas they use, carry it;
// - any page other than a job opening (/jobs/open/, docs/job-postings.md)
//   has JobPosting markup, or an opening's page has more than one;
// - the WhatsApp number shows at all (digits, tel: or wa.me): it sends the
//   acknowledgements and takes replies only (src/content/whatsapp-number.ts).
//
// The one exception: tel: links to the hiring lines a jobs hub shows to
// poster and handbill visitors (src/content/jobs-call-lines.ts, owner 11 Dec
// 2026). Any other tel: link on these pages still fails.
import { fileURLToPath } from "node:url";

const SITE = "https://www.vayasyaseva.com";
const LOCALE_SEGMENT = /^\/(en-in|hi-in|hi-latn-in|pa-in|kn-in)(?=\/|$)/;

/** Neutral paths of the pages job seekers use (no business phone). */
const PHONE_FREE = [/^\/jobs(\/|$)/, /^\/privacy$/, /^\/terms$/];
/** A URL under /jobs that is no page, in every jobs language: each answers the jobs 404. */
const JOBS_404_PROBES = ["en-in", "hi-in", "hi-latn-in", "pa-in", "kn-in"].map((segment) => `/${segment}/jobs/c7-no-such-role`);

const { businessPhone, enquiryWhatsApp } = await import("../src/content/business-contact.ts");
const { WHATSAPP_NUMBER } = await import("../src/content/whatsapp-number.ts");
const { CALL_DESKS } = await import("../src/content/jobs-call-lines.ts");
const HIRING_LINES = new Set(CALL_DESKS.flatMap((d) => d.lines));

/** Ten digits with any spacing or punctuation between them: 80-6558-8000, 80 6558 8000, 8065588000. */
const spaced = (digits) => new RegExp(digits.split("").join("[\\s\\u00a0().\\-]*"));
const digitsPattern = new RegExp([businessPhone.digits, enquiryWhatsApp.slice(-10)].map((d) => spaced(d).source).join("|"));
/** The WhatsApp number, in any spacing (a wa.me link carries the digits too). */
const whatsappPattern = spaced(WHATSAPP_NUMBER.slice(-10));

const neutralPath = (path) => path.replace(LOCALE_SEGMENT, "") || "/";
export const isPhoneFree = (path) => PHONE_FREE.some((re) => re.test(neutralPath(path)));

function hasKey(value, key) {
  if (Array.isArray(value)) return value.some((v) => hasKey(v, key));
  if (value && typeof value === "object") {
    return Object.entries(value).some(([k, v]) => k === key || hasKey(v, key));
  }
  return false;
}

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
    try {
      return [JSON.parse(json)];
    } catch {
      return [];
    }
  });
}

/** Where a phone shows up in a text, if anywhere. */
export function phoneIn(text, { tel = true } = {}) {
  const found = [];
  // tel: links other than the hiring lines (tel:+91 and ten digits).
  const tels = [...text.matchAll(/\btel:([+\d][\d\s().-]*)/gi)].map(([, n]) => n.replace(/\D/g, "").slice(-10));
  if (tel && (tels.some((n) => !HIRING_LINES.has(n)) || /href=["']?tel:(?![+\d])/i.test(text))) found.push("tel: link");
  if (digitsPattern.test(text)) found.push("phone digits");
  if (whatsappPattern.test(text)) found.push("WhatsApp number");
  return found;
}

/** Collect every $ref a JSON value points to (local refs only). */
function refsIn(value, out = new Set()) {
  if (Array.isArray(value)) value.forEach((v) => refsIn(v, out));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "$ref" && typeof v === "string" && v.startsWith("#/")) out.add(v);
      else refsIn(v, out);
    }
  }
  return out;
}

/**
 * Run C7 against a running site.
 * @param {string} base  e.g. http://localhost:3000
 * @param {string[]} urls  absolute sitemap URLs (https://www.vayasyaseva.com/...)
 * @returns {Promise<string[]>} errors, as "path: message"
 */
export async function checkJobsPhone(base, urls) {
  const errors = [];
  const fail = (where, message) => errors.push(`${where}: ${message} (C7)`);
  const get = async (path) => {
    const res = await fetch(`${base}${path}`, { redirect: "manual" });
    return { status: res.status, body: await res.text() };
  };

  const paths = urls.filter((u) => u.startsWith(SITE)).map((u) => u.slice(SITE.length) || "/");
  // Neutral URLs are redirects (seo-check checks them) since the jobs pages' language picker went, 29 Nov 2026.
  const phoneFreePages = paths.filter(isPhoneFree);
  if (!paths.some(isPhoneFree)) fail("/sitemap.xml", "no jobs pages found to check");

  const scripts = new Set();
  // The jobs 404 in each jobs language (src/proxy.ts): a job seeker who
  // mistypes a jobs URL lands there, so it must answer 404 phone-free too.
  await Promise.all(
    JOBS_404_PROBES.map(async (path) => {
      const { status, body } = await get(path);
      if (status !== 404) return fail(path, `status ${status}, expected the jobs 404`);
      for (const where of phoneIn(body)) fail(path, `${where} on the jobs 404`);
      if (jsonLdBlocks(body).some((block) => hasKey(block, "telephone"))) fail(path, 'JSON-LD "telephone" on the jobs 404');
      for (const [, src] of body.matchAll(/<script[^>]+src="(\/_next\/static\/[^"]+)"/g)) scripts.add(src);
    }),
  );
  await Promise.all(
    phoneFreePages.map(async (path) => {
      const { status, body } = await get(path);
      if (status !== 200) return fail(path, `status ${status}`);
      for (const where of phoneIn(body)) fail(path, `${where} on a jobs or legal page`);
      if (jsonLdBlocks(body).some((block) => hasKey(block, "telephone"))) fail(path, 'JSON-LD "telephone" on a jobs or legal page');
      for (const [, src] of body.matchAll(/<script[^>]+src="(\/_next\/static\/[^"]+)"/g)) scripts.add(src);
    }),
  );

  // Code the jobs pages load: no phone digits ("tel:" can appear in generic link handling).
  await Promise.all(
    [...scripts].map(async (src) => {
      const { status, body } = await get(src);
      if (status === 200 && phoneIn(body, { tel: false }).length) fail(src, "phone digits in a script loaded by jobs pages");
    }),
  );

  // JobPosting markup only on a real opening's page, once (docs/job-postings.md).
  const isOpening = (path) => /^\/[a-z-]+\/jobs\/open\/[a-z0-9-]+$/.test(path);
  await Promise.all(
    paths.map(async (path) => {
      const { status, body } = await get(path);
      if (status !== 200) return;
      const postings = jsonLdBlocks(body).filter((block) => JSON.stringify(block).includes('"JobPosting"')).length;
      if (postings && !isOpening(path)) fail(path, "JobPosting markup outside /jobs/open/");
      if (postings > 1) fail(path, "more than one JobPosting");
    }),
  );

  for (const file of ["/llms.txt", "/llms-full.txt"]) {
    const { status, body } = await get(file);
    if (status !== 200) fail(file, `status ${status}`);
    for (const where of phoneIn(body)) fail(file, where);
  }

  const openapi = await get("/openapi/v1.json");
  if (openapi.status !== 200) fail("/openapi/v1.json", `status ${openapi.status}`);
  else {
    const spec = JSON.parse(openapi.body);
    const jobRoutes = Object.entries(spec.paths ?? {}).filter(([route]) => /\/jobs(\/|$)/.test(route));
    if (!jobRoutes.length) fail("/openapi/v1.json", "no jobs routes found to check");
    // The routes and every schema they reach.
    const seen = new Set();
    const queue = [...refsIn(Object.fromEntries(jobRoutes))];
    const parts = [JSON.stringify(Object.fromEntries(jobRoutes))];
    while (queue.length) {
      const ref = queue.pop();
      if (seen.has(ref)) continue;
      seen.add(ref);
      const target = ref
        .slice(2)
        .split("/")
        .reduce((node, key) => node?.[key.replace(/~1/g, "/").replace(/~0/g, "~")], spec);
      parts.push(JSON.stringify(target ?? null));
      queue.push(...refsIn(target));
    }
    for (const where of phoneIn(parts.join("\n"))) fail("/openapi/v1.json (jobs routes)", where);
  }

  return errors;
}

// Standalone: read the sitemap, then check.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
  const sitemap = await fetch(`${base}/sitemap.xml`);
  if (sitemap.status !== 200) {
    console.error(`sitemap.xml: status ${sitemap.status}`);
    process.exit(1);
  }
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  // The open jobs' own sitemap (docs/job-postings.md): their pages are jobs pages too.
  const jobs = await fetch(`${base}/sitemap-jobs.xml`);
  const urls = [...new Set([...locs(await sitemap.text()), ...(jobs.ok ? locs(await jobs.text()) : [])])];
  const errors = await checkJobsPhone(base, urls);
  if (errors.length) {
    console.error(`Jobs phone check (C7) failed (${errors.length}):\n- ${errors.sort().join("\n- ")}`);
    process.exit(1);
  }
  console.log(`Jobs phone check (C7) passed: ${urls.filter((u) => isPhoneFree(u.slice(SITE.length))).length} jobs and legal URLs, the jobs 404s, llms.txt, llms-full.txt and the OpenAPI jobs routes on ${base}`);
}
