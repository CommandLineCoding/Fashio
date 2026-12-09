import { passwordStrength } from "../utils/password";

export default function PasswordStrength({ value }) {
  const { score, label } = passwordStrength(value ?? "");
  if (!score) return null;

  return (
    <div className="strength" aria-live="polite">
      <div className="strength__bars">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={n <= score ? `is-on is-level-${score}` : ""}
          />
        ))}
      </div>
      <span className="strength__label">{label}</span>
    </div>
  );
}
