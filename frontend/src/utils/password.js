// Returns 0 (empty) to 3 (strong) plus a label for the strength meter.
export function passwordStrength(value) {
  if (!value) return { score: 0, label: "" };

  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score += 1;
  if (value.length < 6) score = Math.min(score, 1);

  const clamped = Math.max(score, 1);
  const labels = { 1: "Weak", 2: "Medium", 3: "Strong" };
  return { score: clamped, label: labels[clamped] };
}
