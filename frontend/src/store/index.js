import { configureStore } from "@reduxjs/toolkit";
import auth, { logout, setTokens } from "../features/auth/store/authSlice";
import bag from "../features/cart/store/bagSlice";
import cartDrawer from "../features/cart/store/cartDrawerSlice";
import wishlist from "../features/cart/store/wishlistSlice";
import orders from "../features/checkout/store/ordersSlice";
import addresses from "../features/profile/store/addressesSlice";
import toasts, { pushToast } from "../features/notifications/store/toastSlice";
import reviews from "../features/reviews/store/reviewsSlice";
import { configureApiAuth } from "../services/api";

const KEY = "fashio-state-v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    const saved = JSON.parse(raw);
    // Transient request state must not survive a reload.
    if (saved.auth) {
      saved.auth = {
        ...saved.auth,
        status: saved.auth.tokens?.access ? "authenticated" : "idle",
        error: null,
      };
    }
    return saved;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    auth,
    bag,
    cartDrawer,
    wishlist,
    orders,
    addresses,
    reviews,
    toasts,
  },
  preloadedState: load(),
});

store.subscribe(() => {
  try {
    // UI-only slices (such as the cart drawer) are not persisted.
    const { auth, bag, wishlist, orders, addresses, reviews } =
      store.getState();
    localStorage.setItem(
      KEY,
      JSON.stringify({ auth, bag, wishlist, orders, addresses, reviews }),
    );
  } catch {
    // storage unavailable (private mode / quota): state stays in memory only
  }
});

// Let the Axios instance read and update tokens without importing the store.
configureApiAuth({
  getTokens: () => store.getState().auth.tokens,
  setTokens: (tokens) => store.dispatch(setTokens(tokens)),
  onAuthFailure: () => {
    store.dispatch(logout());
    store.dispatch(
      pushToast({
        type: "error",
        message: "Your session expired. Please log in again.",
      }),
    );
  },
});
