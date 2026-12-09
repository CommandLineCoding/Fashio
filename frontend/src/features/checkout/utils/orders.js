// Builds an order record from the bag lines and checkout details.
export function buildOrder({ lines, address, payment, totals }) {
  return {
    id: `FSH${Date.now().toString().slice(-8)}`,
    placedAt: new Date().toISOString(),
    status: "confirmed",
    payment: payment.method,
    paymentLabel: payment.label,
    address,
    totals,
    items: lines.map(({ id, size, qty, product }) => ({
      id,
      size,
      qty,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.thumb ?? product.image,
    })),
  };
}
