import { Star } from "lucide-react";

// Read-only stars. Fractions fill the star partially.
export default function RatingStars({ value, size = 16 }) {
  return (
    <span
      className="stars"
      role="img"
      aria-label={`${value.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.min(Math.max(value - (n - 1), 0), 1) * 100;
        return (
          <span
            key={n}
            className="stars__item"
            style={{ width: size, height: size }}
          >
            <Star size={size} className="stars__empty" />
            <span className="stars__fill" style={{ width: `${fill}%` }}>
              <Star size={size} fill="currentColor" />
            </span>
          </span>
        );
      })}
    </span>
  );
}
