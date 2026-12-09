import { NavLink, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectUser } from "../features/auth/store/authSlice";
import { selectWishlistCount } from "../features/cart/store/selectors";
import { useToast } from "../features/notifications/useToast";

// Dashboard shell for the signed-in area: identity header, side navigation
// and the page for the current section.
export default function AccountLayout() {
  const dispatch = useDispatch();
  const toast = useToast();
  const user = useSelector(selectUser);
  const wishCount = useSelector(selectWishlistCount);
  const name = user?.name ?? user?.username ?? "Fashio Shopper";

  return (
    <div className="container page">
      <div className="profile__head">
        <span className="avatar" aria-hidden="true">
          {name[0].toUpperCase()}
        </span>
        <div>
          <h1 className="page-title">{name}</h1>
          <p className="muted">{user?.email ?? "Signed in"}</p>
        </div>
      </div>

      <div className="profile">
        <nav className="profile__nav" aria-label="Account">
          <NavLink to="/account/profile">Profile</NavLink>
          <NavLink to="/account/orders">My Orders</NavLink>
          <NavLink to="/account/addresses">Addresses</NavLink>
          <NavLink to="/wishlist">Wishlist ({wishCount})</NavLink>
          <button
            type="button"
            onClick={() => {
              dispatch(logout());
              toast.info("You have been logged out.");
            }}
          >
            Log out
          </button>
        </nav>
        <section className="panel profile__content">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
