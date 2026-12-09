import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { CircleCheck } from "lucide-react";
import NotFound from "./NotFound";
import { formatPrice } from "../utils/format";

export default function OrderSuccess() {
  const { id } = useParams();
  const order = useSelector((s) => s.orders.list.find((o) => o.id === id));

  if (!order) return <NotFound />;

  const { address, items, totals, payment, paymentLabel } = order;

  return (
    <div className="container page success">
      <CircleCheck size={64} className="success__icon" aria-hidden="true" />
      <h1 className="page-title">Order placed successfully!</h1>
      <p className="muted">
        Order ID <strong>{order.id}</strong> · Estimated delivery in 3–5 days
      </p>

      <div className="panel success__panel">
        <ul>
          {items.map((it) => (
            <li key={`${it.id}-${it.size}`} className="success__item">
              <img
                src={it.image}
                alt=""
                width="64"
                height="80"
                loading="lazy"
              />
              <div>
                <p className="product__brand">{it.brand}</p>
                <p>{it.name}</p>
                <p className="muted">
                  Size {it.size} · Qty {it.qty}
                </p>
              </div>
              <strong>{formatPrice(it.price * it.qty)}</strong>
            </li>
          ))}
        </ul>
        <div className="success__meta">
          <div>
            <h2>Delivering to</h2>
            <p>
              {address.name}, {address.address}, {address.city}, {address.state}{" "}
              – {address.pincode}
            </p>
          </div>
          <div>
            <h2>Payment</h2>
            <p>
              {paymentLabel ??
                (payment === "cod"
                  ? "Cash on delivery"
                  : payment.toUpperCase())}{" "}
              · {formatPrice(totals.total)}
            </p>
          </div>
        </div>
      </div>

      <div className="success__actions">
        <Link to="/account/orders" className="btn btn--outline btn--sm">
          View my orders
        </Link>
        <Link to="/shop/all" className="btn btn--brand btn--sm">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
