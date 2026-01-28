const calculateTotals = (items, discount = 0) => {
  let subtotal = 0;
  let totalTax = 0;

  const processedItems = items.map(item => {
    const itemSubtotal = item.price * item.quantity;
    const taxAmount = (itemSubtotal * item.taxRate) / 100;
    const total = itemSubtotal + taxAmount;

    subtotal += itemSubtotal;
    totalTax += taxAmount;

    return {
      ...item,
      taxAmount,
      total
    };
  });

  const totalAmount = subtotal + totalTax - discount;

  return {
    items: processedItems,
    subtotal,
    totalTax,
    totalAmount
  };
};

module.exports = calculateTotals;
