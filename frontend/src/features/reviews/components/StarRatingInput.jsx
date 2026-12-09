import { useId } from "react";
import { Star } from "lucide-react";

const LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

// Star picker built on native radios, so arrow keys, focus and screen
// readers work without extra code.
export default function StarRatingInput({ value, onChange, error }) {
  const name = useId();

  return (
    <fieldset className="rating-input">
      <legend className="field__label">Your rating</legend>
      <div className="rating-input__stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={n <= value ? "is-on" : ""}>
            <input
              type="radio"
              name={name}
              value={n}
              checked={value === n}
              onChange={() => onChange(n)}
            />
            <Star size={30} fill={n <= value ? "currentColor" : "none"} />
            <span className="sr-only">
              {n} {n === 1 ? "star" : "stars"}, {LABELS[n - 1]}
            </span>
          </label>
        ))}
        <span className="rating-input__label" aria-live="polite">
          {value ? LABELS[value - 1] : "Tap a star"}
        </span>
      </div>
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
