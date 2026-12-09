import { configureStore } from "@reduxjs/toolkit";
import auth, { logout, setTokens } from "../features/auth/store/authSlice";
import bag from "../features/cart/store/bagSlice";
import wishlist from "../features/cart/store/wishlistSlice";
import orders from "../features/checkout/store/ordersSlice";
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
  reducer: { auth, bag, wishlist, orders },
  preloadedState: load(),
});

store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState()));
  } catch {
    // storage unavailable (private mode / quota): state stays in memory only
  }
});

// Let the Axios instance read and update tokens without importing the store.
configureApiAuth({
  getTokens: () => store.getState().auth.tokens,
  setTokens: (tokens) => store.dispatch(setTokens(tokens)),
  onAuthFailure: () => store.dispatch(logout()),
});
