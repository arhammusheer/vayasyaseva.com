// What one worker costs (src/content/worker-cost.ts), against figures worked
// out by hand from each scheme's rule: EPF and ESIC rounding, bonus on the
// minimum wage, the half-of-pay rule, leave at one day in twenty, holidays,
// and the welfare fund and professional tax averaged over the year.
import assert from 'node:assert/strict';
import test from 'node:test';
import { importTs } from '../scripts/lib/register-ts.mjs';

const w = await importTs('src/content/worker-cost.ts');

const pay = (basic, vda, extra = []) => [...w.minimumPay(basic, vda), ...extra];
const pt = { kind: 'slabs', rule: { frame: 'monthly', slabs: [{ from: 0, to: 15000, tax: 0 }, { from: 15001, to: 20000, tax: 150 }, { from: 20001, tax: 200 }] } };
const telanganaLike = { pt, lwf: { kind: 'fixed', scheme: { period: 'year', bands: [{ worker: 2, employer: 5 }] } }, holidays: 8 };
const charge = (list, id) => list.find((c) => c.id === id);
/** A component a month, ticked the way the codes tick its nature. */
const line = (id, label, amount, nature = 'wages', basis = 'month') => ({ id, label, basis, value: amount, nature, counts: w.lawCounts(nature) });

test('a ₹15,000 minimum wage: every charge the law asks for, a month and a day', () => {
  const r = w.workerCost(pay(12000, 3000), 15000, telanganaLike, w.defaultSettings(telanganaLike));
  assert.equal(r.gross, 15000);
  assert.equal(r.wages, 15000);
  assert.equal(charge(r.employer, 'epf').amount, 1950, '12% + EDLI 0.5% + admin 0.5%');
  assert.equal(charge(r.employer, 'esic').amount, 488, '3.25% rounded up');
  assert.equal(charge(r.employer, 'bonus').amount, 1250, '8⅓% of a year on the minimum wage, a twelfth');
  assert.equal(charge(r.employer, 'leave').amount, 750, 'one day in twenty: 1.3 days a month');
  assert.equal(charge(r.employer, 'holidays').amount, 384.62, 'eight days a year');
  assert.equal(charge(r.employer, 'lwf').amount, 0.42, '₹5 a year');
  assert.equal(charge(r.employer, 'gratuity').on, false, 'gratuity starts off');
  assert.equal(charge(r.employer, 'gratuity').amount, 721.15, 'but is worked out: ÷ 26 × 15 ÷ 12');
  assert.equal(r.onTop, 4823.04);
  assert.equal(r.month, 19823.04);
  assert.equal(r.day, 762.42);
  assert.equal(r.year, 237876.48);
  assert.equal(charge(r.worker, 'esic').amount, 113);
  assert.equal(charge(r.worker, 'pt').amount, 0, 'below the first taxed band');
  assert.equal(r.inHand, 13086.83);
  assert.equal(r.belowMinimum, false);
});

test('allowances above half of pay count as wages, and the minimum wage is checked on wages', () => {
  const r = w.workerCost(
    pay(10000, 0, [
      line('hra', 'HRA', 8000, 'excluded'),
      line('conveyance', 'Conveyance', 4000, 'excluded'),
    ]),
    12000,
    {},
    w.defaultSettings({}),
  );
  assert.equal(r.gross, 22000);
  assert.equal(r.addedBack, 1000, '₹12,000 of exclusions against half of ₹22,000');
  assert.equal(r.wages, 11000);
  assert.equal(charge(r.employer, 'esic').due, true, 'ESIC on wages, not on gross');
  assert.equal(r.belowMinimum, true);
});

test('above ₹21,000 of wages: no ESIC, no bonus, EPF on the ₹25,000 ceiling', () => {
  const r = w.workerCost(pay(30000, 0), 12000, {}, w.defaultSettings({}));
  assert.equal(charge(r.employer, 'esic').due, false);
  assert.match(charge(r.employer, 'esic').why, /21,000/);
  assert.equal(charge(r.employer, 'bonus').due, false);
  assert.equal(charge(r.employer, 'epf').amount, 3250);
  assert.equal(r.epfCapped, true);
});

test('overtime stays out of wages and out of the leave day rate', () => {
  const r = w.workerCost(pay(13000, 0, [line('ot', 'Overtime', 2600, 'overtime')]), 13000, {}, w.defaultSettings({}));
  assert.equal(r.wages, 13000);
  assert.equal(charge(r.employer, 'leave').amount, 650);
});

test('switches: everything off leaves the pay; Haryana caps the fund; low wages pay no ESIC share', () => {
  const off = { ...w.defaultSettings({}), epf: false, esic: false, bonus: false, lwf: false, pt: false, gratuity: false, leave: false, holidays: false };
  const r = w.workerCost(pay(15000, 0), 15000, telanganaLike, off);
  assert.equal(r.month, 15000);
  assert.equal(r.inHand, 15000);
  const h = w.workerCost(pay(20000, 0), 12000, { lwf: { kind: 'haryana' } }, w.defaultSettings({ lwf: { kind: 'haryana' } }));
  assert.deepEqual([charge(h.worker, 'lwf').amount, charge(h.employer, 'lwf').amount], [35, 70]);
  const low = w.workerCost(pay(4500, 0), 4500, {}, w.defaultSettings({}));
  assert.equal(charge(low.worker, 'esic').amount, 0, '₹4,500 ÷ 26 is under ₹176 a day');
  assert.equal(charge(low.employer, 'esic').amount, 147);
});

