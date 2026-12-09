import { useCallback, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, Menu, ShoppingBag, User } from "lucide-react";
import Logo from "../components/Logo";
import {
  selectIsAuthenticated,
  selectUser,
} from "../features/auth/store/authSlice";
import { openCart } from "../features/cart/store/cartDrawerSlice";
import {
  selectBagCount,
  selectWishlistCount,
} from "../features/cart/store/selectors";
import SearchBar from "../features/catalog/components/SearchBar";
import { navLinks } from "../features/home/content";
import CategoryMenu from "./CategoryMenu";
import MobileNav from "./MobileNav";

// A link by default; pass `onClick` instead of `to` to render a button.
function HeaderAction({ to, onClick, icon, label, count, ariaLabel }) {
  const Icon = icon;
  const content = (
    <>
      <span className="header-action__icon">
        <Icon size={22} strokeWidth={2} />
        {count > 0 && <span className="badge">{count}</span>}
      </span>
      <span className="header-action__label">{label}</span>
    </>
  );

  return onClick ? (
    <button
      type="button"
      className="header-action"
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      onClick={onClick}
    >
      {content}
    </button>
  ) : (
    <Link to={to} className="header-action" aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

export default function Navbar() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const bagCount = useSelector(selectBagCount);
  const wishCount = useSelector(selectWishlistCount);
  const authenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);

  // The drawer would only duplicate the page on these routes.
  const bagIsPage = pathname === "/cart" || pathname === "/checkout";
  const bagLabel = `Bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`;
  const firstName = (user?.name ?? user?.username ?? "Account").split(" ")[0];

  return (
    <>
      <header className="navbar">
        <div className="navbar__inner">
          <button
            type="button"
            className="navbar__menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          <Logo />

          <nav className="navbar__links" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink key={link.label} to={link.to}>
                {link.label}
              </NavLink>
            ))}
            <CategoryMenu />
          </nav>

          <SearchBar />

          <div className="navbar__actions">
            <Link to="/seller" className="pill-outline">
              Become a Seller
            </Link>
            {authenticated ? (
              <HeaderAction
                to="/account"
                icon={User}
                label={firstName}
                ariaLabel={`Account of ${firstName}`}
              />
            ) : (
              <HeaderAction
                to="/login"
                icon={User}
                label="Log in"
                ariaLabel="Log in or sign up"
              />
            )}
            <HeaderAction
              to="/wishlist"
              icon={Heart}
              label="Wishlist"
              count={wishCount}
            />
            <HeaderAction
              {...(bagIsPage
                ? { to: "/cart" }
                : { onClick: () => dispatch(openCart()) })}
              icon={ShoppingBag}
              label="Bag"
              count={bagCount}
              ariaLabel={bagLabel}
            />
          </div>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={closeMenu} />
    </>
  );
}
