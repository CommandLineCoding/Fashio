import { useCallback, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { PenLine } from "lucide-react";
import { products } from "../../catalog/data/catalog";
import { selectIsAuthenticated, selectUser } from "../../auth/store/authSlice";
import { getSeedReviews, starDistribution } from "../data/seedReviews";
import { saveReview } from "../store/reviewsSlice";
import RatingBreakdown from "./RatingBreakdown";
import ReviewItem from "./ReviewItem";
import WriteReviewModal from "./WriteReviewModal";
import { useToast } from "../../notifications/useToast";

export default function ProductReviews({ product }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const location = useLocation();
  const authenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const orders = useSelector((s) => s.orders.list);
  const mine = useSelector((s) => s.reviews.items);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  const author = user?.name ?? user?.username ?? "You";
  const own = mine.filter((r) => r.productId === product.id);
  const myReview = own.find((r) => r.author === author);
  const bought = orders.some(
    (o) => o.status !== "cancelled" && o.items.some((i) => i.id === product.id),
  );

  const seed = getSeedReviews(
    product,
    products.findIndex((p) => p.id === product.id),
  );
  const reviews = [...own, ...seed];

  // Average and star counts: the product's published rating plus any review
  // this user has added on top.
  const counts = starDistribution(product.rating, product.reviewCount);
  for (const r of own) counts[r.rating] += 1;
  const total = product.reviewCount + own.length;
  const sum = [1, 2, 3, 4, 5].reduce((t, n) => t + n * counts[n], 0);
  const average = total ? sum / total : 0;

  const submit = (values) => {
    dispatch(
      saveReview({
        ...values,
        productId: product.id,
        author,
        verified: bought,
      }),
    );
    setOpen(false);
    toast.success("Thanks! Your review has been posted.");
  };

  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="reviews__head">
        <h2 id="reviews-title" className="page-title page-title--sm">
          Ratings &amp; reviews
        </h2>
        {authenticated ? (
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => setOpen(true)}
          >
            <PenLine size={16} />{" "}
            {myReview ? "Edit your review" : "Write a review"}
          </button>
        ) : (
          <Link
            to="/login"
            state={{ from: location }}
            className="btn btn--outline btn--sm"
          >
            Log in to write a review
          </Link>
        )}
      </div>

      <div className="reviews__body">
        <RatingBreakdown average={average} total={total} counts={counts} />
        <ul className="review-list">
          {reviews.map((r) => (
            <ReviewItem key={r.id} review={r} />
          ))}
        </ul>
      </div>

      {open && (
        <WriteReviewModal
          open
          product={product}
          initial={myReview}
          onClose={close}
          onSubmit={submit}
        />
      )}
    </section>
  );
}
