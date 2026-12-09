import { Link, Outlet, useLocation } from "react-router-dom";
import Logo from "../components/Logo";

const headerLinks = {
  "/login": { to: "/register", label: "New to Fashio? Create Account" },
  "/register": { to: "/login", label: "Already registered? Log In" },
};

export default function AuthLayout() {
  const { pathname } = useLocation();
  const link = headerLinks[pathname];
  const centered = pathname === "/login";

  return (
    <div className="auth">
      <header
        className={`auth__header${centered ? " auth__header--centered" : ""}`}
      >
        <Logo size="lg" />
        {link && (
          <Link to={link.to} className="auth__header-link">
            {link.label}
          </Link>
        )}
      </header>
      <main className="auth__main">
        <Outlet />
      </main>
    </div>
  );
}
