import { formatPrice } from "../../../utils/format";
import AddressCard from "../../profile/components/AddressCard";

// Step 2: read-only review of the address and the items before paying.
export default function ReviewStep({
  address,
  lines,
  onChangeAddress,
  onBack,
  onContinue,
}) {
  return (
    <div className="review">
      <section aria-labelledby="review-address">
        <div className="review__head">
          <h3 id="review-address">Delivering to</h3>
          <button
            type="button"
            className="link-button"
            onClick={onChangeAddress}
          >
            Change
          </button>
        </div>
        <AddressCard address={address} />
      </section>

      <section aria-labelledby="review-items">
        <h3 id="review-items">Items in your order</h3>
        <ul className="review__items">
          {lines.map(({ id, size, qty, product }) => (
            <li key={`${id}-${size}`}>
              <img src={product.image} alt="" width="56" height="70" />
              <div>
                <p className="product__brand">{product.brand}</p>
                <p>{product.name}</p>
                <p className="muted">
                  Size {size} · Qty {qty}
                </p>
              </div>
              <strong>{formatPrice(product.price * qty)}</strong>
            </li>
          ))}
        </ul>
        <p className="muted">Estimated delivery in 3–5 days.</p>
      </section>

      <div className="step-actions">
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={onBack}
        >
          Back
        </button>
        <button
          type="button"
          className="btn btn--brand btn--sm"
          onClick={onContinue}
        >
          Continue to payment
        </button>
      </div>
    </div>
  );
}
