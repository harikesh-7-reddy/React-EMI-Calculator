import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi, validate } from '../src/emi.js';
const sample = { amount: '500000', rate: '10', tenure: '36' };
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.005, `${actual} != ${expected}`);

test('standard loan', () => {
  const result = calculateEmi(sample);
  close(result.emi, 16133.59);
  close(result.totalInterest, 80809.37);
});
test('zero interest', () => {
  const result = calculateEmi({ amount: 120000, rate: 0, tenure: 12 });
  close(result.emi, 10000);
  close(result.totalInterest, 0);
});
test('one month', () => {
  const result = calculateEmi({ amount: 12000, rate: 12, tenure: 1 });
  close(result.emi, 12120);
  close(result.totalInterest, 120);
});
test('tiny interest is numerically stable', () => {
  close(calculateEmi({ amount: 120000, rate: 1e-12, tenure: 12 }).emi, 10000);
});
test('invalid and empty amount', () => {
  for (const amount of ['', ' ', 0, -1, 0.001, 1e10, 'abc', Infinity]) {
    assert.ok(validate({ ...sample, amount }).amount);
  }
});
test('invalid and empty interest', () => {
  for (const rate of ['', -1, 101, 'abc', Infinity]) assert.ok(validate({ ...sample, rate }).rate);
});
test('invalid and empty tenure', () => {
  for (const tenure of ['', 0, -1, 1.5, 601, 'abc']) assert.ok(validate({ ...sample, tenure }).tenure);
});
test('valid limits and invalid calculation', () => {
  assert.deepEqual(validate({ amount: 0.01, rate: 0, tenure: 1 }), {});
  assert.deepEqual(validate({ amount: 1e9, rate: 100, tenure: 600 }), {});
  assert.throws(() => calculateEmi({ ...sample, tenure: 0 }));
});
