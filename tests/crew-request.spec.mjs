// Request a crew (PLAN §8.1): contract v1.5.0 is additive (older enquiries
// stay valid), enum fields are checked against fixed ids, the lead flags
// reach the staff email only, and prefilled links map onto the form.
import { registerHooks } from 'node:module';
import { resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
registerHooks({
  resolve(specifier, context, next) {
    const base = specifier.startsWith('@/') ? resolve(root, 'src', specifier.slice(2)) : specifier.startsWith('.') && context.parentURL?.endsWith('.ts') ? resolve(dirname(fileURLToPath(context.parentURL)), specifier) : null;
    if (base && base.endsWith('.json') && existsSync(base)) return { url: pathToFileURL(base).href, shortCircuit: true };
    return next(base && existsSync(base + '.ts') ? pathToFileURL(base + '.ts').href : specifier, context);
  },
  // The app imports JSON without import attributes (the bundler allows it); serve it as a module.
  load(url, context, next) {
    if (url.endsWith('.json')) return { format: 'module', source: `export default ${readFileSync(fileURLToPath(url), 'utf8')};`, shortCircuit: true };
    return next(url, context);
  },
});
const { contactContract, contactSchema, parseContactRequest, contactFieldSchema } = await import('../src/lib/contact-contract.ts');
const { assessCrewRequest, crewPrefill, headcountToBand, requirementLines } = await import('../src/lib/crew-request.ts');

const person = { name: 'Asha Rawat', phone: '+91 98765 43210' };
const requirement = {
  roles: ['packing', 'loading-unloading'],
  headcountBand: '50-99',
  siteState: 'UK',
  siteCity: 'SIDCUL Haridwar',
  startWindow: '2-4-weeks',
  durationBand: 'ongoing',
};

test('contract is v1.5.0 and older enquiries stay valid', () => {
  assert.equal(contactContract.version, '1.5.0');
  const legacy = { ...person, details: 'Need 40 packers for a new line', company: 'Acme', location: 'Haridwar', industry: 'FMCG', headcount: '40', shiftRequirement: '2 shifts', targetStartDate: '2026-11-01' };
  assert.equal(parseContactRequest(legacy).success, true);
});

test('the structured requirement is accepted without details', () => {
  const result = parseContactRequest({ ...person, company: 'Acme', ...requirement, sitePincode: '249403', shiftPattern: 'two-shifts' });
  assert.equal(result.success, true);
  assert.deepEqual(result.data.roles, ['packing', 'loading-unloading']);
});

test('either details or the requirement (work, workers, site) is needed; start and duration are optional since 1.5.0', () => {
  const result = contactSchema.safeParse({ ...person, roles: ['packing'], headcountBand: '20-49' });
  assert.equal(result.success, false);
  const paths = result.error.issues.map((issue) => issue.path[0]);
  assert.deepEqual(paths.sort(), ['siteCity', 'siteState']);
  assert.equal(contactSchema.safeParse({ ...person }).success, false);
  const short = parseContactRequest({ ...person, roles: ['packing'], headcountBand: '20-49', siteState: 'UK', siteCity: 'Haridwar' });
  assert.equal(short.success, true);
  // Not judged as qualified without a duration; never "starts soon" without a start.
  const lead = assessCrewRequest(short.data);
  assert.deepEqual([lead.crew, lead.qualified, lead.soon, lead.judged], [true, false, false, false]);
  assert.equal(assessCrewRequest({ ...person, ...requirement }).judged, true);
});

test('enum fields reject unknown ids, repeats and bad PIN codes', () => {
  assert.equal(contactSchema.safeParse({ ...person, ...requirement, roles: ['security-guards'] }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, ...requirement, roles: ['packing', 'packing'] }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, ...requirement, headcountBand: '500' }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, ...requirement, siteState: 'XX' }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, ...requirement, sitePincode: '24940' }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, ...requirement, unknownField: 'x' }).success, false);
});

