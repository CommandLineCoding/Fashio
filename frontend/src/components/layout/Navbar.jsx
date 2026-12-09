import { Link, NavLink } from "react-router-dom";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import Logo from "../Logo";
import { headerCounts, navLinks } from "../../data/mock";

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
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Logo />

        <nav className="navbar__links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.to} end>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <form
          className="search"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <Search size={20} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search for clothing, brands, trends"
            aria-label="Search"
          />
        </form>

        <div className="navbar__actions">
          <Link to="/register" className="pill-outline">
            Become a Seller
          </Link>
          <HeaderAction to="/login" icon={User} label="Profile" />
          <HeaderAction
            to="/"
            icon={Heart}
            label="Wishlist"
            count={headerCounts.wishlist}
          />
          <HeaderAction
            to="/"
            icon={ShoppingBag}
            label="Bag"
            count={headerCounts.bag}
          />
        </div>
      </div>
    </header>
  );
}
