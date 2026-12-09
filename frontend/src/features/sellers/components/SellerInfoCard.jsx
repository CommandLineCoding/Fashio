import { Link } from "react-router-dom";
import { ChevronRight, Star, Store } from "lucide-react";
import { getSellerProducts } from "../../catalog/data/catalog";

// Compact "Sold by" card for the product page.
export default function SellerInfoCard({ seller }) {
  const count = getSellerProducts(seller.id).length;

  return (
    <Link to={`/sellers/${seller.id}`} className="seller-card">
      <span className="seller-card__avatar" aria-hidden="true">
        <Store size={22} />
      </span>
      <span className="seller-card__body">
        <span className="seller-card__label">Sold by</span>
        <strong>{seller.name}</strong>
        <span className="seller-card__meta">
          <Star size={13} fill="currentColor" aria-hidden="true" />
          {seller.rating.toFixed(1)} · {count} products
        </span>
      </span>
      <ChevronRight size={20} aria-hidden="true" />
    </Link>
  );
}
