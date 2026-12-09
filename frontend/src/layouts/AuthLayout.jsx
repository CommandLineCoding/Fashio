import { Suspense } from "react";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { RouteErrorBoundary } from "../components/ErrorBoundary";
import Logo from "../components/Logo";
import PageLoader from "../components/PageLoader";
import { selectIsAuthenticated } from "../features/auth/store/authSlice";

const loginLink = { to: "/login", label: "Back to Log In" };
const headerLinks = {
  "/login": { to: "/register", label: "New to Fashio? Create Account" },
  "/register": { to: "/login", label: "Already registered? Log In" },
  "/signup": { to: "/login", label: "Already registered? Log In" },
  "/forgot-password": loginLink,
  "/reset-password": loginLink,
};

// Signed-in users have no business on these screens.
const guestOnly = new Set(["/login", "/register", "/signup"]);
const leftAligned = new Set(["/register", "/signup"]);

export default function AuthLayout() {
  const { pathname, state } = useLocation();
  const authenticated = useSelector(selectIsAuthenticated);

  if (authenticated && guestOnly.has(pathname)) {
    const from = state?.from;
    const target = from ? `${from.pathname}${from.search ?? ""}` : "/";
    return <Navigate to={target} replace />;
  }

  const link = headerLinks[pathname];
  const centered = !leftAligned.has(pathname);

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
        <RouteErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </RouteErrorBoundary>
      </main>
    </div>
  );
}
