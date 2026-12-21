// The minimum wage dataset and the staleness rule (PLAN §5.5):
// src/content/wages/index.ts and schema.ts.
import assert from 'node:assert/strict';
import test from 'node:test';
import { importTs } from '../scripts/lib/register-ts.mjs';

const { wageStates, wageStatus, lastCheck, titleDate, parseListingChecks, withListingChecks, wageRecords, dailyFromMonthly, formatRupees, headlineRate, headlineRange, checkedByLine, unpublishedRevisions, formatSize, employmentFigure, vdaPoints } = await importTs('src/content/wages/index.ts');
const { wageStateSchema, wageIntegrityProblems } = await importTs('src/content/wages/schema.ts');
const { pathAliases, statusOf } = await importTs('src/content/registry/index.ts');

const base = wageStates.find((s) => s.state === 'uttarakhand');
const withDates = (expected, checkedOn) => ({ ...base, nextRevision: { ...base.nextRevision, expected }, checked: { ...base.checked, on: checkedOn } });

test('every wage file is valid and internally consistent', () => {
  for (const state of wageStates) {
    const parsed = wageStateSchema.safeParse(state);
    assert.ok(parsed.success, `${state.state}: ${parsed.error?.message}`);
    assert.deepEqual(wageIntegrityProblems(state), [], state.state);
  }
});

test('stale only after 14 full days past the expected revision', () => {
  const s = withDates('2026-10-01', '2026-09-20');
  assert.equal(wageStatus(s, '2026-09-30').revisionDue, false);
  assert.equal(wageStatus(s, '2026-10-01').revisionDue, true);
  assert.equal(wageStatus(s, '2026-10-15').stale, false);
  assert.equal(wageStatus(s, '2026-10-16').stale, true);
});

test('a check after the expected date counts as newer, for another 14 days', () => {
  const s = withDates('2026-10-01', '2026-10-16');
  assert.equal(wageStatus(s, '2026-10-20').stale, false);
  assert.equal(wageStatus(s, '2026-10-30').stale, false);
  assert.equal(wageStatus(s, '2026-10-31').stale, true);
});

test("the monitor's clean listing read counts as a check: no cliff while it keeps reading", () => {
  // Delhi's case: revision expected 1 Oct, unpublished; checked by hand on 29 Oct.
  const s = withDates('2026-10-01', '2026-10-29');
  assert.equal(wageStatus(s, '2026-11-13').stale, true, 'without the monitor: stale 14 days after the hand check');
  const read = { ...s, listingCheck: { on: '2026-11-12', datasetCheckedOn: '2026-10-29' } };
  assert.equal(lastCheck(read, '2026-11-13'), '2026-11-12');
  assert.equal(wageStatus(read, '2026-11-13').stale, false);
  assert.equal(wageStatus(read, '2026-11-13').checkedOn, '2026-11-12');
  assert.equal(wageStatus(read, '2026-11-26').stale, false);
  assert.equal(wageStatus(read, '2026-11-27').stale, true, 'the monitor stops counting (blocked or down): 14 days from its last clean read');
});

test('titles carry the month only while the last check is this month, and never lose the year', () => {
  // Delhi's case: revision expected 1 Oct, unpublished; checked by hand on 29 Oct.
  const s = withDates('2026-10-01', '2026-10-29');
  assert.deepEqual(titleDate(s, '2026-10-30'), { year: '2026', month: 'October 2026' });
  assert.deepEqual(titleDate(s, '2026-11-02'), { year: '2026', month: null }, 'a new month: the year, not last month');
  assert.equal(wageStatus(s, '2026-11-13').stale, true);
  assert.deepEqual(titleDate(s, '2026-11-13'), { year: '2026', month: null }, 'stale: the year stays');
  const read = { ...s, listingCheck: { on: '2026-11-19', datasetCheckedOn: '2026-10-29' } };
  assert.deepEqual(titleDate(read, '2026-11-19'), { year: '2026', month: 'November 2026' }, "the monitor's clean read moves the month on");
  assert.deepEqual(titleDate(withDates('2026-10-01', '2026-12-31'), '2027-01-05'), { year: '2026', month: null }, 'the year of the last check, not of today');
});

test("every state title fits seo-check's 55 characters in every month, and with the year alone", async () => {
  // Punjab's "(India)" (1 Nov 2026) pushed "/month" past 55 once the title carried "November 2026".
  const { getWageStateCopy, wageHubCopy } = await importTs('src/content/pages/minimum-wages.ts');
  const { wageVdaCopy } = await importTs('src/content/pages/wage-vda.ts');
  const { formatMonth } = await importTs('src/content/wages/index.ts');
  const months = Array.from({ length: 12 }, (_, i) => formatMonth(`2026-${String(i + 1).padStart(2, '0')}-01`));
  const tooLong = [];
  for (const state of wageStates) {
    const copy = getWageStateCopy(state.state);
    if (!copy) continue;
    for (const title of [copy.title('2026', null), ...months.map((m) => copy.title('2026', m))]) if (title.length > 55) tooLong.push(`${state.state}: ${title} (${title.length})`);
  }
  for (const title of [wageHubCopy.title('2026'), wageVdaCopy.title('2026')]) if (title.length > 55) tooLong.push(`${title} (${title.length})`);
  assert.deepEqual(tooLong, []);
});

