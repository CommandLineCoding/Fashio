import { useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingBag, X } from "lucide-react";
import { useDialog } from "../../../hooks/useDialog";
import { formatPrice } from "../../../utils/format";
import { removeFromBag } from "../store/bagSlice";
import { closeCart } from "../store/cartDrawerSlice";
import { selectBagLines, summarize } from "../store/selectors";
import { useToast } from "../../notifications/useToast";

// Slide-in mini cart opened from the header bag button.
export default function CartDrawer() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.cartDrawer.open);
  const lines = useSelector(selectBagLines);
  const totals = summarize(lines);
  const panelRef = useRef(null);
  const toast = useToast();
  const close = useCallback(() => dispatch(closeCart()), [dispatch]);

  useDialog({ open, onClose: close, containerRef: panelRef });

  if (!open) return null;

  return (
    <div className="drawer">
      <div className="drawer__scrim" onClick={close} aria-hidden="true" />
      <div
        ref={panelRef}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
      >
        <header className="drawer__head">
          <h2 id="drawer-title">
            My Bag <span className="muted">({lines.length})</span>
          </h2>
          <button
            type="button"
            className="drawer__close"
            aria-label="Close bag"
            onClick={close}
          >
            <X size={22} />
          </button>
        </header>

        {lines.length ? (
          <>
            <ul className="drawer__lines">
              {lines.map(({ id, size, qty, product }) => (
                <li key={`${id}-${size}`} className="mini">
                  <Link to={`/product/${id}`} onClick={close}>
                    <img src={product.thumb} alt="" width="64" height="80" />
                  </Link>
                  <div className="mini__info">
                    <p className="product__brand">{product.brand}</p>
                    <p className="mini__name">{product.name}</p>
                    <p className="muted">
                      Size {size} · Qty {qty}
                    </p>
                    <p>
                      <strong>{formatPrice(product.price * qty)}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    className="mini__remove"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => {
                      dispatch(removeFromBag({ id, size }));
                      toast.info("Removed from your bag");
                    }}
                  >
                    <X size={16} />
                  </button>
                </li>
              ))}
            </ul>
            <footer className="drawer__foot">
              <p className="drawer__subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(totals.subtotal)}</strong>
              </p>
              <p className="muted">
                {totals.shipping === 0
                  ? "You get free delivery."
                  : `Delivery ${formatPrice(totals.shipping)} — free above ${formatPrice(1999)}.`}
              </p>
              <Link
                to="/cart"
                className="btn btn--outline btn--lg"
                onClick={close}
              >
                View bag
              </Link>
              <Link
                to="/checkout"
                className="btn btn--brand btn--lg"
                onClick={close}
              >
                Checkout
              </Link>
            </footer>
          </>
        ) : (
          <div className="drawer__empty">
            <ShoppingBag size={40} aria-hidden="true" />
            <p>Your bag is empty.</p>
            <Link
              to="/shop/all"
              className="btn btn--brand btn--sm"
              onClick={close}
            >
              Start shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
