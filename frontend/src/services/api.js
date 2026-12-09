import axios from "axios";

// Real backend when VITE_API_BASE_URL is set (docker compose sets it);
// otherwise, or with VITE_USE_MOCK_API=true, services fall back to local mocks.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";
export const USE_MOCK_API =
  !API_BASE_URL || import.meta.env.VITE_USE_MOCK_API === "true";

export const REFRESH_PATH = "/api/auth/token/refresh/";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// The store registers itself here so this module never imports it
// (avoids a circular dependency).
let bridge = {
  getTokens: () => null,
  setTokens: () => {},
  onAuthFailure: () => {},
};

export function configureApiAuth(next) {
  bridge = { ...bridge, ...next };
}

const isAuthEndpoint = (url = "") =>
  /\/api\/auth\/(login|register|token\/refresh)\/?/.test(url);

let refreshing = null;

function refreshAccessToken(refresh) {
  refreshing ??= axios
    .post(`${API_BASE_URL}${REFRESH_PATH}`, { refresh })
    .then((res) => {
      const access = res.data?.access ?? res.data?.data?.access_token;
      if (!access) throw new Error("Refresh response had no access token");
      bridge.setTokens({
        access,
        refresh: res.data?.refresh ?? res.data?.data?.refresh_token ?? refresh,
      });
      return access;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

api.interceptors.request.use((config) => {
  const tokens = bridge.getTokens();
  if (tokens?.access && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${tokens.access}`;
  }
  return config;
});

// On a 401, refresh the access token once (concurrent requests share one
// refresh call) and replay the request. If that fails, sign the user out.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response, config } = error;
    if (
      response?.status !== 401 ||
      !config ||
      config._retried ||
      isAuthEndpoint(config.url)
    ) {
      throw error;
    }

    const tokens = bridge.getTokens();
    if (!tokens?.refresh) {
      bridge.onAuthFailure();
      throw error;
    }

    config._retried = true;
    try {
      const access = await refreshAccessToken(tokens.refresh);
      config.headers.Authorization = `Bearer ${access}`;
      return api(config);
    } catch {
      bridge.onAuthFailure();
      throw error;
    }
  },
);
