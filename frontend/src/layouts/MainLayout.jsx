import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { RouteErrorBoundary } from "../components/ErrorBoundary";
import PageLoader from "../components/PageLoader";
import CartDrawer from "../features/cart/components/CartDrawer";
import Footer from "./Footer";
import Navbar from "./Navbar";

// Shell for the storefront: skip link, header, page, footer and the cart
// drawer. A render error in a page only replaces the page, not the shell.
export default function MainLayout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <RouteErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
