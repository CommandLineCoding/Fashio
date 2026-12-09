import { api, API_BASE_URL, USE_MOCK_API } from "./api";
import { friendlyError } from "../utils/errors";
import { usernameFromIdentifier } from "../features/auth/utils/username";

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// { user, tokens: { access, refresh } } is the session shape used by the app.
function toSession(data, extraUser = {}) {
  const payload = data?.data ?? data;
  return {
    user: { ...payload.user, ...extraUser },
    tokens: {
      access: payload.tokens.access_token,
      refresh: payload.tokens.refresh_token,
    },
  };
}

function mockSession(user) {
  return {
    user: { id: `mock-${user.username}`, ...user },
    tokens: { access: "mock-access-token", refresh: "mock-refresh-token" },
  };
}

export async function login({ identifier, password }) {
  const username = usernameFromIdentifier(identifier);
  if (USE_MOCK_API) {
    await delay();
    return mockSession({
      username,
      email: identifier.includes("@") ? identifier.trim() : undefined,
      name: username,
    });
  }
  const { data } = await api.post("/api/auth/login/", { username, password });
  return toSession(data, { name: username });
}

export async function register({ firstName, lastName, email, password }) {
  const username = usernameFromIdentifier(email);
  const name = `${firstName} ${lastName}`.trim();
  if (USE_MOCK_API) {
    await delay();
    return mockSession({ username, email, name });
  }
  // The API stores username/email/password only; names and phone stay
  // client-side until the profile endpoints exist.
  const { data } = await api.post("/api/auth/register/", {
    username,
    email,
    password,
  });
  return toSession(data, { name });
}

// Google is the only provider the backend implements. Real mode leaves the
// SPA to continue the OAuth redirect; mock mode signs in a demo user.
export async function startSocialLogin(provider) {
  const label = provider === "github" ? "GitHub" : "Google";
  if (USE_MOCK_API) {
    await delay();
    return mockSession({
      username: `${provider}_user`,
      email: `${provider}.user@example.com`,
      name: `${label} User`,
    });
  }
  if (provider !== "google") {
    throw friendlyError(`${label} sign-in isn't available yet.`);
  }
  window.location.assign(`${API_BASE_URL}/api/auth/${provider}/`);
  return null;
}

export async function requestPasswordReset({ email }) {
  if (USE_MOCK_API) {
    await delay();
    return;
  }
  await api.post("/api/auth/password/forgot/", { email });
}

export async function resetPassword({ token, password }) {
  if (USE_MOCK_API) {
    await delay();
    return;
  }
  await api.post("/api/auth/password/reset/", { token, password });
}
