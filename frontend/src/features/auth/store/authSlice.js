import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as authService from "../../../services/authService";
import { getErrorMessage, getFieldErrors } from "../../../utils/errors";

const fail = (error, rejectWithValue) =>
  rejectWithValue({
    message: getErrorMessage(error),
    fields: getFieldErrors(error),
  });

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      return await authService.login(credentials);
    } catch (error) {
      return fail(error, rejectWithValue);
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (details, { rejectWithValue }) => {
    try {
      return await authService.register(details);
    } catch (error) {
      return fail(error, rejectWithValue);
    }
  },
);

export const socialLogin = createAsyncThunk(
  "auth/social",
  async (provider, { rejectWithValue }) => {
    try {
      return await authService.startSocialLogin(provider);
    } catch (error) {
      return fail(error, rejectWithValue);
    }
  },
);

export const initialAuthState = {
  user: null,
  tokens: null,
  status: "idle", // idle | loading | authenticated | failed
  error: null,
};

const startSession = (state, { payload }) => {
  // A real-mode social login hands off to the provider and returns null.
  if (!payload) {
    state.status = "idle";
    return;
  }
  state.user = payload.user;
  state.tokens = payload.tokens;
  state.status = "authenticated";
  state.error = null;
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState,
  reducers: {
    logout: () => initialAuthState,
    // Profile edits stay client-side until the profile API exists.
    updateUser(state, { payload }) {
      state.user = { ...state.user, ...payload };
    },
    setTokens(state, { payload }) {
      state.tokens = payload;
    },
    clearAuthError(state) {
      state.error = null;
      if (state.status === "failed") state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    for (const thunk of [loginUser, registerUser, socialLogin]) {
      builder
        .addCase(thunk.pending, (state) => {
          state.status = "loading";
          state.error = null;
        })
        .addCase(thunk.fulfilled, startSession)
        .addCase(thunk.rejected, (state, { payload, error }) => {
          state.status = "failed";
          state.error = payload?.message ?? error.message;
        });
    }
  },
});

export const { logout, setTokens, updateUser, clearAuthError } =
  authSlice.actions;
export default authSlice.reducer;

export const selectIsAuthenticated = (s) => Boolean(s.auth.tokens?.access);
export const selectUser = (s) => s.auth.user;
export const selectAuthStatus = (s) => s.auth.status;
