import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import Logo from "../components/Logo";
import { navLinks } from "../features/home/content";
import {
  selectBagCount,
  selectWishlistCount,
} from "../features/cart/store/selectors";

function HeaderAction({ to, icon, label, count }) {
  const Icon = icon;
  return (
    <Link to={to} className="header-action">
      <span className="header-action__icon">
        <Icon size={22} strokeWidth={2} />
        {count > 0 && <span className="badge">{count}</span>}
      </span>
      <span>{label}</span>
    </Link>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const bagCount = useSelector(selectBagCount);
  const wishCount = useSelector(selectWishlistCount);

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
          <HeaderAction to="/profile" icon={User} label="Profile" />
          <HeaderAction
            to="/wishlist"
            icon={Heart}
            label="Wishlist"
            count={wishCount}
          />
          <HeaderAction
            to="/bag"
            icon={ShoppingBag}
            label="Bag"
            count={bagCount}
          />
        </div>
      </div>
    </header>
  );
}
