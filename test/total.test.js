const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('../src/total');

test('calculateTotal applies discount to the whole subtotal, not just the first item', () => {
  const result = calculateTotal(
    [
      { price: 10, qty: 2 },
      { price: 50, qty: 1 },
      { price: 5, qty: 4 }
    ],
    20
  );
  assert.strictEqual(result.subtotal, 90);
  assert.strictEqual(result.discount, 18);
  assert.strictEqual(result.total, 72);
});

test('calculateTotal with a single item still works', () => {
  const result = calculateTotal([{ price: 20, qty: 3 }], 10);
  assert.strictEqual(result.subtotal, 60);
  assert.strictEqual(result.discount, 6);
  assert.strictEqual(result.total, 54);
});
