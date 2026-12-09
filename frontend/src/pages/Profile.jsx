import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectUser } from "../features/auth/store/authSlice";
import { formatPrice } from "../utils/format";

const tabs = [
  { id: "orders", label: "My Orders" },
  { id: "details", label: "Account Details" },
];

const dateFmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

export default function Profile() {
  const dispatch = useDispatch();
  const account = useSelector(selectUser);
  const user = {
    name: account?.name ?? account?.username ?? "Fashio Shopper",
    email: account?.email ?? "Not provided",
    phone: account?.phone ?? "Not provided",
  };
  const [tab, setTab] = useState("orders");
  const orders = useSelector((s) => s.orders.list);
  const wishCount = useSelector((s) => s.wishlist.ids.length);

  return (
    <div className="container page">
      <div className="profile__head">
        <span className="avatar" aria-hidden="true">
          {user.name[0]}
        </span>
        <div>
          <h1 className="page-title">{user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
      </div>

      <div className="profile">
        <nav className="profile__nav" aria-label="Account">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? "is-active" : ""}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
          <Link to="/wishlist">Wishlist ({wishCount})</Link>
          <button type="button" onClick={() => dispatch(logout())}>
            Log out
          </button>
        </nav>

        <section className="panel">
          {tab === "orders" ? (
            orders.length ? (
              <ul className="orders">
                {orders.map((o) => (
                  <li key={o.id} className="order">
                    <div className="order__top">
                      <div>
                        <p className="order__id">Order {o.id}</p>
                        <p className="muted">
                          Placed on {dateFmt.format(new Date(o.placedAt))}
                        </p>
                      </div>
                      <div className="order__right">
                        <span className="chip-off">Confirmed</span>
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
                        />
                      ))}
                    </div>
                    <Link to={`/order/${o.id}`} className="link-brand">
                      View details
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty">
                <h2>No orders yet</h2>
                <p>When you place an order, it will appear here.</p>
                <Link to="/shop/all" className="btn btn--brand btn--sm">
                  Start shopping
                </Link>
              </div>
            )
          ) : (
            <dl className="details">
              <div>
                <dt>Full name</dt>
                <dd>{user.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Mobile</dt>
                <dd>{user.phone}</dd>
              </div>
            </dl>
          )}
        </section>
      </div>
    </div>
  );
}
