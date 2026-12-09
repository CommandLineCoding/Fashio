import { useState } from "react";
import ProductGrid from "../../catalog/components/ProductGrid";
import { getSellerProducts } from "../../catalog/data/catalog";
import { sortOptions } from "../../catalog/utils/filterProducts";

const sorters = {
  relevance: () => 0,
  popularity: (a, b) => b.reviewCount - a.reviewCount,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  discount: (a, b) => b.discount - a.discount,
  rating: (a, b) => b.rating - a.rating,
};

// "Products by this seller" grid with its own sort control.
export default function SellerProducts({ seller }) {
  const [sort, setSort] = useState("relevance");
  const items = [...getSellerProducts(seller.id)].sort(sorters[sort]);

  return (
    <section className="section" aria-labelledby="seller-products-title">
      <div className="seller-products__head">
        <h2 id="seller-products-title" className="page-title page-title--sm">
          Products by {seller.name}{" "}
          <span className="muted">({items.length})</span>
        </h2>
        <label className="sort">
          <span className="sr-only">Sort products</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {sortOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ProductGrid products={items} className="shop__grid shop__grid--wide" />
    </section>
  );
}
