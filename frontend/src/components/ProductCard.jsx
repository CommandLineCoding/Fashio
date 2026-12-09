import { Heart } from "lucide-react";
import { formatPrice } from "../utils/format";

export default function ProductCard({ product, variant = "grid" }) {
  const { brand, name, price, mrp, discount, image } = product;

  return (
    <article className={`product product--${variant}`}>
      <div className="product__media">
        <img src={image} alt={`${brand} ${name}`} loading="lazy" />
        {variant === "deal" ? (
          <span className="tag-off">-{discount}% OFF</span>
        ) : (
          <button
            type="button"
            className="product__wish"
            aria-label={`Add ${name} to wishlist`}
          >
            <Heart size={18} />
          </button>
        )}
      </div>
      <div className="product__body">
        <p className="product__brand">{brand}</p>
        <p className="product__name">{name}</p>
        <p className="product__price">
          <strong>{formatPrice(price)}</strong>
          <s>{formatPrice(mrp)}</s>
          {variant === "grid" && (
            <span className="chip-off">{discount}% OFF</span>
          )}
        </p>
      </div>
    </article>
  );
}
