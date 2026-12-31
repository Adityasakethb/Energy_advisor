const test = require('node:test');
const assert = require('node:assert');
const { add } = require('../src/mathUtils');
const { capitalize } = require('../src/stringUtils');
const { sum, isEven } = require('../src/arrayUtils');
const { isAdult } = require('../src/validators');
const { applyDiscount } = require('../src/discount');

test('add sums two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('capitalize uppercases the first letter', () => {
  assert.strictEqual(capitalize('hello'), 'Hello');
});

test('sum adds all array elements', () => {
  assert.strictEqual(sum([1, 2, 3]), 6);
});

test('isEven reports even numbers', () => {
  assert.strictEqual(isEven(4), true);
  assert.strictEqual(isEven(3), false);
});

test('isAdult treats 18 as an adult', () => {
  assert.strictEqual(isAdult(18), true);
});

test('applyDiscount takes a percentage off the price', () => {
  assert.strictEqual(applyDiscount(200, 10), 180);
});
