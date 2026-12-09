import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductCard from "../features/catalog/components/ProductCard";
import { pluralize } from "../utils/format";
import { getProduct } from "../features/catalog/data/catalog";

export default function Wishlist() {
  const ids = useSelector((s) => s.wishlist.ids);
  const items = ids.map(getProduct).filter(Boolean);

  return (
    <div className="container page">
      <h1 className="page-title">
        My Wishlist{" "}
        <span className="muted">({pluralize(items.length, "item")})</span>
      </h1>

      {items.length ? (
        <div className="trending page__grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>Your wishlist is empty</h2>
          <p>Tap the heart on any product to save it here.</p>
          <Link to="/shop/trending" className="btn btn--brand btn--sm">
            Discover trending
          </Link>
        </div>
      )}
    </div>
  );
}
