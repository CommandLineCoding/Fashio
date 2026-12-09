import { getProduct } from "../../catalog/data/catalog";

export const selectBagCount = (s) =>
  s.bag.lines.reduce((sum, l) => sum + l.qty, 0);

export const selectWishlistCount = (s) => s.wishlist.ids.length;

export const selectIsWished = (id) => (s) => s.wishlist.ids.includes(id);

// Bag lines joined with product data; lines for unknown products are skipped.
export const selectBagLines = (s) =>
  s.bag.lines
    .map((l) => ({ ...l, product: getProduct(l.id) }))
    .filter((l) => l.product);

export function summarize(lines) {
  const mrp = lines.reduce((t, l) => t + l.product.mrp * l.qty, 0);
  const subtotal = lines.reduce((t, l) => t + l.product.price * l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 1999 ? 0 : 99;
  return {
    mrp,
    subtotal,
    savings: mrp - subtotal,
    shipping,
    total: subtotal + shipping,
  };
}
