// Pages watched for other people (scripts/wage-monitor/watches.mjs), offline.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { root } from '../scripts/lib/register-ts.mjs';
import { MAX_ITEMS, runWatches, tableDocuments, watchEvent, watchProblems } from '../scripts/wage-monitor/watches.mjs';

const registry = JSON.parse(readFileSync(`${root}/scripts/wage-monitor/watches.json`, 'utf8'));
const CALENDAR = 'https://court.example/calendars';
const NOTICES = 'https://court.example/notices';
const watch = {
  id: 'court', name: 'Example Court',
  pages: [
    { id: 'calendar', name: 'Calendar page', url: CALENDAR, hash: 'calendar_2027' },
    { id: 'notices', name: 'Notices page', url: NOTICES, more: [`${NOTICES}?page=1`], match: 'holiday|vacation', ignore: 'creche' },
  ],
};
const row = (n, title, date, file, size = '10 KB') =>
  `<tr> <td>${n} </td> <td> ${title} </td> <td>${date} </td> <td><a href="/files/${file}" target="_blank"> <img alt="${title}" src="pdf.png"> Download </a> (${size}) </td> </tr>`;
const table = (...rows) => `<table><tr><th>Sr. No.</th><th>Title</th></tr>${rows.join('')}</table>`;
const calendarRow = (size = '1 MB') => `<tr><td>1</td><td>2027 Year Calendar</td><td>2027</td><td><p><a href="/files/calendar_2027.pdf">Download</a> (${size})</p></td></tr>`;

/** A site as a map of URL to body; a number is an HTTP status. */
const site = (pages) => async (url) => {
  const body = pages[url];
  if (body === undefined || typeof body === 'number') return { ok: false, status: body ?? 404 };
  return { ok: true, status: 200, body: Buffer.from(body) };
};
const base = () => ({
  [CALENDAR]: table(calendarRow()),
  'https://court.example/files/calendar_2027.pdf': '%PDF-1.4 first',
  [NOTICES]: table(row(1, 'Result of the typing test &amp; interview', '20-12-2026', 'result.pdf'), row(2, 'Tender for chairs', '19-12-2026', 'tender.pdf')),
  [`${NOTICES}?page=1`]: table(row(3, 'Old circular', '01-12-2026', 'old.pdf')),
});
const run = (pages, previous, today = '2026-12-26') => runWatches([watch], { previous, fetcher: site(pages), today });

test('watches.json is valid and names nobody', () => {
  assert.deepEqual(watchProblems(registry), []);
  assert.ok(!JSON.stringify(registry).includes('@'), 'no address belongs in this public file');
  assert.equal(watchProblems({ watches: [{ id: 'A', name: '', pages: [{ url: 'http://x' }] }] }).length, 3);
});

test('a row gives its title, date, size and https link', () => {
  const [first] = tableDocuments(base()[NOTICES], NOTICES);
  assert.deepEqual(first, { url: 'https://court.example/files/result.pdf', title: 'Result of the typing test & interview', date: '20-12-2026', size: '10 KB' });
  assert.equal(tableDocuments(table(calendarRow()), CALENDAR)[0].title, '2027 Year Calendar');
  assert.deepEqual(tableDocuments(table('<tr><td>1</td><td>Bad</td><td><a href="javascript:void(0)">x</a></td></tr>'), NOTICES), []);
});

test('the Delhi High Court pattern keeps closures and sitting days, and leaves out the rest', () => {
  const page = registry.watches.find((w) => w.id === 'delhi-high-court').pages.find((p) => p.id === 'notices');
  const kept = (title) => new RegExp(page.match, 'i').test(title) && !new RegExp(page.ignore, 'i').test(title);
  for (const title of [
    'Monday, the 16th November, 2026 has been declared as a holiday for this Court and the Courts subordinate to this Court',
    'High Court of Delhi shall remain closed for Summer Vacation from Monday, 31st May 2027',
    'on Saturday, the 10th October,2026 all Delhi District Courts Shall remain open and functional.',
    'the Court sitting day scheduled for Saturday, the 19th September, 2026, in this Court has been shifted',
    'ORDER REGARDING CLOSURE OF NEW DELHI COURTS AT PATIALA COURTS COMPLEX ON ACCOUNT OF REPUBLIC DAY',
  ]) assert.ok(kept(title), title);
  for (const title of [
    'Circular regarding Creche Facility of Delhi High Court in Winter Vacation',
    'Result of Stage-I: English Typing Test of Senior Personal Assistant (Open) Examination',
    'Order regarding extension of suspension of an officer of Delhi Judicial Service.',
    'Applications are invited from eligible candidates, who are working in the High Courts',
  ]) assert.ok(!kept(title), title);
});

