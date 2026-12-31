const test = require('node:test');
const assert = require('node:assert');
const { formatMoney } = require('../src/formatters');

test('formatMoney formats with two decimals', () => {
  assert.strictEqual(formatMoney(5), '$5.00');
});
