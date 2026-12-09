import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import Logo from "../components/Logo";
import { navLinks } from "../features/home/content";
import { openCart } from "../features/cart/store/cartDrawerSlice";
import {
  selectBagCount,
  selectWishlistCount,
} from "../features/cart/store/selectors";

// A link by default; pass `onClick` instead of `to` to render a button.
function HeaderAction({ to, onClick, icon, label, count, ariaLabel }) {
  const Icon = icon;
  const content = (
    <>
      <span className="header-action__icon">
        <Icon size={22} strokeWidth={2} />
        {count > 0 && <span className="badge">{count}</span>}
      </span>
      <span>{label}</span>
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
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const bagCount = useSelector(selectBagCount);
  const wishCount = useSelector(selectWishlistCount);
  // The drawer would only duplicate the page on these routes.
  const bagIsPage = pathname === "/cart" || pathname === "/checkout";
  const bagLabel = `Bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`;

  const onSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop/all?q=${encodeURIComponent(q)}` : "/shop/all");
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <button
          type="button"
          className="navbar__menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Logo />

        <nav
          className={`navbar__links${open ? " is-open" : ""}`}
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <form className="search" role="search" onSubmit={onSearch}>
          <Search size={20} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search for clothing, brands, trends"
            aria-label="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="navbar__actions">
          <Link to="/seller" className="pill-outline">
            Become a Seller
          </Link>
          <HeaderAction to="/account" icon={User} label="Profile" />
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
  );
}
