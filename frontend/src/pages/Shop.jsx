import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import ProductGrid from "../features/catalog/components/ProductGrid";
import ShopFilters from "../features/catalog/components/ShopFilters";
import { useProducts } from "../features/catalog/hooks/useProducts";
import {
  sections,
  sortOptions,
} from "../features/catalog/utils/filterProducts";
import NotFound from "./NotFound";

export default function Shop() {
  const { section = "all" } = useParams();
  const known = Object.hasOwn(sections, section);
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const { products: results, loading } = useProducts(
    known ? section : "all",
    params,
  );

  if (!known) return <NotFound />;

  const q = params.get("q");
  const title = q ? `Results for “${q}”` : sections[section].title;

  // Every filter lives in the URL so views can be shared and survive reloads.
  const updateParams = (updates) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(updates)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next, { replace: true });
  };

  const clearFilters = () => {
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    setParams(next, { replace: true });
  };

  return (
    <div className="container shop">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{sections[section].title}</span>
      </nav>

      <div className="shop__head">
        <div>
          <h1 className="page-title">{title}</h1>
          <p className="muted" aria-live="polite">
            {loading
              ? "Loading products…"
              : `${results.length} ${results.length === 1 ? "item" : "items"}`}
          </p>
        </div>
        <div className="shop__tools">
          <button
            type="button"
            className="shop__filter-btn"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((v) => !v)}
          >
            <SlidersHorizontal size={18} /> Filters
          </button>
          <label className="sort">
            <span className="sr-only">Sort by</span>
            <select
              value={params.get("sort") ?? "relevance"}
              onChange={(e) => updateParams({ sort: e.target.value })}
            >
              {sortOptions.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="shop__body">
        <aside className={`shop__aside${showFilters ? " is-open" : ""}`}>
          <ShopFilters
            params={params}
            onChange={updateParams}
            onClear={clearFilters}
          />
        </aside>

        {loading || results.length ? (
          <ProductGrid products={results} loading={loading} />
        ) : (
          <div className="empty">
            <h2>No products found</h2>
            <p>Try removing a filter or searching for something else.</p>
            <button
              type="button"
              className="btn btn--brand btn--sm"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
