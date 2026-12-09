import { formatPrice } from "../../../utils/format";

export default function OrderSummary({ totals, children }) {
  const { mrp, savings, shipping, total } = totals;

  return (
    <aside className="summary" aria-label="Order summary">
      <h2>Price details</h2>
      <dl>
        <div>
          <dt>Total MRP</dt>
          <dd>{formatPrice(mrp)}</dd>
        </div>
        <div>
          <dt>Discount</dt>
          <dd className="summary__save">−{formatPrice(savings)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{shipping === 0 ? "FREE" : formatPrice(shipping)}</dd>
        </div>
        <div className="summary__total">
          <dt>Total amount</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      {savings > 0 && (
        <p className="summary__note">
          You will save {formatPrice(savings)} on this order.
        </p>
      )}
      {children}
    </aside>
  );
}
