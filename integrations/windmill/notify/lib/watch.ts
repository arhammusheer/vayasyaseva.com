/**
 * Emails to people outside the company who follow a watch (the pages in
 * scripts/wage-monitor/watches.json). The daily monitor sends one
 * watch.source_changed event; dispatch turns it into this email instead of
 * the hub's plain internal one, and sends it to the watch's own recipients.
 *
 * Who gets it is the Windmill variable f/notify/watch_recipients, kept out of
 * this public repo and never taken from the event:
 *   { "<watch id>": { "to": ["…"], "cc": ["…"] } }
 */
import type { NotifyEvent } from "./event.ts";
import type { EmailMessage } from "./render.ts";

export const WATCH_EVENT = "watch.source_changed";
export const isWatchEvent = (event: Pick<NotifyEvent, "type">) => event.type === WATCH_EVENT;

const WATCH_FROM = "Vayasya Seva <alerts@notify.vayasyaseva.com>";
const WATCH_REPLY_TO = "help@vayasyaseva.com";
const SITE = "https://www.vayasyaseva.com";
const MARK = `${SITE}/brand/email/vayasya-seva-mark-96.png`;

export interface WatchItem {
  page: string;
  kind: "new" | "updated";
  title: string;
  date: string | null;
  size: string | null;
  url: string;
  highlight: boolean;
}

export interface WatchChange {
  watch: string;
  name: string;
  items: WatchItem[];
  /** Changes left out of `items` for length. */
  more: number;
  pages: { id: string; name: string; url: string }[];
}

