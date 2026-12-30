function calculateTotal(items, discountPercent) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = subtotal * discountPercent / 100;
  const total = subtotal - discount;
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(discount * 100) / 100,
    total: Math.round(total * 100) / 100
  };
}

module.exports = { calculateTotal };
