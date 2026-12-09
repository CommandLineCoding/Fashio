import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Trash2 } from "lucide-react";
import OrderSummary from "../features/cart/components/OrderSummary";
import { formatPrice } from "../utils/format";
import { removeFromBag, setQty } from "../features/cart/store/bagSlice";
import { selectBagLines, summarize } from "../features/cart/store/selectors";

export default function Bag() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const lines = useSelector(selectBagLines);
  const totals = summarize(lines);

  if (!lines.length) {
    return (
      <div className="container page">
        <div className="empty">
          <h2>Your bag is empty</h2>
          <p>Add something you love and it will show up here.</p>
          <Link to="/shop/all" className="btn btn--brand btn--sm">
            Start shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <h1 className="page-title">
        My Bag <span className="muted">({lines.length} items)</span>
      </h1>

      <div className="cart">
        <ul className="cart__lines">
          {lines.map(({ id, size, qty, product }) => (
            <li key={`${id}-${size}`} className="line">
              <Link to={`/product/${id}`} className="line__img">
                <img src={product.image} alt="" />
              </Link>
              <div className="line__info">
                <p className="product__brand">{product.brand}</p>
                <Link to={`/product/${id}`} className="line__name">
                  {product.name}
                </Link>
                <p className="muted">Size: {size}</p>
                <p className="product__price">
                  <strong>{formatPrice(product.price)}</strong>
                  <s>{formatPrice(product.mrp)}</s>
                  <span className="chip-off">{product.discount}% OFF</span>
                </p>
                <div className="line__controls">
                  <label>
                    <span className="sr-only">Quantity</span>
                    <select
                      value={qty}
                      onChange={(e) =>
                        dispatch(setQty({ id, size, qty: +e.target.value }))
                      }
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          Qty: {n}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    className="line__remove"
                    onClick={() => dispatch(removeFromBag({ id, size }))}
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <OrderSummary totals={totals}>
          <button
            type="button"
            className="btn btn--brand btn--lg"
            onClick={() => navigate("/checkout")}
          >
            Place order
          </button>
        </OrderSummary>
      </div>
    </div>
  );
}