export interface WatchRecipients {
  to: string[];
  cc: string[];
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
const httpsUrl = (v: unknown) => (typeof v === "string" && /^https:\/\/[^\s"<>]+$/.test(v) ? v : null);

/** The event's body, checked; null when it is not a watch change that can be shown. */
export function parseWatchChange(body: string | undefined): WatchChange | null {
  let raw: unknown;
  try {
    raw = JSON.parse(body ?? "");
  } catch {
    return null;
  }
  if (!isRecord(raw) || !text(raw.watch) || !text(raw.name) || !Array.isArray(raw.items) || !Array.isArray(raw.pages)) return null;
  const items = raw.items.flatMap((i): WatchItem[] => {
    const title = isRecord(i) ? text(i.title) : null;
    const url = isRecord(i) ? httpsUrl(i.url) : null;
    if (!isRecord(i) || !title || !url) return [];
    return [{ page: text(i.page) ?? "", kind: i.kind === "updated" ? "updated" : "new", title, date: text(i.date), size: text(i.size), url, highlight: i.highlight === true }];
  });
  const pages = raw.pages.flatMap((p) => {
    const name = isRecord(p) ? text(p.name) : null;
    const url = isRecord(p) ? httpsUrl(p.url) : null;
    return isRecord(p) && name && url ? [{ id: text(p.id) ?? "", name, url }] : [];
  });
  if (!items.length) return null;
  return { watch: text(raw.watch)!, name: text(raw.name)!, items, more: typeof raw.more === "number" && raw.more > 0 ? raw.more : 0, pages };
}

const ADDRESS = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

/** f/notify/watch_recipients by watch id; throws on anything it cannot read, so a typo is not a silent stop. */
export function parseWatchRecipients(value: string | null | undefined): Record<string, WatchRecipients> {
  if (!value?.trim()) return {};
  let raw: unknown;
  try {
    raw = JSON.parse(value);
  } catch {
    throw new Error("watch_recipients is not valid JSON");
  }
  if (!isRecord(raw)) throw new Error("watch_recipients must be an object by watch id");
  const out: Record<string, WatchRecipients> = {};
  for (const [id, entry] of Object.entries(raw)) {
    const list = (key: "to" | "cc") => {
      const values = isRecord(entry) ? (entry[key] ?? []) : null;
      if (!Array.isArray(values) || values.some((a) => typeof a !== "string" || !ADDRESS.test(a))) throw new Error(`watch_recipients.${id}.${key} must be a list of email addresses`);
      return values as string[];
    };
    const recipients = { to: list("to"), cc: list("cc") };
    if (!recipients.to.length) throw new Error(`watch_recipients.${id}.to is empty`);
    out[id] = recipients;
  }
  return out;
}

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function subjectOf(change: WatchChange): string {
  const calendar = change.items.some((i) => i.page === "calendar");
  const holidays = change.items.filter((i) => i.highlight && i.page !== "calendar").length;
  const others = change.items.length - holidays - change.items.filter((i) => i.page === "calendar").length + change.more;
  const parts = [calendar ? "calendar changed" : "", holidays ? count(holidays, "holiday or vacation notice") : "", others ? count(others, calendar || holidays ? "other notice" : "new notice") : ""].filter(Boolean);
  return `${change.name}: ${parts.join(", ")}`;
}

const detail = (item: WatchItem) => [item.kind === "updated" ? "Updated" : "", item.date ? `Dated ${item.date}` : "", item.size ? `PDF, ${item.size}` : ""].filter(Boolean).join(" · ");

export function renderWatchEmail(change: WatchChange, recipients: WatchRecipients): EmailMessage {
  const subject = subjectOf(change);
  const checked = `We check the ${change.name}'s ${change.pages.map((p) => p.name.replace(/ page$/, "")).join(" and ")} pages every morning. These entries are new or changed since the last check.`;
  const caution = "Titles and dates are as the website lists them. Please read the document before you rely on it.";
  const why = `You get this email because you asked us to watch these pages. To stop it, or to add a page, reply to this email.`;
  const groups = [
    { heading: "Calendar", items: change.items.filter((i) => i.page === "calendar") },
    { heading: "Holidays and vacations", items: change.items.filter((i) => i.page !== "calendar" && i.highlight) },
    { heading: "Other notices", items: change.items.filter((i) => i.page !== "calendar" && !i.highlight) },
  ].filter((g) => g.items.length);
  const more = change.more ? `And ${change.more} more on the website.` : "";

  const plain = [
    subject,
    checked,
    ...groups.map((g) => [g.heading, ...g.items.map((i) => `- ${i.title}\n  ${[detail(i), i.url].filter(Boolean).join("\n  ")}`)].join("\n\n")),
    more,
    change.pages.map((p) => `${p.name}: ${p.url}`).join("\n"),
    caution,
    why,
    `Vayasya Seva Private Limited · ${SITE}`,
  ].filter(Boolean);

  const quiet = "margin:0 0 12px;font-size:14px;line-height:1.5;color:#4B5563";
  // The title opens the document too; the visible link is the short one, so a list of long titles stays easy to read.
  const itemHtml = (i: WatchItem) => {
    const facts = [i.kind === "updated" ? "Updated" : "", i.date ? `Dated ${i.date}` : ""].filter(Boolean).map((f) => `${escapeHtml(f)} · `).join("");
    const url = escapeHtml(i.url);
    return `<p style="margin:0 0 18px"><a href="${url}" style="color:#111111;text-decoration:none">${escapeHtml(i.title)}</a><br><span style="font-size:14px;color:#4B5563">${facts}<a href="${url}" style="color:#8F6818">Open PDF</a>${i.size ? ` (${escapeHtml(i.size)})` : ""}</span></p>`;
  };
  const html =
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(subject)}</title></head>` +
    `<body style="margin:0;padding:0;background:#FFFFFF;color:#111111;font-family:Hind,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:16px;line-height:1.5">` +
    `<div style="max-width:600px;margin:0 auto;padding:28px 20px">` +
    `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 28px"><tr><td style="padding:0 10px 0 0"><img src="${MARK}" width="36" height="36" alt="" style="display:block"></td><td style="font-size:18px;font-weight:600">Vayasya Seva</td></tr></table>` +
    `<h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;font-weight:600">${escapeHtml(subject)}</h1>` +
    `<p style="margin:0 0 28px;color:#4B5563">${escapeHtml(checked)}</p>` +
    groups.map((g) => `<h2 style="margin:0 0 12px;font-size:16px;line-height:1.4;font-weight:600;color:#111111">${escapeHtml(g.heading)}</h2>${g.items.map(itemHtml).join("")}<div style="height:12px"></div>`).join("") +
    (more ? `<p style="margin:0 0 28px">${escapeHtml(more)}</p>` : "") +
    `<p style="margin:0 0 28px">${change.pages.map((p) => `<a href="${escapeHtml(p.url)}" style="color:#8F6818">Open the ${escapeHtml(p.name)}</a>`).join("<br>")}</p>` +
    `<p style="${quiet}">${escapeHtml(caution)}</p><p style="${quiet}">${escapeHtml(why)}</p>` +
    `<p style="${quiet}">Vayasya Seva Private Limited · <a href="${SITE}" style="color:#4B5563">vayasyaseva.com</a></p>` +
    `</div></body></html>`;

  return { subject, text: `${plain.join("\n\n")}\n`, html, from: WATCH_FROM, replyTo: WATCH_REPLY_TO, to: recipients.to, ...(recipients.cc.length ? { cc: recipients.cc } : {}) };
}

/** To us, when a watch email could not go out: the changes, so they can be forwarded by hand. */
export function renderWatchFailure(event: NotifyEvent): EmailMessage {
  const change = parseWatchChange(event.body);
  const items = change ? change.items.map((i) => `- ${i.title}\n  ${i.url}`).join("\n") : event.summary;
  return {
    subject: `Watch email not sent: ${change?.name ?? event.title}`,
    text: `The email to the people who follow this watch did not go out. Check f/notify/watch_recipients and the f/notify/dispatch log, then forward these by hand:\n\n${items}\n`,
  };
}
