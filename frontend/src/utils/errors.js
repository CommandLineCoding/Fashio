// Turns an Axios/DRF error into something safe to show a user.
export function getErrorMessage(error, fallback = "Something went wrong.") {
  if (!error) return fallback;
  if (!error.response) {
    return error.message?.startsWith("Mock:") || error.isFriendly
      ? error.message
      : "Can't reach the server. Check your connection and try again.";
  }

  const { status, data } = error.response;
  if (status === 404) return "This feature isn't available on the server yet.";
  if (status >= 500) return "The server had a problem. Please try again soon.";

  if (typeof data === "string") return fallback;
  const direct = data?.detail ?? data?.error ?? data?.message;
  if (typeof direct === "string") return direct;

  const first = Object.values(data ?? {})[0];
  if (Array.isArray(first) && typeof first[0] === "string") return first[0];
  if (typeof first === "string") return first;
  return fallback;
}

// DRF validation errors look like { field: ["message"] }.
export function getFieldErrors(error) {
  const data = error?.response?.data;
  if (!data || typeof data !== "object") return {};
  const fields = {};
  for (const [key, value] of Object.entries(data)) {
    const message = Array.isArray(value) ? value[0] : value;
    if (typeof message === "string" && !["detail", "error"].includes(key)) {
      fields[key] = message;
    }
  }
  return fields;
}

export function friendlyError(message) {
  const error = new Error(message);
  error.isFriendly = true;
  return error;
}
