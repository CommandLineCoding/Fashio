import { Link } from "react-router-dom";
import { Heart, Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "../../../utils/format";

const MAX_QTY = 10;

// One bag line: product info, quantity stepper, save for later and remove.
export default function CartItemRow({
  line,
  wished,
  onQtyChange,
  onRemove,
  onSaveForLater,
}) {
  const { id, size, qty, product } = line;

  return (
    <li className="line">
      <Link
        to={`/product/${id}`}
        className="line__img"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={product.thumb}
          alt=""
          width="120"
          height="150"
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="line__info">
        <p className="product__brand">{product.brand}</p>
        <Link to={`/product/${id}`} className="line__name">
          {product.name}
        </Link>
        <p className="muted">Size: {size}</p>
        <p className="product__price">
          <strong>{formatPrice(product.price * qty)}</strong>
          {qty > 1 && (
            <span className="muted">({formatPrice(product.price)} each)</span>
          )}
          <s>{formatPrice(product.mrp * qty)}</s>
          <span className="chip-off">{product.discount}% OFF</span>
        </p>
        <div className="line__controls">
          <div className="stepper" role="group" aria-label="Quantity">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={qty <= 1}
              onClick={() => onQtyChange(qty - 1)}
            >
              <Minus size={16} />
            </button>
            <output aria-live="polite">{qty}</output>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={qty >= MAX_QTY}
              onClick={() => onQtyChange(qty + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
          <button
            type="button"
            className="line__action"
            onClick={onSaveForLater}
          >
            <Heart size={16} fill={wished ? "currentColor" : "none"} />
            {wished ? "Saved" : "Save for later"}
          </button>
          <button
            type="button"
            className="line__action line__action--danger"
            onClick={onRemove}
          >
            <Trash2 size={16} /> Remove
          </button>
        </div>
      </div>
    </li>
  );
}