test('the hub description names every state it is given and fits 160 characters with all of them', async () => {
  // A hand-typed list left Karnataka and Telangana out of the snippet after both were published (Nov 2026).
  const { wageHubCopy, shortStateName } = await importTs('src/content/pages/minimum-wages.ts');
  const { wageHubHi, WAGE_HUB_HI } = await importTs('src/content/pages/minimum-wages.hi.ts');
  const en = wageHubCopy.description(wageStates);
  for (const state of wageStates) assert.ok(en.includes(shortStateName(state)), `${state.state} missing: ${en}`);
  assert.ok(en.length <= 160, `${en} (${en.length})`);
  const hi = wageHubHi.description(wageStates);
  for (const state of wageStates) assert.ok(state.state === 'uttar-pradesh' ? hi.includes('UP') : hi.includes(WAGE_HUB_HI[state.state].name), `${state.state} missing: ${hi}`);
  const graphemes = [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(hi)].length;
  assert.ok(graphemes <= 160, `${hi} (${graphemes} graphemes)`);
});

test('a quashed notification is marked, dated within the check, and never quoted as the rate', async () => {
  const ka = wageStates.find((s) => s.state === 'karnataka');
  const quashed = ka.employments.groups.filter((g) => g.quashed).map((g) => g.id).sort();
  assert.deepEqual(quashed, ['garments', 'silk'], 'the January 2023 notifications quashed on 3 June 2026, with no earlier rates entered yet');
  const restored = ka.employments.groups.filter((g) => g.restored).map((g) => g.id).sort();
  assert.deepEqual(restored, ['dyeing', 'spinning'], 'the 30 December 2017 notifications that apply again');
  // The 2017 scale plus the 2026-27 VDA (3,791 points x 4 paise x 30): the same totals as the 2017 shops notification.
  const spin = ka.employments.groups.find((g) => g.id === 'spinning');
  assert.deepEqual(spin.rows.find((r) => r.label.startsWith('Unskilled')).values, [16137.03, 15585.23, 15059.7, 14559.2]);
  const late = { ...ka, employments: { ...ka.employments, groups: ka.employments.groups.map((g) => (g.id === 'garments' ? { ...g, quashed: { ...g.quashed, on: '2099-01-01' } } : g)) } };
  assert.ok(wageIntegrityProblems(late).some((p) => p.includes('garments: quashed after the check')));
  // The copy builds without quoting a quashed group's figures (listed() throws if it does).
  const { getWageStateCopy } = await importTs('src/content/pages/minimum-wages.ts');
  assert.ok(getWageStateCopy('karnataka'));
});

test('a listing check counts only against the dataset it was compared with, after the hand check, and not in the future', () => {
  const s = withDates('2026-10-01', '2026-10-29');
  const at = (check) => lastCheck({ ...s, listingCheck: check }, '2026-11-13');
  assert.equal(at({ on: '2026-11-12', datasetCheckedOn: '2026-10-17' }), '2026-10-29', 'compared with an older hand check');
  assert.equal(at({ on: '2026-11-12', datasetCheckedOn: '2026-11-01' }), '2026-10-29', 'compared with a newer dataset than this build');
  assert.equal(at({ on: '2026-10-20', datasetCheckedOn: '2026-10-29' }), '2026-10-29', 'older than the hand check');
  assert.equal(at({ on: '2026-11-20', datasetCheckedOn: '2026-10-29' }), '2026-10-29', 'in the future');
  assert.equal(at({ on: 'yesterday', datasetCheckedOn: '2026-10-29' }), '2026-10-29');
});

test('the published listing checks are read defensively', () => {
  assert.deepEqual(parseListingChecks(null), {});
  assert.deepEqual(parseListingChecks({ version: 2, states: { delhi: { on: '2026-11-12', datasetCheckedOn: '2026-10-29' } } }), {});
  const parsed = parseListingChecks({
    version: 1,
    states: {
      delhi: { on: '2026-11-12', datasetCheckedOn: '2026-10-29', extra: 1 },
      haryana: { datasetCheckedOn: '2026-10-17', blocked: { since: '2026-11-02', problems: ['x'] } },
      atlantis: { on: '2026-11-12', datasetCheckedOn: '2026-10-29' },
      punjab: { on: 20261112, datasetCheckedOn: '2026-10-17' },
    },
  });
  assert.deepEqual(parsed, { delhi: { on: '2026-11-12', datasetCheckedOn: '2026-10-29' } }, 'a blocked state with no clean day, an unknown state and a bad date are dropped');
  const states = withListingChecks(wageStates, parsed);
  assert.deepEqual(states.find((x) => x.state === 'delhi').listingCheck, parsed.delhi);
  assert.equal(states.find((x) => x.state === 'haryana').listingCheck, undefined);
  assert.equal(wageStates.find((x) => x.state === 'delhi').listingCheck, undefined, 'the datasets themselves are not changed');
});

test('daily rate under a 1/26 rule rounds up to the paisa', () => {
  assert.equal(dailyFromMonthly(13690), 526.54);
  assert.equal(dailyFromMonthly(13018), 500.7);
  assert.equal(dailyFromMonthly(2600), 100);
});

test('rupee formatting: whole rupees plain, paise with two digits', () => {
  assert.equal(formatRupees(13690), '₹13,690');
  assert.equal(formatRupees(500.7), '₹500.70');
});

test('every record carries the fields PLAN §5.5 asks for', () => {
  for (const state of wageStates) {
    for (const record of wageRecords(state)) {
      for (const key of ['employment', 'zone', 'skill', 'monthly', 'basic', 'vda', 'notificationNumber', 'notificationDate', 'authority', 'sourceUrl', 'effectiveFrom', 'nextRevisionExpected', 'checkedOn']) {
        assert.ok(record[key] !== undefined && record[key] !== '', `${state.state} ${record.skill}: ${key}`);
      }
      // null where the table sets no daily rate, never missing.
      assert.notEqual(record.daily, undefined, `${state.state} ${record.skill}: daily`);
    }
  }
});

