import RatingStars from "./RatingStars";

export default function RatingBreakdown({ average, total, counts }) {
  return (
    <div className="breakdown">
      <div className="breakdown__summary">
        <p className="breakdown__score">{average.toFixed(1)}</p>
        <RatingStars value={average} size={18} />
        <p className="muted">{total.toLocaleString("en-IN")} ratings</p>
      </div>
      <ul className="breakdown__bars" aria-label="Ratings by star">
        {[5, 4, 3, 2, 1].map((star) => {
          const share = total ? (counts[star] / total) * 100 : 0;
          return (
            <li key={star}>
              <span>{star} star</span>
              <span className="breakdown__track" aria-hidden="true">
                <span style={{ width: `${share}%` }} />
              </span>
              <span className="muted">
                {counts[star].toLocaleString("en-IN")}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
