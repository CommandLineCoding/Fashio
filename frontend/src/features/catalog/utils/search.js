import { brands, productCategories, products } from "../data/catalog";

const MAX_PRODUCTS = 5;

// Autocomplete suggestions for a search term: matching products (most popular
// first), plus any categories and brands the term matches.
export function suggest(term) {
  const q = term.trim().toLowerCase();
  if (q.length < 2) return { products: [], categories: [], brands: [] };
  const words = q.split(/\s+/);

  const matchedProducts = products
    .filter((p) => {
      const hay = `${p.brand} ${p.name} ${p.category} ${p.color}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    })
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, MAX_PRODUCTS);

  return {
    products: matchedProducts,
    categories: productCategories
      .filter((c) => c.toLowerCase().includes(q))
      .slice(0, 2),
    brands: brands.filter((b) => b.toLowerCase().includes(q)).slice(0, 2),
  };
}