test('short state codes 308 to published full slugs only', () => {
  for (const [from, to] of Object.entries(pathAliases).filter(([from]) => from.startsWith('/minimum-wages/'))) {
    assert.match(from, /^\/minimum-wages\/[a-z]{2}$/);
    assert.equal(statusOf(to, 'en-IN'), 'published', `${from} -> ${to}`);
  }
  assert.equal(pathAliases['/minimum-wages/up'], '/minimum-wages/uttar-pradesh');
  assert.equal(pathAliases['/minimum-wages/dl'], '/minimum-wages/delhi');
  assert.equal(pathAliases['/minimum-wages/uk'], '/minimum-wages/uttarakhand');
  assert.equal(pathAliases['/minimum-wages/ka'], '/minimum-wages/karnataka');
  // Every published state answers to a short code, so a new state cannot ship without one.
  const coded = new Set(Object.values(pathAliases));
  for (const s of wageStates.filter((s) => statusOf(`/minimum-wages/${s.state}`, 'en-IN') === 'published')) {
    assert.ok(coded.has(`/minimum-wages/${s.state}`), `${s.state} has no short code in WAGE_STATE_CODES`);
  }
});

test('headline rate comes from the headline table only, as a range across zones', () => {
  const byState = Object.fromEntries(wageStates.map((s) => [s.state, s]));
  assert.equal(headlineRate(byState.uttarakhand).table.id, 'factories-and-industries');
  assert.equal(headlineRange(byState.uttarakhand), '₹13,134');
  assert.equal(headlineRange(byState['uttar-pradesh']), '₹12,530.25 to ₹13,883.59');
  assert.equal(headlineRange(byState.delhi), '₹18,456');
});

test('no sign-off means no reviewer line; a role alone reads as "a director of Vayasya Seva"', () => {
  assert.equal(checkedByLine({ ...base, checked: { on: '2026-10-16' } }), null);
  assert.equal(checkedByLine({ ...base, checked: { on: '2026-10-16', by: { role: 'Director' } } }), 'a director of Vayasya Seva');
  assert.equal(checkedByLine({ ...base, checked: { on: '2026-10-16', by: { name: 'A. Person', role: 'Director' } } }), 'A. Person, Director');
});

test('missed revisions are listed before the expected one once it has passed', () => {
  const delhi = wageStates.find((s) => s.state === 'delhi');
  assert.deepEqual(unpublishedRevisions(delhi, '2027-03-31'), ['2025-10-01', '2026-04-01', '2026-10-01']);
  assert.deepEqual(unpublishedRevisions(delhi, '2027-04-16'), ['2025-10-01', '2026-04-01', '2026-10-01', '2027-04-01']);
});

test('integrity: the next revision must follow the newest rates', () => {
  const s = withDates('2026-04-01', '2026-10-16');
  assert.ok(wageIntegrityProblems(s).some((p) => p.includes('nextRevision.expected')));
});

test('integrity: each scheduled employment shows its rates one way, with a figure per column', () => {
  const uk = wageStates.find((s) => s.state === 'uttarakhand');
  const groups = uk.employments.groups;
  const shops = groups.find((g) => g.id === 'shops');
  const broken = {
    ...uk,
    employments: {
      ...uk.employments,
      groups: [...groups.filter((g) => g.id !== 'shops'), { ...shops, unpublished: true, rows: [{ label: 'Unskilled', values: [12539] }] }],
    },
  };
  const problems = wageIntegrityProblems(broken);
  assert.ok(problems.some((p) => p.includes('exactly one of table, rows or unpublished')));
  assert.ok(problems.some((p) => p.includes('1 figures for 2 column(s)')));
});

test('Andhra Pradesh: an index-linked figure is basic + (index − base) × rate per point, to the paisa', () => {
  const ap = wageStates.find((s) => s.state === 'andhra-pradesh');
  const group = (id) => ap.employments.groups.find((g) => g.id === id);
  const security = group('security-services');
  assert.equal(vdaPoints(ap.employments, security), 1958 - 590);
  // Guards without arms, Zone I: 5,000 + 1,368 × ₹6.75.
  const guards = security.rows.find((r) => /without arms/i.test(r.label));
  assert.equal(employmentFigure(ap.employments, security, guards, 0), 14234);
  // Agriculture runs on the agricultural workers' index, a day.
  const farm = group('agriculture');
  assert.equal(vdaPoints(ap.employments, farm), 1566 - 619);
  // Beedi making keeps its yearly index (1,904 from 1 April 2026).
  assert.equal(vdaPoints(ap.employments, group('beedi-staff')), 1904 - 483);
});

test('Andhra Pradesh: the main tables agree with the notifications they come from', () => {
  const ap = wageStates.find((s) => s.state === 'andhra-pradesh');
  const table = ap.tables.find((t) => t.id === 'any-manufacturing');
  const group = ap.employments.groups.find((g) => g.id === 'any-manufacturing');
  const [highly, skilled, semi, unskilled] = group.rows.map((r) => employmentFigure(ap.employments, group, r, 0));
  const monthly = (skill) => table.rates.find((r) => r.skill === skill).monthly;
  assert.deepEqual([highly, skilled, semi, unskilled], ['highly-skilled', 'skilled', 'semi-skilled', 'unskilled'].map(monthly));
  // Contract labour: the Commissioner's sheet states VDA for 1,111 points.
  for (const r of ap.tables.find((t) => t.id === 'contract-labour').rates) assert.equal(Math.round((r.vda / 1111) * 100) % 5, 0, `${r.skill}: a rate per point in whole 5 paise`);
});

