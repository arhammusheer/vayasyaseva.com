// Watch emails to people outside (notify/lib/watch.ts): recipients, the
// branded email, and what happens when one cannot be sent. Made-up addresses.
import assert from "node:assert/strict";
import test from "node:test";
import { runDispatch } from "./notify/lib/dispatch.ts";
import { emit } from "./notify/lib/emit.ts";
import { memoryStore } from "./notify/lib/memory-store.ts";
import { ntfyClient } from "./notify/lib/ntfy.ts";
import { DEFAULT_POLICY, resolveRoute } from "./notify/lib/policy.ts";
import { resendClient } from "./notify/lib/resend.ts";
import { parseWatchChange, parseWatchRecipients, renderWatchEmail } from "./notify/lib/watch.ts";

const change = {
  watch: "court",
  name: "Example Court",
  items: [
    { page: "calendar", kind: "updated", title: "2027 Year Calendar", date: null, size: "1.33 MB", url: "https://court.example/calendar_2027.pdf", highlight: true },
    { page: "notices", kind: "new", title: "Monday declared as a holiday <b>& more</b>", date: "13-12-2026", size: "112 KB", url: "https://court.example/hol.pdf?a=1&b=2", highlight: true },
    { page: "notices", kind: "new", title: "Tender for chairs", date: "12-12-2026", size: null, url: "https://court.example/tender.pdf", highlight: false },
  ],
  more: 0,
  pages: [{ id: "calendar", name: "Calendar page", url: "https://court.example/calendars" }, { id: "notices", name: "Notices page", url: "https://court.example/notices" }],
};
const RECIPIENTS = JSON.stringify({ court: { to: ["reader@example.com"], cc: ["owner@example.org"] } });

function hub(recipients: string, statuses = [200]) {
  const mem = memoryStore();
  const mails: Record<string, unknown>[] = [];
  let pushes = 0;
  const resendFetch = (async (_url: unknown, init?: RequestInit) => {
    mails.push(JSON.parse(String(init?.body)));
    const status = statuses[Math.min(mails.length - 1, statuses.length - 1)];
    return new Response("{}", { status });
  }) as typeof fetch;
  const ntfyFetch = (async () => (pushes++, new Response("{}"))) as typeof fetch;
  const now = new Date("2026-12-26T01:35:00Z");
  return {
    mails,
    pushes: () => pushes,
    emit: (body: string) => emit({ source: "compliance", type: "watch.source_changed", severity: "notice", dedupeKey: "watch:court:1", title: "Example Court: 3 documents", summary: "x", body }, { store: mem.store, now }),
    dispatch: () => runDispatch({
      store: mem.store, policy: DEFAULT_POLICY, now: () => now,
      ntfy: ntfyClient("http://ntfy.test", "tk", ntfyFetch),
      resend: resendClient("re", "VSPL <notify@notify.example>", "internal@example.org", resendFetch),
      watchRecipients: async () => parseWatchRecipients(recipients),
    }),
  };
}

test("a watch change goes to its own recipients with us in cc, branded, with replies to the shared inbox", async () => {
  const h = hub(RECIPIENTS);
  await h.emit(JSON.stringify(change));
  assert.equal((await h.dispatch()).sent, 1);
  const [mail] = h.mails;
  assert.deepEqual([mail.to, mail.cc, mail.reply_to], [["reader@example.com"], ["owner@example.org"], "help@vayasyaseva.com"]);
  assert.match(String(mail.from), /^Vayasya Seva </);
  assert.equal(mail.subject, "Example Court: calendar changed, 1 holiday or vacation notice, 1 other notice");
  assert.ok(String(mail.html).includes("vayasya-seva-mark-96.png") && String(mail.text).includes("https://court.example/tender.pdf"));
  assert.equal(h.pushes(), 0);
});

test("text from the watched page cannot put markup or another kind of link in the email", () => {
  const { html } = renderWatchEmail(parseWatchChange(JSON.stringify(change))!, { to: ["a@example.com"], cc: [] });
  assert.ok(html!.includes("&lt;b&gt;&amp; more&lt;/b&gt;") && !html!.includes("<b>"));
  const bad = { ...change, items: [{ ...change.items[0], url: "javascript:alert(1)" }, change.items[2]] };
  assert.deepEqual(parseWatchChange(JSON.stringify(bad))!.items.map((i) => i.title), ["Tender for chairs"]);
  assert.equal(parseWatchChange("not json"), null);
});

test("no recipients, or a refused send: nobody outside is mailed and we are told what to forward", async () => {
  for (const h of [hub("{}"), hub(RECIPIENTS, [422, 200])]) {
    await h.emit(JSON.stringify(change));
    const out = await h.dispatch();
    assert.equal(out.fallbacks, 1);
    const last = h.mails.at(-1)!;
    assert.deepEqual(last.to, ["internal@example.org"]);
    assert.equal(last.cc, undefined);
    assert.match(String(last.subject), /^Watch email not sent: Example Court/);
    assert.match(String(last.text), /court\.example\/hol\.pdf/);
  }
});

test("the policy variable cannot push, digest or silence a watch email", () => {
  const silent = { ...DEFAULT_POLICY, rules: [{ name: "none", match: { type: "*" }, push: { mode: "instant" as const }, email: "none" as const }] };
  const route = resolveRoute(silent, { source: "compliance", type: "watch.source_changed", severity: "notice" });
  assert.deepEqual([route.push, route.email], ["none", "instant"]);
});

test("a mistake in the recipients is an error, not a silent stop", () => {
  assert.deepEqual(parseWatchRecipients(""), {});
  assert.throws(() => parseWatchRecipients("{"), /not valid JSON/);
  assert.throws(() => parseWatchRecipients(JSON.stringify({ court: { to: ["nobody"] } })), /list of email addresses/);
  assert.throws(() => parseWatchRecipients(JSON.stringify({ court: { cc: ["a@example.com"] } })), /to is empty/);
});
