const test = require('node:test');
const assert = require('node:assert/strict');
const abs = require('./abs');

test('returns the absolute value of JavaScript numbers', () => {
  assert.equal(abs(7), 7);
  assert.equal(abs(-7), 7);
  assert.equal(abs(2.5), 2.5);
  assert.equal(abs(-2.5), 2.5);
  assert.ok(Object.is(abs(0), 0));
  assert.ok(Object.is(abs(-0), 0));
  assert.equal(abs(Infinity), Infinity);
  assert.equal(abs(-Infinity), Infinity);
  assert.ok(Number.isNaN(abs(NaN)));
});