test('integrity: an index-linked group needs the schedule index and a rate per point for every figure', () => {
  const ap = wageStates.find((s) => s.state === 'andhra-pradesh');
  const shops = ap.employments.groups.find((g) => g.id === 'shops');
  const broken = {
    ...ap,
    employments: {
      groups: [...ap.employments.groups.filter((g) => g.id !== 'shops'), { ...shops, linkedTo: { series: 'industrial', base: 525 }, rows: [{ label: 'Helper', values: [3700, 3370] }] }],
    },
  };
  const problems = wageIntegrityProblems(broken);
  assert.ok(problems.some((p) => p.includes('declares no index points')));
  assert.ok(problems.some((p) => p.includes('no VDA rate per point')));
});

test('file sizes read as KB or MB', () => {
  assert.equal(formatSize(751), '751 KB');
  assert.equal(formatSize(2368), '2.3 MB');
});

test('the registry sitemap dates match the wage datasets', async () => {
  // pages.ts keeps these by hand so the registry never imports the datasets
  // (they would ship in every page's client JS).
  const { WAGE_STATE_UPDATED } = await importTs('src/content/registry/pages.ts');
  for (const state of wageStates) {
    const expected = [state.checked.on, ...state.tables.map((t) => t.effectiveFrom)].sort().at(-1);
    assert.equal(WAGE_STATE_UPDATED[state.state], expected, `${state.state}: set WAGE_STATE_UPDATED to ${expected} in src/content/registry/pages.ts`);
  }
});

test('the citation, head tags and data downloads come from the dataset', async () => {
  const { WAGE_STATE_PUBLISHED, WAGE_STATE_UPDATED } = await importTs('src/content/registry/pages.ts');
  const { wageStateCitation, citationMeta } = await importTs('src/lib/wage-citation.ts');
  const { wageDownload, wageCsv } = await importTs('src/lib/wage-download.ts');
  const { formatDate } = await importTs('src/content/wages/index.ts');
  for (const state of wageStates) {
    const url = `https://www.vayasyaseva.com/en-in/minimum-wages/${state.state}`;
    const c = wageStateCitation(state);
    // The name as it reads in a sentence: "the central sphere", else the state's name.
    assert.equal(c.text, `Vayasya Seva, Minimum wages in ${state.phrase ?? state.name}, updated ${formatDate(state.checked.on)}, ${url}`);
    if (statusOf(`/minimum-wages/${state.state}`, 'en-IN') === 'published') {
      assert.ok(WAGE_STATE_PUBLISHED[state.state], `${state.state}: set WAGE_STATE_PUBLISHED in src/content/registry/pages.ts`);
      assert.ok(WAGE_STATE_PUBLISHED[state.state] <= WAGE_STATE_UPDATED[state.state], `${state.state}: published after its last update`);
    }
    const meta = citationMeta(c);
    assert.equal(meta['DC.date'], state.checked.on);
    assert.equal(meta['DC.identifier'], url);
    assert.ok(meta['DC.source'].length >= 1);
    const download = wageDownload(state);
    assert.equal(download.records.length, state.tables.reduce((n, t) => n + t.rates.length, 0));
    for (const r of download.records) {
      assert.equal(r.cite, c.text);
      assert.match(r.link, new RegExp(`^${url}#[a-z0-9-]+$`));
      assert.notEqual(r.archiveUrl, undefined);
    }
    const lines = wageCsv(state).trimEnd().split('\r\n');
    assert.equal(lines.length, download.records.length + 1, `${state.state}: one CSV row per record`);
  }
});

test('rupee figures quoted outside the wage pages are current rates (no drift after a revision)', async () => {
  const { readFileSync, readdirSync } = await import('node:fs');
  const { root } = await import('../scripts/lib/register-ts.mjs');
  const norm = (s) => Number(s.replace(/,/g, ''));
  const current = new Set();
  for (const s of wageStates) {
    for (const t of s.tables) for (const r of t.rates) for (const v of [r.monthly, r.daily, r.basic, r.vda]) if (v != null) current.add(v);
    for (const g of s.employments?.groups ?? []) for (const r of g.rows ?? []) r.values.forEach((_, j) => current.add(employmentFigure(s.employments, g, r, j)));
  }
  // Employer dues: every figure in statutory.ts (PT slabs, LWF, ceilings) is current by definition.
  for (const m of readFileSync(`${root}/src/content/statutory.ts`, 'utf8').matchAll(/\b\d[\d,]*(?:\.\d+)?\b/g)) current.add(norm(m[0]));
  const dir = `${root}/src/content/locations`;
  const stale = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts'))) {
    for (const m of readFileSync(`${dir}/${file}`, 'utf8').matchAll(/₹\s?(\d[\d,]*(?:\.\d+)?)/g)) if (!current.has(norm(m[1]))) stale.push(`${file}: ₹${m[1]}`);
  }
  assert.deepEqual(stale, [], 'update these figures to the current dataset rates');
});

test('state page doors come from the markets: a jobs hub where the state has one, else the official source', async () => {
  const { stateDoors } = await importTs('src/content/pages/minimum-wages.ts');
  const { WAGE_STATE_SLUGS } = await importTs('src/content/registry/identifiers.ts');
  const dept = { href: 'https://labour.example', label: 'Labour Department' };
  const doors = Object.fromEntries(WAGE_STATE_SLUGS.map((s) => [s, stateDoors(s, s, dept).map((d) => d.link.href)]));
  assert.deepEqual(doors, {
    uttarakhand: ['/jobs/uttarakhand', '/locations/uttarakhand'],
    'uttar-pradesh': [dept.href, '/locations/delhi-ncr'],
    delhi: [dept.href, '/locations/delhi-ncr'],
    haryana: [dept.href, '/locations/delhi-ncr'],
    punjab: ['/jobs/punjab', '/locations/jalandhar'],
    karnataka: ['/jobs/bengaluru', '/locations/bengaluru'],
    'andhra-pradesh': ['/jobs/andhra-pradesh', '/locations/visakhapatnam'],
    telangana: ['/jobs/telangana', '/locations/hyderabad'],
    // No region, so no market: the official source (the Chief Labour Commissioner) and the neutral crew door.
    central: [dept.href, '/contact'],
    // No market in Gujarat yet: the Labour Commissioner's site and the neutral crew door.
    gujarat: [dept.href, '/contact'],
    // No market in West Bengal: the Labour Commissionerate's site and the neutral crew door.
    'west-bengal': [dept.href, '/contact'],
  });
  const [official] = stateDoors('central', 'Central sphere', { ...dept, heading: 'Chief Labour Commissioner (Central).' });
  assert.equal(official.heading, 'Chief Labour Commissioner (Central).');
  assert.deepEqual(official.link, { href: dept.href, label: dept.label });
  const [jobs, crew] = stateDoors('uttarakhand', 'Uttarakhand', dept);
  assert.match(jobs.text, /^Dehradun, Haridwar and the rest of the state\. /);
  assert.equal(crew.text, 'We supply manpower in Dehradun, Haridwar and the rest of Uttarakhand.');
});