test('Punjab\'s flat development tax starts off; Karnataka\'s tax averages its February', () => {
  const pb = { pt: { kind: 'flat', month: 200 } };
  assert.equal(w.defaultSettings(pb).pt, false);
  const ka = { pt: { kind: 'karnataka' } };
  const r = w.workerCost(pay(26000, 0), 12000, ka, w.defaultSettings(ka));
  assert.equal(charge(r.worker, 'pt').amount, 208.33, '₹2,500 a year');
});

test('each component counts where its ticks say, and each scheme holds to half of pay on what it leaves out', () => {
  const special = { ...line('special', 'Special allowance', 6000), counts: { ...w.lawCounts('wages'), epf: false } };
  const r = w.workerCost(pay(10000, 0, [special]), 10000, {}, w.defaultSettings({}));
  assert.equal(r.gross, 16000);
  assert.equal(r.bases.esic.wages, 16000, 'ESIC keeps the allowance');
  assert.equal(r.bases.epf.counted, 10000, 'EPF leaves it out');
  assert.equal(r.bases.epf.wages, 10000, '₹6,000 left out is under half of ₹16,000');
  assert.equal(r.wages, 16000, 'the minimum wage is checked on wages as the codes count them');
  const big = { ...special, value: 14000 };
  const r2 = w.workerCost(pay(10000, 0, [big]), 10000, {}, w.defaultSettings({}));
  assert.equal(r2.bases.epf.addedBack, 2000, '₹14,000 left out against half of ₹24,000');
});

test('components a day, a share of basic + DA, and hours of overtime; days paid move the day rate', () => {
  const comps = [
    ...w.minimumPay(12000, 1000),
    { ...line('hra', 'HRA', 10, 'excluded', 'basicDa') },
    { ...line('att', 'Attendance', 20, 'wages', 'day') },
    { ...line('ot', 'Overtime', 8, 'overtime', 'otHours') },
  ];
  const r = w.workerCost(comps, 13000, {}, w.defaultSettings({}));
  const amount = (id) => r.lines.find((l) => l.id === id).amount;
  assert.equal(amount('hra'), 1300);
  assert.equal(amount('att'), 520, '₹20 × 26 days');
  assert.equal(amount('ot'), 1000, '₹13,000 ÷ 26 ÷ 8 × 2 × 8 hours');
  const r30 = w.workerCost(comps, 13000, {}, { ...w.defaultSettings({}), days: 30 });
  assert.equal(r30.lines.find((l) => l.id === 'att').amount, 600);
  assert.equal(r30.day, Math.round((r30.month / 30) * 100) / 100, 'the month over 30 days');
});

test('EPF on full wages, bonus on full wages paid monthly, leave and holiday days set by hand', () => {
  const r = w.workerCost(pay(30000, 0), 12000, {}, { ...w.defaultSettings({}), epfOn: 'full' });
  assert.equal(charge(r.employer, 'epf').amount, 3600 + 125 + 150, '12% of ₹30,000, EDLI on the ceiling, admin on all');
  assert.equal(charge(r.worker, 'epf').amount, 3600);
  const s = { ...w.defaultSettings({}), bonusOn: 'full', bonusPaid: 'month', bonusRate: 10, leaveDays: 12, holidayDays: 10, holidays: true };
  const b = w.workerCost(pay(15000, 0), 12000, {}, s);
  assert.equal(charge(b.employer, 'bonus').amount, 1500);
  assert.equal(b.bonusWithPay, 1500);
  assert.equal(charge(b.employer, 'leave').amount, 576.92, '₹15,000 ÷ 26 × 12 days ÷ 12');
  assert.equal(charge(b.employer, 'holidays').amount, 480.77);
});

test('costs the employer adds and deductions from pay, a month or a year', () => {
  const r = w.workerCost(pay(15000, 0), 15000, {}, w.defaultSettings({}), {
    costs: [{ id: 'ins', label: 'Insurance', amount: 1200, per: 'year' }, { id: 'u', label: 'Uniform', amount: 150, per: 'month' }],
    deductions: [{ id: 'canteen', label: 'Canteen', amount: 300, per: 'month' }],
  });
  const base = w.workerCost(pay(15000, 0), 15000, {}, w.defaultSettings({}));
  assert.equal(r.onTop, base.onTop + 250);
  assert.equal(r.inHand, base.inHand - 300);
});

test('leave and holiday days cleared to 0 cost nothing but stay due, so their options stay open', () => {
  const rules = { holidays: 8 };
  const r = w.workerCost(pay(15000, 0), 15000, rules, { ...w.defaultSettings(rules), leaveDays: 0, holidayDays: 0 });
  assert.deepEqual([charge(r.employer, 'leave').due, charge(r.employer, 'leave').amount], [true, 0]);
  assert.deepEqual([charge(r.employer, 'holidays').due, charge(r.employer, 'holidays').amount], [true, 0]);
  const none = w.workerCost(pay(15000, 0), 15000, {}, w.defaultSettings({}));
  assert.equal(charge(none.employer, 'holidays').due, false, 'no holidays law and none set by hand');
});