test('the first run is a baseline and an unchanged page is quiet', async () => {
  const first = await run(base(), {});
  assert.deepEqual(first.events, []);
  const second = await run(base(), first.state);
  assert.deepEqual(second.events, []);
});

test('only a matching new notice is reported; rows that move page or drop off are not news', async () => {
  const { state } = await run(base(), {});
  const pages = base();
  pages[NOTICES] = table(row(1, 'Shortlisted candidates', '25-12-2026', 'list.pdf'), row(2, 'Monday declared as a Holiday', '25-12-2026', 'hol.pdf'), row(3, 'Creche in the vacation', '25-12-2026', 'creche.pdf'));
  pages[`${NOTICES}?page=1`] = table(row(3, 'Result of the typing test &amp; interview', '20-12-2026', 'result.pdf'));
  const { events } = await run(pages, state);
  assert.equal(events.length, 1);
  assert.equal(events[0].type, 'watch.source_changed');
  const body = JSON.parse(events[0].body);
  assert.deepEqual(body.items.map((i) => [i.title, i.kind]), [['Monday declared as a Holiday', 'new']]);
  assert.equal((await run(pages, state)).events[0].dedupeKey, events[0].dedupeKey, 'a repeated run is the same notification');
});

test('a calendar replaced at the same address is an update, by its size or by its file alone', async () => {
  const { state } = await run(base(), {});
  const swapped = { ...base(), 'https://court.example/files/calendar_2027.pdf': '%PDF-1.4 second' };
  for (const pages of [swapped, { ...base(), [CALENDAR]: table(calendarRow('2 MB')) }]) {
    const { events } = await run(pages, state);
    assert.deepEqual(JSON.parse(events[0].body).items.map((i) => [i.page, i.kind]), [['calendar', 'updated']]);
  }
  // A calendar file that fails to load is not a change, and its hash is kept for next time.
  const missing = { ...base(), 'https://court.example/files/calendar_2027.pdf': 503 };
  const kept = await run(missing, state);
  assert.deepEqual(kept.events, []);
  assert.equal((await run(swapped, kept.state)).events.length, 1);
});

test('a page that fails or comes back empty keeps its snapshot, and tells us, not them, after three days', async () => {
  let { state } = await run(base(), {});
  const seen = state.court.pages.notices.seen;
  const down = { ...base(), [NOTICES]: '<html>Under maintenance</html>' };
  for (const [day, expected] of [['2026-12-26', 0], ['2026-12-27', 0], ['2026-12-28', 1]]) {
    const out = await run(down, state, day);
    assert.deepEqual(out.events.map((e) => e.type), Array(expected).fill('compliance.source_unreachable'));
    state = out.state;
  }
  assert.deepEqual(state.court.pages.notices.seen, seen);
  const back = await run({ ...base(), [NOTICES]: table(row(1, 'Vacation bench', '28-12-2026', 'bench.pdf')) }, state, '2026-12-29');
  assert.equal(JSON.parse(back.events[0].body).items.length, 1, 'what was posted during the outage is reported');
  assert.equal(back.state.court.pages.notices.failing, undefined);
});

test('a very long list is capped and counted', () => {
  const changes = Array.from({ length: 60 }, (_, i) => ({ page: 'notices', kind: 'new', title: 'T'.repeat(300), date: null, size: null, url: `https://court.example/files/${'u'.repeat(200)}${i}.pdf`, version: `${i}` }));
  const event = watchEvent(watch, changes);
  const body = JSON.parse(event.body);
  assert.ok(event.body.length <= 20_000 && body.items.length <= MAX_ITEMS);
  assert.equal(body.items.length + body.more, 60);
});
