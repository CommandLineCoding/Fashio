import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import AccountLayout from "./layouts/AccountLayout";
import Toaster from "./features/notifications/components/Toaster";
import ProtectedRoute from "./features/auth/components/ProtectedRoute";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/auth.css";
import "./styles/pages.css";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Shop = lazy(() => import("./pages/Shop"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));
const AccountProfile = lazy(() => import("./pages/account/Profile"));
const AccountAddresses = lazy(() => import("./pages/account/Addresses"));
const AccountOrders = lazy(() => import("./pages/account/Orders"));
const AccountOrderDetails = lazy(() => import("./pages/account/OrderDetails"));
const Seller = lazy(() => import("./pages/Seller"));
const Info = lazy(() => import("./pages/Info"));
const SellerDetails = lazy(() => import("./pages/SellerDetails"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));

export default function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="shop/:section" element={<Shop />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="cart" element={<Cart />} />
          <Route path="bag" element={<Navigate to="/cart" replace />} />
          <Route path="seller" element={<Seller />} />
          <Route path="info/:topic" element={<Info />} />
          <Route path="sellers/:sellerId" element={<SellerDetails />} />
          <Route element={<ProtectedRoute />}>
            <Route path="checkout" element={<Checkout />} />
            <Route path="order/:id" element={<OrderSuccess />} />
            <Route path="account" element={<AccountLayout />}>
              <Route index element={<Navigate to="profile" replace />} />
              <Route path="profile" element={<AccountProfile />} />
              <Route path="addresses" element={<AccountAddresses />} />
              <Route path="orders" element={<AccountOrders />} />
              <Route path="orders/:id" element={<AccountOrderDetails />} />
            </Route>
            <Route
              path="profile"
              element={<Navigate to="/account/profile" replace />}
            />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="signup" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password" element={<ResetPassword />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
