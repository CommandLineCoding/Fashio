import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../components/Modal";
import CartSummary from "../../features/cart/components/CartSummary";
import { GST_RATE } from "../../features/cart/store/selectors";
import OrderStatusBadge from "../../features/checkout/components/OrderStatusBadge";
import OrderTimeline from "../../features/checkout/components/OrderTimeline";
import { cancelOrder } from "../../features/checkout/store/ordersSlice";
import {
  isCancellable,
  orderStatus,
} from "../../features/checkout/utils/status";
import AddressCard from "../../features/profile/components/AddressCard";
import { formatPrice } from "../../utils/format";
import { useToast } from "../../features/notifications/useToast";

const dateFmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" });

export default function AccountOrderDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const toast = useToast();
  const order = useSelector((s) => s.orders.list.find((o) => o.id === id));
  const [confirming, setConfirming] = useState(false);
  const closeConfirm = useCallback(() => setConfirming(false), []);

  if (!order) {
    return (
      <div className="empty">
        <h2>Order not found</h2>
        <Link to="/account/orders" className="btn btn--brand btn--sm">
          Back to my orders
        </Link>
      </div>
    );
  }

  // Orders saved before tax was tracked get the estimate computed here.
  const subtotal = order.totals.subtotal ?? order.totals.total;
  const totals = {
    tax: Math.round(subtotal - subtotal / (1 + GST_RATE)),
    ...order.totals,
  };

  return (
    <>
      <Link to="/account/orders" className="link-button back-link">
        ← All orders
      </Link>
      <div className="panel__head">
        <div>
          <h2 className="panel__title">Order {order.id}</h2>
          <p className="muted">
            Placed on {dateFmt.format(new Date(order.placedAt))}
          </p>
        </div>
        <OrderStatusBadge order={order} />
      </div>

      <OrderTimeline order={order} />

      <h3 className="panel__sub">Items</h3>
      <ul className="review__items">
        {order.items.map((it) => (
          <li key={`${it.id}-${it.size}`}>
            <img src={it.image} alt="" width="56" height="70" />
            <div>
              <p className="product__brand">{it.brand}</p>
              <Link to={`/product/${it.id}`}>{it.name}</Link>
              <p className="muted">
                Size {it.size} · Qty {it.qty}
              </p>
              {orderStatus(order) !== "cancelled" && (
                <Link
                  to={`/product/${it.id}#reviews-title`}
                  className="link-brand"
                >
                  Rate &amp; review
                </Link>
              )}
            </div>
            <strong>{formatPrice(it.price * it.qty)}</strong>
          </li>
        ))}
      </ul>

      <div className="order-grid">
        <div>
          <h3 className="panel__sub">Delivery address</h3>
          <AddressCard address={order.address} />
          <h3 className="panel__sub">Payment</h3>
          <p>{order.paymentLabel ?? order.payment}</p>
        </div>
        <CartSummary totals={totals} />
      </div>

      {isCancellable(order) && (
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => setConfirming(true)}
        >
          Cancel order
        </button>
      )}

      {confirming && (
        <Modal open title="Cancel this order?" onClose={closeConfirm}>
          <p className="muted">
            Order {order.id} will be cancelled. This can&apos;t be undone.
          </p>
          <div className="address-form__actions">
            <button
              type="button"
              className="btn btn--crimson btn--sm"
              data-autofocus
              onClick={() => {
                dispatch(cancelOrder(order.id));
                toast.info("Order cancelled");
                closeConfirm();
              }}
            >
              Yes, cancel order
            </button>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={closeConfirm}
            >
              Keep order
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
