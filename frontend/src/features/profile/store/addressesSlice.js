import { createSlice, nanoid } from "@reduxjs/toolkit";

// Saved delivery addresses. The first one saved becomes the default.
const addressesSlice = createSlice({
  name: "addresses",
  initialState: { list: [] },
  reducers: {
    addAddress: {
      reducer(state, { payload }) {
        state.list.push({ ...payload, isDefault: state.list.length === 0 });
      },
      prepare: (address) => ({ payload: { ...address, id: nanoid() } }),
    },
    updateAddress(state, { payload: { id, changes } }) {
      const found = state.list.find((a) => a.id === id);
      if (found) Object.assign(found, changes);
    },
    removeAddress(state, { payload: id }) {
      const removed = state.list.find((a) => a.id === id);
      state.list = state.list.filter((a) => a.id !== id);
      if (removed?.isDefault && state.list.length) {
        state.list[0].isDefault = true;
      }
    },
    setDefaultAddress(state, { payload: id }) {
      for (const a of state.list) a.isDefault = a.id === id;
    },
  },
});

export const { addAddress, updateAddress, removeAddress, setDefaultAddress } =
  addressesSlice.actions;
export default addressesSlice.reducer;

export const selectAddresses = (s) => s.addresses.list;
export const selectDefaultAddress = (s) =>
  s.addresses.list.find((a) => a.isDefault) ?? s.addresses.list[0] ?? null;
