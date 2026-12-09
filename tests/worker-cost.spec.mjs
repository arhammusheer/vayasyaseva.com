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

test('a ₹15,000 minimum wage: every charge the law asks for, a month and a day', () => {
  const r = w.workerCost(pay(12000, 3000), 15000, telanganaLike, w.defaultSwitches(telanganaLike));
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
  assert.equal(r.takeHome, 13086.83);
  assert.equal(r.belowMinimum, false);
});

test('allowances above half of pay count as wages, and the minimum wage is checked on wages', () => {
  const r = w.workerCost(
    pay(10000, 0, [
      { id: 'hra', label: 'HRA', amount: 8000, kind: 'excluded' },
      { id: 'conveyance', label: 'Conveyance', amount: 4000, kind: 'excluded' },
    ]),
    12000,
    {},
    w.defaultSwitches({}),
  );
  assert.equal(r.gross, 22000);
  assert.equal(r.addedBack, 1000, '₹12,000 of exclusions against half of ₹22,000');
  assert.equal(r.wages, 11000);
  assert.equal(charge(r.employer, 'esic').due, true, 'ESIC on wages, not on gross');
  assert.equal(r.belowMinimum, true);
});

test('above ₹21,000 of wages: no ESIC, no bonus, EPF on the ₹25,000 ceiling', () => {
  const r = w.workerCost(pay(30000, 0), 12000, {}, w.defaultSwitches({}));
  assert.equal(charge(r.employer, 'esic').due, false);
  assert.match(charge(r.employer, 'esic').why, /21,000/);
  assert.equal(charge(r.employer, 'bonus').due, false);
  assert.equal(charge(r.employer, 'epf').amount, 3250);
  assert.equal(r.epfCapped, true);
});

test('overtime stays out of wages and out of the leave day rate', () => {
  const r = w.workerCost(pay(13000, 0, [{ id: 'ot', label: 'Overtime', amount: 2600, kind: 'excluded', overtime: true }]), 13000, {}, w.defaultSwitches({}));
  assert.equal(r.wages, 13000);
  assert.equal(charge(r.employer, 'leave').amount, 650);
});

test('switches: everything off leaves the pay; Haryana caps the fund; low wages pay no ESIC share', () => {
  const off = { epf: false, pension: true, esic: false, bonus: false, bonusRate: 100 / 12, lwf: false, pt: false, gratuity: false, leave: false, holidays: false };
  const r = w.workerCost(pay(15000, 0), 15000, telanganaLike, off);
  assert.equal(r.month, 15000);
  assert.equal(r.takeHome, 15000);
  const h = w.workerCost(pay(20000, 0), 12000, { lwf: { kind: 'haryana' } }, w.defaultSwitches({ lwf: { kind: 'haryana' } }));
  assert.deepEqual([charge(h.worker, 'lwf').amount, charge(h.employer, 'lwf').amount], [35, 70]);
  const low = w.workerCost(pay(4500, 0), 4500, {}, w.defaultSwitches({}));
  assert.equal(charge(low.worker, 'esic').amount, 0, '₹4,500 ÷ 26 is under ₹176 a day');
  assert.equal(charge(low.employer, 'esic').amount, 147);
});

test('Punjab\'s flat development tax starts off; Karnataka\'s tax averages its February', () => {
  const pb = { pt: { kind: 'flat', month: 200 } };
  assert.equal(w.defaultSwitches(pb).pt, false);
  const ka = { pt: { kind: 'karnataka' } };
  const r = w.workerCost(pay(26000, 0), 12000, ka, w.defaultSwitches(ka));
  assert.equal(charge(r.worker, 'pt').amount, 208.33, '₹2,500 a year');
});