test('pageCluster is a plain slug in the contract; unknown clusters are dropped, not rejected', () => {
  const field = contactContract.request.fields.pageCluster;
  assert.equal(field.type, 'string');
  assert.equal('values' in field, false);
  assert.equal(parseContactRequest({ ...person, ...requirement, pageCluster: 'haridwar' }).data.pageCluster, 'haridwar');
  const unknown = parseContactRequest({ ...person, ...requirement, pageCluster: 'mumbai' });
  assert.equal(unknown.success, true);
  assert.equal(unknown.data.pageCluster, undefined);
  assert.equal(parseContactRequest({ ...person, ...requirement, pageCluster: 'Not A Slug!' }).success, false);
});

test('a site assessment is its own field, and long briefs stay valid', () => {
  const result = parseContactRequest({ ...person, ...requirement, requestType: 'site-assessment' });
  assert.equal(result.success, true);
  assert.equal(requirementLines(result.data)[0], 'Request: A site assessment');
  assert.equal(parseContactRequest({ ...person, details: 'x'.repeat(9000) }).success, true);
});

test('compliance help needs only details, and is not judged as a crew lead', () => {
  const result = parseContactRequest({ ...person, company: 'Acme', requestType: 'compliance-help', siteState: 'UP', headcountBand: '20-49', details: 'Help with: EPF, ESIC\nNo ESIC registration yet.' });
  assert.equal(result.success, true);
  assert.deepEqual(requirementLines(result.data), ['Request: Compliance help', 'Workers: 20 to 49', 'Site: Uttar Pradesh']);
  const lead = assessCrewRequest(result.data);
  assert.equal(lead.crew, false);
  assert.equal(lead.qualified, false);
  assert.equal(assessCrewRequest({ ...person, ...requirement }).crew, true);
  assert.equal(requirementLines({ ...person, ...requirement, requestType: 'crew' })[0], 'Work: Packing, Loading and unloading');
});

test('a call back needs only the number of workers, and only when requestType says so (1.4.0)', async () => {
  const result = parseContactRequest({ ...person, company: 'Acme', requestType: 'callback', headcountBand: '20-49' });
  assert.equal(result.success, true);
  assert.deepEqual(requirementLines(result.data), ['Request: A call back', 'Workers: 20 to 49']);
  // Without the number of workers the error points at that field.
  const missing = contactSchema.safeParse({ ...person, requestType: 'callback' });
  assert.equal(missing.success, false);
  assert.deepEqual(missing.error.issues.map((issue) => issue.path[0]), ['headcountBand']);
  // The number of workers alone is still not an enquiry, nor with another request type.
  assert.equal(contactSchema.safeParse({ ...person, headcountBand: '20-49' }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, requestType: 'site-assessment', headcountBand: '20-49' }).success, false);
  // A crew lead, flagged as a call back; not "qualified" (no duration yet).
  const lead = assessCrewRequest(result.data);
  assert.deepEqual([lead.crew, lead.callback, lead.qualified], [true, true, false]);
  assert.equal(assessCrewRequest({ ...person, ...requirement }).callback, false);
});

test('a call back: the staff email names the form and says to phone within one working day', async () => {
  const { staffEmail, canSendContactAutoReply } = await import('../src/lib/contact-email.ts');
  const data = { ...person, company: 'Acme', requestType: 'callback', headcountBand: '20-49', sourcePath: '/services/factory-labour' };
  const email = staffEmail(data, { caseId: 'REQ-UNIT', receivedAt: new Date('2026-11-14T10:12:00Z') });
  // The inbox list shows the form, the person and the size.
  assert.equal(email.subject, 'Call back request: Asha Rawat, Acme · 20 to 49 workers');
  assert.equal(email.text, [
    'Call back request',
    'Phone them within one working day.',
    'Name: Asha Rawat\nPhone: +91 98765 43210\nCompany: Acme',
    'Workers: 20 to 49',
    'Came from: https://www.vayasyaseva.com/services/factory-labour\nReceived: 14 Nov 2026, 3:42 pm IST\nReference: REQ-UNIT\nPrivacy notice: 2026-10-16',
  ].join('\n\n'));
  // The HTML part: the form, the person, a tap-to-call number, the action; no email line when none was given.
  const html = email.html;
  assert.match(html, />Call back request</);
  assert.match(html, /<h1[^>]*>Asha Rawat<\/h1>/);
  assert.match(html, /href="tel:\+919876543210"/);
  assert.match(html, /Phone them within one working day\./);
  assert.doesNotMatch(html, /mailto:/);
  assert.match(html, /No email given: phone them\./);
  // No email is asked for, so no copy goes to the buyer.
  assert.equal(canSendContactAutoReply(data), false);
});