test('Telangana: the table is G.O.Ms. No. 6 as printed, basic only until a VDA is declared', () => {
  const tg = wageStates.find((s) => s.state === 'telangana');
  const table = tg.tables.find((t) => t.id === 'all-employments');
  const printed = { 'zone-1': [16000, 17000, 18500, 20000], 'zone-2': [15000, 16000, 17500, 19000], 'zone-3': [14000, 15000, 16500, 18000] };
  const skills = ['unskilled', 'semi-skilled', 'skilled', 'highly-skilled'];
  for (const [zone, values] of Object.entries(printed)) {
    skills.forEach((skill, i) => {
      const r = table.rates.find((x) => x.zone === zone && x.skill === skill);
      assert.deepEqual([r.basic, r.vda, r.monthly, r.daily], [values[i], 0, values[i], dailyFromMonthly(values[i])], `${zone} ${skill}`);
    });
  }
  assert.deepEqual(tg.nextRevision.missed, ['2026-10-01']);
  const all = tg.employments.groups.find((g) => g.id === 'schedules').employments;
  assert.equal(all.length, 76);
  assert.equal(new Set(all).size, 76);
});

test('central sphere: day rates as the 1 October 2026 orders print them, months derived as day × 26', () => {
  const cs = wageStates.find((s) => s.state === 'central');
  // basic + VDA = total per day, read from the Labour Bureau's orders of 30 September 2026 (page images).
  const printed = {
    construction: { a: [[523, 317], [579, 354], [637, 387], [693, 418]], b: [[437, 267], [494, 300], [579, 354], [637, 387]], c: [[350, 215], [410, 251], [494, 300], [579, 354]] },
    agriculture: { a: [[333, 204], [364, 223], [395, 242], [438, 267]], b: [[303, 188], [335, 204], [364, 223], [407, 248]], c: [[300, 186], [307, 189], [334, 204], [364, 223]] },
    'non-coal-mines': { 'above-ground': [[350, 215], [437, 267], [523, 317], [610, 369]], 'below-ground': [[437, 267], [523, 317], [610, 369], [683, 412]] },
    'sweeping-cleaning': { a: [[523, 317]], b: [[437, 267]], c: [[350, 215]] },
    'loading-unloading': { a: [[523, 317]], b: [[437, 267]], c: [[350, 215]] },
    'watch-and-ward': { a: [[637, 387], [693, 418]], b: [[579, 354], [637, 387]], c: [[494, 300], [579, 354]] },
  };
  const skills = { 'sweeping-cleaning': ['all-workers'], 'loading-unloading': ['all-workers'], 'watch-and-ward': ['watch-ward-unarmed', 'watch-ward-armed'] };
  for (const [id, zones] of Object.entries(printed)) {
    const table = cs.tables.find((t) => t.id === id);
    assert.equal(table.basis, 'day', id);
    assert.equal(table.effectiveFrom, '2026-10-01', id);
    for (const [zone, rows] of Object.entries(zones)) {
      rows.forEach(([basic, vda], i) => {
        const skill = (skills[id] ?? ['unskilled', 'semi-skilled-supervisory', 'skilled-clerical', 'highly-skilled'])[i];
        const r = table.rates.find((x) => x.zone === zone && x.skill === skill);
        assert.deepEqual([r.basic, r.vda, r.daily, r.monthly], [basic, vda, basic + vda, (basic + vda) * 26], `${id} ${zone} ${skill}`);
      });
    }
  }
  assert.equal(headlineRange(cs), '₹14,690 to ₹21,840');
  assert.equal(cs.nextRevision.expected, '2027-04-01');
  // Stone mines: piece rates in full (basic + VDA as the order states them), no VDA added on the page.
  const stone = cs.employments.groups.find((g) => g.id === 'stone-mines');
  assert.deepEqual(stone.rows.map((r) => employmentFigure(cs.employments, stone, r, 0)), [457, 569, 854, 1131, 3468, 2966, 1742, 1432]);
});

