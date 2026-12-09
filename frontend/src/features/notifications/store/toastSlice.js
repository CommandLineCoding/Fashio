import { createSlice, nanoid } from "@reduxjs/toolkit";

const MAX_VISIBLE = 4;

// Transient messages (success, error, info). Not persisted.
const toastSlice = createSlice({
  name: "toasts",
  initialState: { items: [] },
  reducers: {
    pushToast: {
      reducer(state, { payload }) {
        state.items.push(payload);
        if (state.items.length > MAX_VISIBLE) {
          state.items.splice(0, state.items.length - MAX_VISIBLE);
        }
      },
      prepare: ({ type = "info", message }) => ({
        payload: { id: nanoid(), type, message },
      }),
    },
    dismissToast(state, { payload: id }) {
      state.items = state.items.filter((t) => t.id !== id);
    },
  },
});

export const { pushToast, dismissToast } = toastSlice.actions;
export default toastSlice.reducer;
