import { createSlice } from "@reduxjs/toolkit";

// Orders are kept client-side until the orders API exists.
const ordersSlice = createSlice({
  name: "orders",
  initialState: { list: [] },
  reducers: {
    placeOrder(state, { payload }) {
      state.list.unshift(payload);
    },
    cancelOrder(state, { payload: id }) {
      const order = state.list.find((o) => o.id === id);
      if (order && (order.status ?? "confirmed") === "confirmed") {
        order.status = "cancelled";
      }
    },
  },
});

export const { placeOrder, cancelOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