test('integrity: a table of day rates adds up by the day and derives its month under a stated rule', () => {
  const cs = wageStates.find((s) => s.state === 'central');
  const table = cs.tables.find((t) => t.id === 'construction');
  const swap = (t) => ({ ...cs, tables: cs.tables.map((x) => (x.id === 'construction' ? t : x)) });
  const [first, ...rest] = table.rates;
  assert.ok(wageIntegrityProblems(swap({ ...table, rates: [{ ...first, monthly: first.monthly + 1 }, ...rest] })).some((p) => p.includes('× 26')));
  assert.ok(wageIntegrityProblems(swap({ ...table, rates: [{ ...first, vda: first.vda + 1 }, ...rest] })).some((p) => p.includes('a day is not')));
  assert.ok(wageIntegrityProblems(swap({ ...table, monthlyRule: undefined })).some((p) => p.includes('monthlyRule')));
  assert.ok(wageIntegrityProblems(swap({ ...table, daily: 'derived', dailyRule: 'x' })).some((p) => p.includes('daily: "stated"')));
  // A month-rate table may not carry a monthly rule.
  const uk = wageStates.find((s) => s.state === 'uttarakhand');
  const ukTable = uk.tables[0];
  assert.ok(wageIntegrityProblems({ ...uk, tables: [{ ...ukTable, monthlyRule: 'x' }, ...uk.tables.slice(1)] }).some((p) => p.includes('only for a table of day rates')));
  // History of a day-rate table: the day as printed, the month derived.
  const hist = cs.history.find((h) => h.table === 'construction');
  const badHist = { ...cs, history: [{ ...hist, rates: [{ ...hist.rates[0], monthly: hist.rates[0].monthly - 26 }, ...hist.rates.slice(1)] }, ...cs.history.filter((h) => h !== hist)] };
  assert.ok(wageIntegrityProblems(badHist).some((p) => p.includes("day-rate table's history")));
});

test('day rates reach the data downloads and the VDA tracker per their unit', async () => {
  const cs = wageStates.find((s) => s.state === 'central');
  const { wageDownload } = await importTs('src/lib/wage-download.ts');
  const { allowanceNow } = await importTs('src/content/pages/wage-vda.ts');
  const r = wageDownload(cs).records.find((x) => x.link.endsWith('#construction-unskilled') && x.zone === 'Area A');
  assert.deepEqual([r.basic, r.vda, r.daily, r.monthly, r.ratesPer, r.monthlyBasis], [523, 317, 840, 21840, 'day', 'derived']);
  // Every other state's records keep their shape: no day fields.
  for (const s of wageStates.filter((x) => !['central', 'gujarat'].includes(x.state))) assert.ok(wageDownload(s).records.every((x) => !('ratesPer' in x)), s.state);
  // The tracker's column is a month: the day VDA × 26.
  assert.equal(allowanceNow(cs).text, '₹5,590 to ₹8,242');
});

test('the file across states: every published jurisdiction, each record as in its own file, cited by the hub', async () => {
  const { allWageDownload, allWageCsv, publishedWageStates } = await importTs('src/lib/wage-feeds.ts');
  const { wageDownload, wageCsv } = await importTs('src/lib/wage-download.ts');
  const { wageHubCitation } = await importTs('src/lib/wage-citation.ts');
  const listed = wageStates.filter((s) => statusOf(`/minimum-wages/${s.state}`, 'en-IN') === 'published');
  assert.deepEqual(publishedWageStates().map((s) => s.state), listed.map((s) => s.state), 'the hub\'s states, in hub order');
  const all = allWageDownload(listed, new Date('2026-11-29T10:00:00Z'));
  assert.equal(all.cite, wageHubCitation(listed).text);
  assert.equal(all.url, 'https://www.vayasyaseva.com/en-in/minimum-wages');
  assert.equal(all.generated, '2026-11-29T10:00:00Z');
  assert.deepEqual(all.checked, { earliest: listed.map((s) => s.checked.on).sort()[0], latest: listed.map((s) => s.checked.on).sort().at(-1) });
  assert.deepEqual(all.records, listed.flatMap((s) => wageDownload(s).records));
  assert.deepEqual(all.jurisdictions.map((j) => [j.slug, j.checkedOn, j.nextRevisionExpected, j.json]), listed.map((s) => [s.state, s.checked.on, s.nextRevision.expected, `https://www.vayasyaseva.com/en-in/minimum-wages/${s.state}/rates.json`]));
  // A state in review stays out (the hub's rule).
  const inReview = { ...listed[0], state: 'not-published' };
  assert.equal(publishedWageStates([inReview]).length, 0);
  // CSV: one header, one row per record; day-rate columns keep their place after vda.
  const lines = allWageCsv(listed).trimEnd().split('\r\n');
  assert.equal(lines.length, all.records.length + 1);
  const header = lines[0].split(',');
  if (listed.some((s) => s.state === 'central')) assert.equal(header.indexOf('ratesPer'), header.indexOf('vda') + 1);
  // A state's own CSV is unchanged by the shared writer.
  for (const s of listed) assert.equal(wageCsv(s).split('\r\n')[0], Object.keys(wageDownload(s).records[0]).join(','), s.state);
});

