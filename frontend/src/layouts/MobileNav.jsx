import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, ShoppingBag, X } from "lucide-react";
import Logo from "../components/Logo";
import { useDialog } from "../hooks/useDialog";
import {
  logout,
  selectIsAuthenticated,
  selectUser,
} from "../features/auth/store/authSlice";
import { productCategories } from "../features/catalog/data/catalog";
import { navLinks } from "../features/home/content";
import { useToast } from "../features/notifications/useToast";

// Slide-in navigation for phones: main sections, categories and account links.
export default function MobileNav({ open, onClose }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const panelRef = useRef(null);
  const authenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  useDialog({ open, onClose, containerRef: panelRef });

  if (!open) return null;

  return (
    <div className="drawer drawer--left">
      <div className="drawer__scrim" onClick={onClose} aria-hidden="true" />
      <div
        id="mobile-nav"
        ref={panelRef}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        tabIndex={-1}
      >
        <header className="drawer__head">
          <Logo />
          <button
            type="button"
            className="drawer__close"
            data-autofocus
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </header>

        <div className="mnav">
          <div className="mnav__account">
            {authenticated ? (
              <>
                <p>
                  Hi, <strong>{user?.name ?? user?.username}</strong>
                </p>
                <Link
                  to="/account"
                  className="btn btn--outline btn--sm"
                  onClick={onClose}
                >
                  My account
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn--brand btn--sm"
                  onClick={onClose}
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="btn btn--outline btn--sm"
                  onClick={onClose}
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          <nav aria-label="Shop">
            <ul className="mnav__list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <NavLink to={link.to} onClick={onClose}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <h2 className="mnav__title">Categories</h2>
          <ul className="mnav__list mnav__list--sub">
            {productCategories.map((category) => (
              <li key={category}>
                <Link
                  to={`/shop/all?category=${encodeURIComponent(category)}`}
                  onClick={onClose}
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mnav__list mnav__list--links">
            <li>
              <Link to="/wishlist" onClick={onClose}>
                <Heart size={18} /> Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" onClick={onClose}>
                <ShoppingBag size={18} /> Bag
              </Link>
            </li>
            <li>
              <Link to="/seller" onClick={onClose}>
                Become a Seller
              </Link>
            </li>
          </ul>

          {authenticated && (
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => {
                dispatch(logout());
                toast.info("You have been logged out.");
                onClose();
              }}
            >
              Log out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
