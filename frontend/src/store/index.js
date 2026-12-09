import { configureStore } from "@reduxjs/toolkit";
import bag from "./bagSlice";
import wishlist from "./wishlistSlice";
import orders from "./ordersSlice";

const KEY = "fashio-state-v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: { bag, wishlist, orders },
  preloadedState: load(),
});

store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState()));
  } catch {
    // storage unavailable (private mode / quota): state stays in memory only
  }
});
