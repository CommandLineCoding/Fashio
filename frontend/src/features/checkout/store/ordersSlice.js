import { createSlice } from "@reduxjs/toolkit";

// Orders are kept client-side until the orders API exists.
const ordersSlice = createSlice({
  name: "orders",
  initialState: { list: [] },
  reducers: {
    placeOrder(state, { payload }) {
      state.list.unshift(payload);
    },
  },
});

export const { placeOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
