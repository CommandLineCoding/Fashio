// The backend authenticates by username, while the UI asks for an email or
// mobile number. Both register and login derive the username the same way so
// the two stay consistent until the API accepts email/phone logins.
export function usernameFromIdentifier(value) {
  const trimmed = value.trim();
  const base = trimmed.includes("@") ? trimmed.split("@")[0] : trimmed;
  return base.replace(/[^A-Za-z0-9_]/g, "_");
}
