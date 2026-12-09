import { createSelector } from "@reduxjs/toolkit";
import { getProduct } from "../../catalog/data/catalog";

export const FREE_DELIVERY_ABOVE = 1999;
export const DELIVERY_FEE = 99;
// Listed prices include GST; this is only used to show an estimate.
export const GST_RATE = 0.12;

export const selectBagCount = (s) =>
  s.bag.lines.reduce((sum, l) => sum + l.qty, 0);

export const selectWishlistCount = (s) => s.wishlist.ids.length;

export const selectIsWished = (id) => (s) => s.wishlist.ids.includes(id);

// Bag lines joined with product data; lines for unknown products are skipped.
// Memoized so components only re-render when the bag actually changes.
export const selectBagLines = createSelector([(s) => s.bag.lines], (lines) =>
  lines
    .map((l) => ({ ...l, product: getProduct(l.id) }))
    .filter((l) => l.product),
);

export function summarize(lines) {
  const mrp = lines.reduce((t, l) => t + l.product.mrp * l.qty, 0);
  const subtotal = lines.reduce((t, l) => t + l.product.price * l.qty, 0);
  const shipping =
    subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  const total = subtotal + shipping;
  return {
    mrp,
    subtotal,
    savings: mrp - subtotal,
    shipping,
    total,
    // GST already included in the prices (estimate)
    tax: Math.round(subtotal - subtotal / (1 + GST_RATE)),
  };
}
