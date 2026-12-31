function applyDiscount(price, pct) {
  return price - (price * pct / 100);
}
module.exports = { applyDiscount };
