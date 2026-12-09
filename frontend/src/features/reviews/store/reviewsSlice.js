import { createSlice, nanoid } from "@reduxjs/toolkit";

// Reviews written by the signed-in user, kept client-side until the reviews
// API exists. One review per user per product: writing again replaces it.
const reviewsSlice = createSlice({
  name: "reviews",
  initialState: { items: [] },
  reducers: {
    saveReview: {
      reducer(state, { payload }) {
        const index = state.items.findIndex(
          (r) =>
            r.productId === payload.productId && r.author === payload.author,
        );
        if (index >= 0) state.items[index] = payload;
        else state.items.unshift(payload);
      },
      prepare: (review) => ({
        payload: { ...review, id: nanoid(), date: new Date().toISOString() },
      }),
    },
  },
});

export const { saveReview } = reviewsSlice.actions;
export default reviewsSlice.reducer;
