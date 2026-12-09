import { createSlice } from "@reduxjs/toolkit";

const sameLine = (a, b) => a.id === b.id && a.size === b.size;

const bagSlice = createSlice({
  name: "bag",
  initialState: { lines: [] },
  reducers: {
    addToBag(state, { payload }) {
      const { id, size } = payload;
      const found = state.lines.find((l) => sameLine(l, payload));
      if (found) found.qty = Math.min(found.qty + 1, 10);
      else state.lines.push({ id, size, qty: 1 });
    },
    removeFromBag(state, { payload }) {
      state.lines = state.lines.filter((l) => !sameLine(l, payload));
    },
    setQty(state, { payload }) {
      const found = state.lines.find((l) => sameLine(l, payload));
      if (found) found.qty = Math.min(Math.max(payload.qty, 1), 10);
    },
    clearBag(state) {
      state.lines = [];
    },
  },
});

export const { addToBag, removeFromBag, setQty, clearBag } = bagSlice.actions;
export default bagSlice.reducer;