test('empty optional values count as not given', () => {
  const result = parseContactRequest({ ...person, ...requirement, email: '', sitePincode: '', shiftPattern: '', details: '  ' });
  assert.equal(result.success, true);
  assert.equal(result.data.email, undefined);
  assert.equal(result.data.details, undefined);
});

test('the form can require what the contract leaves optional', () => {
  assert.equal(contactFieldSchema('company', { required: true }).safeParse('').success, false);
  assert.equal(contactFieldSchema('roles', { required: true }).safeParse([]).success, false);
  assert.equal(contactFieldSchema('company').safeParse('').success, true);
});

test('qualified means 20+ workers and 3+ months; starting soon is a separate label', () => {
  assert.equal(assessCrewRequest({ ...person, ...requirement }).qualified, true);
  assert.equal(assessCrewRequest({ ...person, ...requirement, headcountBand: '10-19' }).qualified, false);
  assert.equal(assessCrewRequest({ ...person, ...requirement, durationBand: '1-3-months' }).qualified, false);
  assert.equal(assessCrewRequest({ ...person, ...requirement, durationBand: '3-12-months', headcountBand: '20-49' }).qualified, true);
  assert.equal(assessCrewRequest({ ...person, ...requirement, startWindow: 'planning' }).soon, false);
  assert.equal(assessCrewRequest({ ...person, ...requirement, startWindow: 'within-1-week', headcountBand: '1-9' }).soon, true);
  // Older senders: a number of workers maps to a band.
  assert.equal(assessCrewRequest({ ...person, headcount: '50', durationBand: 'ongoing', details: 'x'.repeat(10) }).qualified, true);
});

test('out-of-scope hints by keyword, without false alarms on in-scope work', () => {
  const hints = (details) => assessCrewRequest({ ...person, details }).outOfScope;
  assert.deepEqual(hints('Need 10 security guards for night duty'), ['security']);
  assert.deepEqual(hints('Maid and cook for my house'), ['household']);
  assert.deepEqual(hints('Masons and shuttering labour for a building'), ['construction']);
  assert.deepEqual(hints('Workers for Dubai, visa provided'), ['overseas']);
  assert.deepEqual(hints('sir mujhe job chahiye, 12th pass'), ['job-seeker']);
  assert.deepEqual(hints('मुझे नौकरी चाहिए'), ['job-seeker']);
  assert.deepEqual(hints('Forklift drivers and packers for a household appliances plant'), []);
  assert.deepEqual(hints('Housekeeping for the factory canteen and offices'), []);
  // In-scope work that shares a word with an out-of-scope hint.
  for (const text of [
    'Need civil work helpers for plant modification',
    'Fabrication and civil crews, masons for floor repairs',
    'Canteen cooks for factory canteen',
    '2 truck drivers and 10 loaders for dispatch',
    'Machine guards installation on the press line',
    'Gulf Oil lubricant line, packing helpers',
    'Saudi client exports, need packers',
    'Our construction is complete, need housekeeping',
    'naukri.com ads failed, need 30 helpers',
  ]) assert.deepEqual(hints(text), [], text);
  assert.deepEqual(hints('Personal driver for my car'), ['household']);
  assert.deepEqual(hints('Labour for a building construction site'), ['construction']);
  assert.deepEqual(hints('Workers for Saudi Arabia, work visa'), ['overseas']);
  assert.deepEqual(hints('Guards for the gate, night duty'), ['security']);
});

