// The calculators' arithmetic against the worked examples in the documents
// (EPFO's wage-ceiling FAQs Q12-Q13, rule 19's rounding, Haryana's cap,
// Karnataka's Schedule).
import assert from 'node:assert/strict';
import test from 'node:test';
import { importTs } from '../scripts/lib/register-ts.mjs';

const c = await importTs('src/content/contributions.ts');

test('EPF matches EPFO\'s examples at ₹20,000 and above the ceiling', () => {
  assert.deepEqual(c.epf(20000), { base: 20000, capped: false, worker: 2400, eps: 1666, employerEpf: 734, edli: 100, admin: 100, employerCost: 2600, total: 5000 });
  const high = c.epf(30000);
  assert.deepEqual([high.base, high.capped, high.worker, high.eps, high.employerEpf, high.edli, high.admin, high.employerCost, high.total], [25000, true, 3000, 2083, 917, 125, 125, 3250, 6250]);
  assert.deepEqual([c.epf(35000, false).eps, c.epf(35000, false).employerEpf], [0, 3000]);
});

test('ESIC rounds each share up to the next rupee', () => {
  assert.deepEqual(c.esic(18000), { withinLimit: true, worker: 135, employer: 585, total: 720 });
  assert.deepEqual(c.esic(18500), { withinLimit: true, worker: 139, employer: 602, total: 741 });
  assert.equal(c.esic(22000).withinLimit, false);
});

test('Haryana LWF is 0.2% to the ₹35 cap, the employer twice', () => {
  assert.deepEqual(c.haryanaLwf(15220.71), { worker: 30.44, employer: 60.88, month: 91.32, year: 1095.84, capped: false, capFrom: 17500 });
  const high = c.haryanaLwf(20000);
  assert.deepEqual([high.worker, high.employer, high.month, high.year, high.capped], [35, 70, 105, 1260, true]);
});

test('Delhi LWF is fixed per worker per half-year', () => {
  assert.deepEqual(c.delhiLwf(40), { workers: 30, employer: 90, deposit: 120, government: 60 });
});

test('Karnataka PT starts at ₹25,000: ₹200 a month, ₹300 in February, ₹2,500 a year', () => {
  assert.deepEqual(c.karnatakaPt(24999), { due: false, month: 0, february: 0, year: 0 });
  assert.deepEqual(c.karnatakaPt(25000), { due: true, month: 200, february: 300, year: 2500 });
});

test('Professional tax: monthly bands with Maharashtra\'s February, annual twelfths (Madhya Pradesh Rule 13), half-yearly local-body bands', () => {
  const mh = {
    frame: 'monthly',
    slabs: [
      { from: 0, to: 7500, tax: 0, gender: 'men' }, { from: 7501, to: 10000, tax: 175, gender: 'men' }, { from: 10001, tax: 200, gender: 'men' },
      { from: 0, to: 25000, tax: 0, gender: 'women' }, { from: 25001, tax: 200, gender: 'women' },
    ],
    february: { month: 'February', tax: 300, whenTax: 200 },
  };
  assert.deepEqual([c.ptTax(mh, 9000, 'men').month, c.ptTax(mh, 9000, 'men').year, c.ptTax(mh, 9000, 'men').special], [175, 2100, undefined]);
  assert.deepEqual([c.ptTax(mh, 18000, 'men').month, c.ptTax(mh, 18000, 'men').special, c.ptTax(mh, 18000, 'men').year], [200, { month: 'February', tax: 300 }, 2500]);
  assert.equal(c.ptTax(mh, 18000, 'women').year, 0);
  assert.equal(c.ptTax(mh, 25001, 'women').year, 2500);
  // Bands are inclusive at both ends: ₹15,000 is in the nil band, ₹15,001 is taxed (Andhra Pradesh, Telangana).
  const ap = { frame: 'monthly', slabs: [{ from: 0, to: 15000, tax: 0 }, { from: 15001, to: 20000, tax: 150 }, { from: 20001, tax: 200 }] };
  assert.deepEqual([c.ptTax(ap, 15000).month, c.ptTax(ap, 15001).month, c.ptTax(ap, 20001).year], [0, 150, 2400]);
  const mp = { frame: 'annual', slabs: [{ from: 0, to: 225000, tax: 0 }, { from: 225001, to: 300000, tax: 1500 }, { from: 300001, to: 400000, tax: 2000 }, { from: 400001, tax: 2500 }], annualSplit: { kind: 'twelfths', lastMonth: 'March' } };
  const top = c.ptTax(mp, 40000);
  assert.deepEqual([top.base, top.year, top.month, top.special], [480000, 2500, 208, { month: 'March', tax: 212 }]);
  const mid = c.ptTax(mp, 30000);
  assert.deepEqual([mid.year, mid.month, mid.special], [2000, 166, { month: 'March', tax: 174 }]);
  assert.deepEqual([c.ptTax(mp, 20000).year, c.ptTax(mp, 20000).month, c.ptTax(mp, 20000).special], [1500, 125, undefined]);
  const tn = { frame: 'half-yearly', slabs: [{ from: 0, to: 21000, tax: 0 }, { from: 21001, to: 30000, tax: 135 }, { from: 30001, to: 45000, tax: 315 }, { from: 45001, to: 60000, tax: 690 }, { from: 60001, to: 75000, tax: 1025 }, { from: 75001, tax: 1250 }] };
  assert.deepEqual([c.ptTax(tn, 12000).base, c.ptTax(tn, 12000).period, c.ptTax(tn, 12000).year], [72000, 1025, 2050]);
});