test('the changes feed: one entry per revision from the current tables and history, newest first', async () => {
  const { wageChanges, wageChangesJson, wageChangesAtom } = await importTs('src/lib/wage-feeds.ts');
  const entries = wageChanges();
  const ids = entries.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, 'ids are unique');
  for (const e of entries) {
    assert.match(e.id, /^tag:vayasyaseva\.com,2026:minimum-wages\/[a-z-]+\/\d{4}-\d{2}-\d{2}\/[a-z0-9-]+$/);
    const state = wageStates.find((s) => s.state === e.jurisdiction);
    const source = state.sources.find((s) => s.number === e.notificationNumber && s.date === e.notificationDate);
    assert.ok(source, `${e.id}: the notification is in the dataset`);
    assert.equal(e.sourceUrl, source.url);
    assert.equal(e.archiveUrl, source.copy ?? null);
    assert.ok(['vda', 'rates'].includes(e.change));
    assert.equal(e.summary, e.change === 'vda' ? 'VDA revised' : 'Rates revised');
    assert.ok(e.rates.length > 0);
  }
  // Every current table and every history period is in exactly one entry.
  for (const s of wageStates.filter((x) => statusOf(`/minimum-wages/${x.state}`, 'en-IN') === 'published')) {
    const mine = entries.filter((e) => e.jurisdiction === s.state);
    const periods = s.tables.reduce((n, t) => n + t.rates.length, 0) + s.history.reduce((n, h) => n + h.rates.length, 0);
    assert.equal(mine.reduce((n, e) => n + e.rates.length, 0), periods, s.state);
    assert.equal(mine.filter((e) => e.effectiveTo === null).reduce((n, e) => n + e.rates.length, 0), s.tables.reduce((n, t) => n + t.rates.length, 0), `${s.state}: rates in force`);
  }
  const sorted = [...entries].sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom));
  assert.deepEqual(entries.map((e) => e.effectiveFrom), sorted.map((e) => e.effectiveFrom), 'newest first');
  // The instrument behind the rates in force: a VDA order under an older basic notification, not that notification.
  const uk = entries.find((e) => e.jurisdiction === 'uttarakhand' && e.effectiveTo === null && e.employments.includes('Registered factories and other industries'));
  assert.deepEqual([uk.notificationNumber, uk.change], ['3259/4-01/2024', 'vda']);
  // Haryana's October implementation order does not revise the April rates.
  const hr = entries.find((e) => e.jurisdiction === 'haryana' && e.effectiveTo === null);
  assert.deepEqual([hr.notificationDate, hr.change], ['2026-04-09', 'rates']);
  // The central sphere's six tables on one VDA order are one revision.
  const cs = entries.filter((e) => e.jurisdiction === 'central' && e.effectiveFrom === '2026-10-01');
  assert.equal(cs.length, 1);
  assert.equal(cs[0].employments.length, 6);
  const json = wageChangesJson();
  assert.equal(json.entries.length, entries.length);
  // Atom (RFC 4287): the feed and every entry have id, title, updated and a link; dates are full timestamps.
  const atom = wageChangesAtom();
  assert.match(atom, /^<\?xml version="1\.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www\.w3\.org\/2005\/Atom"/);
  const head = atom.slice(0, atom.indexOf('<entry>'));
  for (const tag of ['id', 'title', 'updated', 'author']) assert.match(head, new RegExp(`<${tag}>`), `feed ${tag}`);
  assert.match(head, /<link rel="self" type="application\/atom\+xml" href="https:\/\/www\.vayasyaseva\.com\/en-in\/minimum-wages\/changes\.xml"\/>/);
  const blocks = atom.split('<entry>').slice(1);
  assert.equal(blocks.length, entries.length);
  for (const b of blocks) {
    for (const tag of ['id', 'title', 'updated', 'summary type="text"']) assert.match(b, new RegExp(`<${tag}>[^<]+</`), `entry ${tag}`);
    assert.match(b, /<updated>\d{4}-\d{2}-\d{2}T00:00:00\+05:30<\/updated>/);
    assert.match(b, /<link rel="alternate" type="text\/html" href="https:\/\/www\.vayasyaseva\.com\/en-in\/minimum-wages\/[a-z-]+"\/>/);
    assert.match(b, /<\/entry>/);
  }
  assert.doesNotMatch(atom.replace(/&(?:amp|lt|gt|quot);/g, ''), /&/, 'every ampersand is escaped');
  assert.ok(atom.trimEnd().endsWith('</feed>'));
});

