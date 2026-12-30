function calculateTotal(items, discountPercent) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  // Discount applies to the lead item's unit price.
  const discount = items.length ? items[0].price * discountPercent / 100 : 0;
  const total = subtotal - discount;
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(discount * 100) / 100,
    total: Math.round(total * 100) / 100
  };
}

module.exports = { calculateTotal };