test('Labour Welfare Fund, fixed amounts: shares per period by headcount, wage bands, the employer minimum, the year', () => {
  // Maharashtra from June 2024: ₹25 and ₹75 a half-year.
  assert.deepEqual(c.lwfFixed({ period: 'half-year', bands: [{ worker: 25, employer: 75 }] }, 40), { band: { worker: 25, employer: 75 }, worker: 1000, employer: 3000, government: 0, deposit: 4000, periods: 2, year: 8000, yearEmployer: 6000, eachDeposit: 4000, deposits: 2 });
  // Madhya Pradesh from 30 Jan 2026: ₹10 and ₹50, the employer at least ₹2,500 a half-year.
  const mp = { period: 'half-year', bands: [{ worker: 10, employer: 50 }], employerMinimum: 2500 };
  assert.deepEqual([c.lwfFixed(mp, 10).employer, c.lwfFixed(mp, 60).employer, c.lwfFixed(mp, 0).employer], [2500, 3000, 0]);
  // Punjab: ₹5 and ₹20 a month; wage bands pick by monthly wage, inclusive.
  assert.equal(c.lwfFixed({ period: 'month', bands: [{ worker: 5, employer: 20 }] }, 3).year, 900);
  const banded = { period: 'year', bands: [{ upTo: 3000, worker: 6, employer: 18 }, { worker: 12, employer: 36 }], government: 10 };
  assert.deepEqual([c.lwfFixed(banded, 1, 3000).worker, c.lwfFixed(banded, 1, 3001).worker, c.lwfFixed(banded, 2, 3001).government], [6, 12, 20]);
});

test('Statutory bonus: ₹7,000 or the minimum wage, whichever is higher; 8⅓% to 20%; nothing above ₹21,000', () => {
  // Haryana unskilled: the minimum wage is the base.
  const hr = c.bonus(15220.71, 15220.71);
  assert.deepEqual([hr.eligible, hr.base, hr.yearWages, hr.minimum, hr.maximum], [true, 15220.71, 182648.52, 15220.71, 36529.7]);
  // Above ₹7,000 with a minimum wage below it: worked out on ₹7,000.
  const low = c.bonus(15000, 6500);
  assert.deepEqual([low.base, low.minimum, low.maximum], [7000, 7000, 16800]);
  // A worker paid more than the minimum wage is still worked out on the minimum wage.
  assert.equal(c.bonus(18000, 15220.71).base, 15220.71);
  // At or below ₹7,000 the actual wage is the base.
  assert.equal(c.bonus(6000, 15220.71).base, 6000);
  assert.deepEqual([c.bonus(25000, 15220.71).eligible, c.bonus(25000, 15220.71).maximum], [false, 0]);
  assert.equal(c.bonus(21000, 15220.71).eligible, true);
});

test('Gratuity: 15/26 of monthly wages per year; 5 years (1 for fixed-term); a part over six months counts; ₹20 lakh cap', () => {
  assert.equal(c.gratuity(15220.71, 5, 0).amount, 43905.89);
  const ft = c.gratuity(18000, 1, 7, 'fixed-term');
  assert.deepEqual([ft.due, ft.counted, ft.amount], [true, 2, 20769.23]);
  // A regular worker at 4 years 7 months: not due on the Code's text.
  assert.deepEqual([c.gratuity(18000, 4, 7).due, c.gratuity(18000, 4, 7).amount], [false, 0]);
  // Exactly six months does not count as a year.
  assert.equal(c.gratuity(26000, 5, 6).counted, 5);
  assert.equal(c.gratuity(26000, 5, 7).counted, 6);
  // Fixed-term under a year: not due. Death: due at any length of service with a counted year.
  assert.equal(c.gratuity(18000, 0, 11, 'fixed-term').due, false);
  assert.equal(c.gratuity(18000, 2, 0, 'death').amount, 20769.23);
  const big = c.gratuity(200000, 30, 0);
  assert.deepEqual([big.amount, big.capped], [2000000, true]);
});


test('Punjab LWF is worked out monthly and deposited twice a year; other funds deposit once a period', () => {
  const pb = c.lwfFixed({ period: 'month', dueMonths: [10, 4], bands: [{ worker: 5, employer: 20 }] }, 10);
  assert.deepEqual([pb.deposit, pb.eachDeposit, pb.deposits, pb.year], [250, 1500, 2, 3000]);
  const mp = c.lwfFixed({ period: 'half-year', dueMonths: [7, 1], bands: [{ worker: 10, employer: 50 }], employerMinimum: 2500 }, 10);
  assert.deepEqual([mp.deposit, mp.eachDeposit, mp.year], [2600, 2600, 5200]);
});

test('Tamil Nadu: Chennai charges its own rates on the same bands', async () => {
  const { ptStates } = await importTs('src/content/pt/index.ts');
  const tn = ptStates['tamil-nadu'];
  const chennai = tn.places.own[0].slabs;
  assert.deepEqual(chennai.map((s) => [s.from, s.to]), tn.slabs.map((s) => [s.from, s.to]));
  assert.equal(c.ptTax({ frame: 'half-yearly', slabs: tn.slabs }, 9000).period, 690);
  assert.equal(c.ptTax({ frame: 'half-yearly', slabs: chennai }, 9000).period, 930);
});