test('Gujarat: basic day rates as the notifications print them, plus the special allowance from 1 October 2026', async () => {
  const gj = wageStates.find((s) => s.state === 'gujarat');
  // [basic per day, allowance per day], read from the page images of each notification and the circular of 5 October 2026.
  const printed = {
    'scheduled-employments': { 'zone-1': { unskilled: [452, 72.5], 'semi-skilled': [462, 72.5], skilled: [474, 72.5] }, 'zone-2': { unskilled: [441, 72.5], 'semi-skilled': [452, 72.5], skilled: [462, 72.5] } },
    'sweeping-cleaning': { 'area-a': { 'all-workers': [452, 72.5] }, 'area-b': { 'all-workers': [452, 72.5] }, 'area-c': { 'all-workers': [441, 72.5] } },
    'ship-breaking': { gujarat: { unskilled: [404, 72.5], 'semi-skilled': [417, 72.5], skilled: [430, 72.5] } },
    agriculture: { gujarat: { 'all-workers': [268, 158.5] } },
    brick: { gujarat: { 'brick-patlawala-a': [293, 158.5], 'brick-patlawala-b': [284, 158.5], 'brick-bhartiwala': [276, 158.5], 'brick-khadkania': [276, 158.5], 'brick-nakashi': [276, 158.5], 'brick-staff': [293, 158.5] } },
    tobacco: { gujarat: { 'bidi-maker': [276, 158.5], 'tobacco-other': [276, 158.5], 'tobacco-machine': [284, 158.5], 'tobacco-clerical': [293, 158.5] } },
    jari: { gujarat: { unskilled: [276, 158.5], 'semi-skilled': [284, 158.5], skilled: [293, 158.5] } },
    garments: { gujarat: { 'garments-cat-5': [276, 158.5], 'garments-cat-3-4': [284, 158.5], 'garments-cat-1-2': [293, 158.5], 'garments-process': [293, 158.5] } },
    salt: { gujarat: { unskilled: [276, 158.5], 'semi-skilled': [284, 158.5], skilled: [293, 158.5] } },
  };
  assert.deepEqual(gj.tables.map((t) => t.id), Object.keys(printed));
  for (const [id, zones] of Object.entries(printed)) {
    const table = gj.tables.find((t) => t.id === id);
    assert.equal(table.basis, 'day', id);
    assert.equal(table.effectiveFrom, '2026-10-01', id);
    assert.equal(table.rates.length, Object.values(zones).reduce((n, z) => n + Object.keys(z).length, 0), id);
    for (const [zone, skills] of Object.entries(zones)) {
      for (const [skill, [basic, sa]] of Object.entries(skills)) {
        const r = table.rates.find((x) => x.zone === zone && x.skill === skill);
        assert.deepEqual([r.basic, r.vda, r.daily, r.monthly], [basic, sa, basic + sa, (basic + sa) * 26], `${id} ${zone} ${skill}`);
      }
    }
  }
  // Zone I unskilled: ₹524.50 a day, ₹13,637 a month; Zone II ₹513.50, ₹13,351.
  assert.equal(headlineRange(gj), '₹13,351 to ₹13,637');
  assert.equal(gj.nextRevision.expected, '2027-04-01');
  // 1 April 2026: the same basic rates with ₹60.50 and ₹146.00.
  const apr = gj.history.find((h) => h.table === 'scheduled-employments');
  assert.deepEqual(apr.rates.map((r) => r.daily), [512.5, 522.5, 534.5, 501.5, 512.5, 522.5]);
  assert.equal(gj.history.find((h) => h.table === 'agriculture').rates[0].daily, 414);
  // Piece rates and the employments with no allowance clause, as printed (no allowance added on the page).
  const figures = (id) => {
    const g = gj.employments.groups.find((x) => x.id === id);
    return g.rows.map((r) => employmentFigure(gj.employments, g, r, 0));
  };
  assert.deepEqual(figures('sugarcane'), [476]);
  assert.deepEqual(figures('agarbatti'), [115, 105, 100, 7.5, 8, 0.3, 0.08, 0.17, 0.27, 1.1]);
  assert.deepEqual(figures('salt-inland'), [5, 8]);
  assert.deepEqual(figures('garments-piece'), [500, 287, 258, 254]);
  assert.deepEqual(figures('jari-akhadedars').slice(0, 13), [2109, 2111, 1683, 1270, 852, 799, 636, 569, 427, 348, 283, 239, 165]);
  // The 46 employments of the 27 March 2023 notification, once each.
  const all = gj.employments.groups.find((g) => g.id === 'scheduled-employments').employments;
  assert.equal(all.length, 46);
  assert.equal(new Set(all).size, 46);
  // The October circulars are Gujarati; the data says so.
  assert.deepEqual(gj.sources.filter((s) => s.language === 'gu').map((s) => s.id), ['gj-sa-2026-10', 'gj-clra-2026-10', 'gj-sa-2026-04', 'gj-clra-2026-04']);
  const { wageDownload } = await importTs('src/lib/wage-download.ts');
  const r = wageDownload(gj).records.find((x) => x.link.endsWith('#scheduled-employments-unskilled') && x.zone === 'Zone I');
  assert.deepEqual([r.basic, r.vda, r.daily, r.monthly, r.ratesPer, r.monthlyBasis], [452, 72.5, 524.5, 13637, 'day', 'derived']);
  assert.match(wageDownload(gj).note, /Code on Wages \(Gujarat\) Rules, 2021, rule 3\(2\)/);
});

test("West Bengal: one figure with the VDA inside it, as printed, and the tracker says so", async () => {
  const wb = wageStates.find((s) => s.state === 'west-bengal');
  // Monthly rates as printed in circulars 25 to 31 of 22 June 2026, unskilled to highly skilled.
  const printed = {
    'shops-and-industries': { 'zone-a': [10558, 11615, 12777, 14054], 'zone-b': [9760, 10733, 11807, 12990] },
    'mills-and-older-industries': { 'zone-a': [10558, 11615, 12777, 14054], 'zone-b': [9760, 10733, 11807, 12990] },
    'security-and-engineering': { 'zone-a': [10556, 11611, 12773, 14050], 'zone-b': [9758, 10732, 11806, 12988] },
    construction: { 'west-bengal': [10556, 11611, 12773, 14050] },
    pharmaceuticals: { 'zone-a': [11555, 12710, 13981, 15380], 'zone-b': [11352, 12488, 13738, 15112] },
    'agriculture-and-rice-mills': { 'west-bengal': [8588, 9448, 10396, 11436] },
  };
  assert.deepEqual(Object.fromEntries(wb.tables.map((t) => [t.id, Object.fromEntries(t.zones.map((z) => [z.id, t.rates.filter((r) => r.zone === z.id).map((r) => r.monthly)]))])), printed);
  // Every scheduled employment on the Commissionerate's July 2026 list, plus motor transport; bricks are two rows (time and piece).
  assert.equal(wb.employments.groups.flatMap((g) => g.employments).length, 90);
  const { wageVdaCopy, allowanceNow, allowanceIncluded } = await importTs('src/content/pages/wage-vda.ts');
  assert.equal(allowanceNow(wb), null);
  assert.deepEqual(wageStates.filter(allowanceIncluded).map((s) => s.state), ['west-bengal']);
  const split = { ...wb, tables: wb.tables.map((t, i) => (i ? t : { ...t, rates: t.rates.map((r) => ({ ...r, basic: r.basic - 100, vda: 100 })) })) };
  assert.ok(wageIntegrityProblems(split).some((p) => p.includes('vdaIncluded')));
  const { wageDownload } = await importTs('src/lib/wage-download.ts');
  assert.match(wageDownload(wb).note, /vda 0 in West Bengal: the instrument prints basic and VDA as one figure/);
  assert.doesNotMatch(wageDownload(wageStates.find((s) => s.state === 'telangana')).note, /vda 0/);
  assert.ok(wageVdaCopy.description(wageStates.map((s) => s.name), 'Updated Nov 2026').length <= 160, 'the tracker description fits with every state in it');
  const text = wageVdaCopy.explain.paragraphs([], [], [], ['West Bengal']);
  assert.ok(text.some((p) => p.startsWith('West Bengal prints the basic rate and the VDA as one figure')));
  assert.ok(!text.some((p) => /no allowance/.test(p)));
});