test('headcount numbers map to bands', () => {
  assert.equal(headcountToBand('5'), '1-9');
  assert.equal(headcountToBand('about 120 workers'), '100-249');
  assert.equal(headcountToBand('40-60'), '50-99');
  assert.equal(headcountToBand('250+'), '250+');
  assert.equal(headcountToBand('many'), undefined);
});

test('prefilled links: #location=haridwar and ids fill the form', () => {
  const { fields, extraLines } = crewPrefill({ location: 'haridwar', roles: 'packing,nope,packing', headcount: '60', start: 'within-1-week', duration: 'ongoing', shifts: 'two-shifts', name: 'Asha' });
  assert.deepEqual(fields, { name: 'Asha', roles: ['packing'], headcountBand: '50-99', pageCluster: 'haridwar', siteCity: 'Haridwar', siteState: 'UK', startWindow: 'within-1-week', durationBand: 'ongoing', shiftPattern: 'two-shifts' });
  assert.deepEqual(extraLines, []);
});

test('prefilled links: free text is kept, never dropped', () => {
  const { fields, extraLines } = crewPrefill({ location: 'Bhagwanpur industrial area', state: 'Uttar Pradesh', start: 'next Monday', shifts: '12 hours', industry: 'Pharma', pincode: '12' });
  assert.equal(fields.siteCity, 'Bhagwanpur industrial area');
  assert.equal(fields.siteState, 'UP');
  assert.equal(fields.sitePincode, undefined);
  assert.deepEqual(extraLines, ['Target start: next Monday', 'Shifts: 12 hours', 'Industry: Pharma']);
  assert.equal(crewPrefill({ city: 'Roorkee' }).fields.siteState, 'UK');
  // A typed place names its state for every market alike, not only Haridwar's.
  assert.equal(crewPrefill({ city: 'Peenya' }).fields.siteState, 'KA');
  assert.equal(crewPrefill({ city: 'Phagwara' }).fields.siteState, 'PB');
  assert.equal(crewPrefill({ city: 'Greater Noida' }).fields.siteState, 'UP');
  assert.equal(crewPrefill({ city: 'Mumbai' }).fields.siteState, undefined);
  // Delhi NCR's Delhi and Haryana towns name their own state; a "Delhi Road" in another state's town stays there.
  assert.equal(crewPrefill({ city: 'IMT Manesar' }).fields.siteState, 'HR');
  assert.equal(crewPrefill({ city: 'Gurugram' }).fields.siteState, 'HR');
  assert.equal(crewPrefill({ city: 'Okhla Phase 2' }).fields.siteState, 'DL');
  assert.equal(crewPrefill({ city: 'Delhi Road, Roorkee' }).fields.siteState, 'UK');
  // One vocabulary (model v3): campaign short forms and state names name their state too; "NCR" spans three and names none.
  assert.equal(crewPrefill({ city: 'BLR' }).fields.siteState, 'KA');
  assert.equal(crewPrefill({ city: 'Gurgaon' }).fields.siteState, 'HR');
  assert.equal(crewPrefill({ city: 'Somewhere, Punjab' }).fields.siteState, 'PB');
  assert.equal(crewPrefill({ city: 'Bhel, Uttarakhand' }).fields.siteState, 'UK');
  assert.equal(crewPrefill({ city: 'NCR' }).fields.siteState, undefined);
  assert.equal(crewPrefill({ city: 'Sector 63, Noida, NCR' }).fields.siteState, 'UP');
  // UT is Uttarakhand's old code: read as UK.
  assert.equal(crewPrefill({ state: 'UT' }).fields.siteState, 'UK');
  assert.equal(crewPrefill({ state: 'ut' }).fields.siteState, 'UK');
  assert.equal(crewPrefill({ cluster: 'mumbai' }).fields.pageCluster, undefined);
  assert.equal(crewPrefill({ cluster: 'uttarakhand' }).fields.pageCluster, 'uttarakhand');
});

