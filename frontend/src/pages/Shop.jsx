import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import ProductCard from "../features/catalog/components/ProductCard";
import ShopFilters from "../features/catalog/components/ShopFilters";
import NotFound from "./NotFound";
import { products } from "../features/catalog/data/catalog";
import {
  filterProducts,
  sections,
  sortOptions,
} from "../features/catalog/utils/filterProducts";

export default function Shop() {
  const { section = "all" } = useParams();
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  if (!Object.hasOwn(sections, section)) return <NotFound />;

  const results = filterProducts(products, section, params);
  const q = params.get("q");
  const title = q ? `Results for “${q}”` : sections[section].title;

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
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
          <p className="muted">
            {results.length} {results.length === 1 ? "item" : "items"}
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
              onChange={(e) => setParam("sort", e.target.value)}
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
            onChange={setParam}
            onClear={clearFilters}
          />
        </aside>

        {results.length ? (
          <div className="shop__grid">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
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
