import { BadgeCheck } from "lucide-react";
import RatingStars from "./RatingStars";

const dateFmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

export default function ReviewItem({ review }) {
  return (
    <li className="review">
      <div className="review__top">
        <RatingStars value={review.rating} />
        <strong>{review.title}</strong>
      </div>
      <p>{review.body}</p>
      <p className="review__meta">
        {review.author} · {dateFmt.format(new Date(review.date))}
        {review.verified && (
          <span className="review__verified">
            <BadgeCheck size={14} aria-hidden="true" /> Verified purchase
          </span>
        )}
      </p>
    </li>
  );
}
