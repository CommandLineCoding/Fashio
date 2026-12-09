import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { pluralize } from "../utils/format";
import CartItemRow from "../features/cart/components/CartItemRow";
import CartSummary from "../features/cart/components/CartSummary";
import { removeFromBag, setQty } from "../features/cart/store/bagSlice";
import { toggleWishlist } from "../features/cart/store/wishlistSlice";
import { selectBagLines, summarize } from "../features/cart/store/selectors";
import { useToast } from "../features/notifications/useToast";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const lines = useSelector(selectBagLines);
  const wishIds = useSelector((s) => s.wishlist.ids);
  const totals = summarize(lines);
  const toast = useToast();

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

  // Saving for later moves the item to the wishlist and out of the bag.
  const saveForLater = ({ id, size }) => {
    if (!wishIds.includes(id)) dispatch(toggleWishlist(id));
    dispatch(removeFromBag({ id, size }));
    toast.success("Saved to your wishlist");
  };

  return (
    <div className="container page">
      <h1 className="page-title">
        My Bag{" "}
        <span className="muted">({pluralize(lines.length, "item")})</span>
      </h1>

      <div className="cart">
        <ul className="cart__lines">
          {lines.map((line) => (
            <CartItemRow
              key={`${line.id}-${line.size}`}
              line={line}
              wished={wishIds.includes(line.id)}
              onQtyChange={(qty) =>
                dispatch(setQty({ id: line.id, size: line.size, qty }))
              }
              onRemove={() => {
                dispatch(removeFromBag({ id: line.id, size: line.size }));
                toast.info("Removed from your bag");
              }}
              onSaveForLater={() => saveForLater(line)}
            />
          ))}
        </ul>

        <CartSummary totals={totals}>
          <button
            type="button"
            className="btn btn--brand btn--lg"
            onClick={() => navigate("/checkout")}
          >
            Place order
          </button>
        </CartSummary>
      </div>
    </div>
  );
}
