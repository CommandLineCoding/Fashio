import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import OrderStatusBadge from "../../features/checkout/components/OrderStatusBadge";
import {
  STATUS_FILTERS,
  matchesFilter,
} from "../../features/checkout/utils/status";
import { formatPrice, pluralize } from "../../utils/format";

const dateFmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

export default function AccountOrders() {
  const orders = useSelector((s) => s.orders.list);
  const [filter, setFilter] = useState("all");
  const visible = orders.filter((o) => matchesFilter(o, filter));

  return (
    <>
      <div className="panel__head">
        <h2 className="panel__title">My orders</h2>
        {orders.length > 0 && (
          <label className="sort">
            <span className="sr-only">Filter orders</span>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              {STATUS_FILTERS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {visible.length ? (
        <ul className="orders">
          {visible.map((o) => (
            <li key={o.id} className="order">
              <div className="order__top">
                <div>
                  <p className="order__id">Order {o.id}</p>
                  <p className="muted">
                    Placed on {dateFmt.format(new Date(o.placedAt))} ·{" "}
                    {pluralize(
                      o.items.reduce((n, i) => n + i.qty, 0),
                      "item",
                    )}
                  </p>
                </div>
                <div className="order__right">
                  <OrderStatusBadge order={o} />
                  <strong>{formatPrice(o.totals.total)}</strong>
                </div>
              </div>
              <div className="order__thumbs">
                {o.items.map((it) => (
                  <img
                    key={`${it.id}-${it.size}`}
                    src={it.image}
                    alt={it.name}
                    title={it.name}
                    width="56"
                    height="70"
                  />
                ))}
              </div>
              <Link to={`/account/orders/${o.id}`} className="link-brand">
                View details
              </Link>
            </li>
          ))}
        </ul>
      ) : orders.length ? (
        <div className="empty">
          <h2>No orders match this filter</h2>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => setFilter("all")}
          >
            Show all orders
          </button>
        </div>
      ) : (
        <div className="empty">
          <h2>No orders yet</h2>
          <p>When you place an order, it will appear here.</p>
          <Link to="/shop/all" className="btn btn--brand btn--sm">
            Start shopping
          </Link>
        </div>
      )}
    </>
  );
}