test('the requirement recap uses labels, not ids', () => {
  const lines = requirementLines({ ...person, ...requirement, sitePincode: '249403' });
  assert.deepEqual(lines, ['Work: Packing, Loading and unloading', 'Workers: 50 to 99', 'Site: SIDCUL Haridwar, Uttarakhand, 249403', 'Start: In 2 to 4 weeks', 'Duration: Ongoing (no end date)']);
});

test('lead flags reach the staff email only, never the buyer copy', async () => {
  const { staffEmail, leadMail } = await import('../src/lib/contact-email.ts');
  const data = { ...person, company: 'Acme', email: 'buyer@example.test', ...requirement, details: 'Also need 2 security guards <b>now</b>', pageCluster: 'haridwar', sourcePath: '/locations/haridwar' };
  const { staff, buyer } = leadMail(data, { caseId: 'REQ-UNIT' });
  assert.equal(staff.subject, 'Manpower request: Asha Rawat, Acme · 50 to 99 workers');
  const text = staff.text;
  assert.match(text, /^Manpower request\n\nReply within one working day\.\nQualified: 20\+ workers, 3\+ months\.\nStarts within 4 weeks\.\nCheck: Security guards: they mention security staff\n/);
  assert.doesNotMatch(text, /cannot supply/);
  assert.match(text, /Email: buyer@example\.test/);
  assert.match(text, /Work: Packing, Loading and unloading\nWorkers: 50 to 99\nSite: SIDCUL Haridwar, Uttarakhand/);
  assert.match(text, /Message:\nAlso need 2 security guards/);
  assert.match(text, /Came from: https:\/\/www\.vayasyaseva\.com\/locations\/haridwar/);
  assert.doesNotMatch(text, /Not provided|Not specified|Page cluster/);
  // The HTML part: flags as tags, the check outlined, the request as rows, the person's text escaped.
  const html = staff.html;
  assert.match(html, />Qualified: 20\+ workers, 3\+ months</);
  assert.match(html, />Starts within 4 weeks</);
  assert.match(html, />Check<\/span><strong[^>]*>Security guards<\/strong>: they mention security staff/);
  assert.match(html, />Workers<\/td><td[^>]*>50 to 99</);
  assert.match(html, /href="mailto:buyer@example\.test"/);
  assert.match(html, /&lt;b&gt;now&lt;\/b&gt;/);
  assert.doesNotMatch(html, /<b>now/);
  assert.match(html, /Reply to this email to answer Asha directly\./);
  // Without a duration the lead is not judged: no qualified tag, no "no".
  const short = staffEmail({ ...person, company: 'Acme', roles: ['packing'], headcountBand: '50-99', siteState: 'UK', siteCity: 'Haridwar' }, { caseId: 'REQ-UNIT2' }).text;
  assert.doesNotMatch(short, /Qualified|Starts within/);
  // The buyer's copy: plain text, what they sent, never the flags.
  assert.equal(buyer.html, undefined);
  assert.equal(buyer.subject, 'We have your manpower request (REQ-UNIT)');
  assert.doesNotMatch(buyer.text, /Qualified|Check:|Starts within|Came from|Privacy notice/i);
  assert.match(buyer.text, /^Hello Asha,\n\nThank you\. We aim to reply within one working day \(Monday to Saturday, IST\)\./);
  assert.match(buyer.text, /What you sent:\nWork: Packing, Loading and unloading/);
  // An agent's enquiry: said in the staff email, replies go to the inbox, and no copy to the address it gave.
  const agent = leadMail(data, { caseId: 'AGT-UNIT', agentName: 'Helper' });
  assert.match(agent.staff.text, /Check: Sent by an AI agent \(Helper\) on their behalf: confirm the details when you reply\./);
  assert.match(agent.staff.html, /Replies go to the shared inbox/);
  assert.equal(agent.buyer, null);
});
