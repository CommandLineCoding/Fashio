import { createSlice } from "@reduxjs/toolkit";

// UI-only state: whether the header cart drawer is open. Not persisted.
const cartDrawerSlice = createSlice({
  name: "cartDrawer",
  initialState: { open: false },
  reducers: {
    openCart: (state) => {
      state.open = true;
    },
    closeCart: (state) => {
      state.open = false;
    },
  },
});

export const { openCart, closeCart } = cartDrawerSlice.actions;
export default cartDrawerSlice.reducer;
