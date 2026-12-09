import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Modal from "../../../components/Modal";
import { zodResolver } from "../../../utils/zodResolver";
import StarRatingInput from "./StarRatingInput";

const schema = z.object({
  title: z.string().trim().min(3, "Add a short headline"),
  body: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)"),
});

export default function WriteReviewModal({
  open,
  product,
  initial,
  onClose,
  onSubmit,
}) {
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [ratingError, setRatingError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { title: initial?.title ?? "", body: initial?.body ?? "" },
  });

  const missingRating = () => setRatingError("Please choose a star rating");

  const submit = (values) => {
    if (!rating) {
      missingRating();
      return;
    }
    onSubmit({ ...values, rating });
  };

  // Also flag the missing rating when the text fields are invalid, so every
  // problem shows up in one go.
  const invalid = () => {
    if (!rating) missingRating();
  };

  return (
    <Modal open={open} title="Write a review" onClose={onClose}>
      <p className="muted modal__sub">
        {product.brand} {product.name}
      </p>
      <form onSubmit={handleSubmit(submit, invalid)} noValidate>
        <StarRatingInput
          value={rating}
          error={ratingError}
          onChange={(n) => {
            setRating(n);
            setRatingError(null);
          }}
        />
        <div className="field">
          <label htmlFor="review-title" className="field__label">
            Headline
          </label>
          <input
            id="review-title"
            className="input input--sm"
            maxLength={80}
            aria-invalid={!!errors.title}
            {...register("title")}
          />
          {errors.title && (
            <p className="field__error" role="alert">
              {errors.title.message}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="review-body" className="field__label">
            Your review
          </label>
          <textarea
            id="review-body"
            className="textarea"
            rows={5}
            maxLength={1000}
            aria-invalid={!!errors.body}
            {...register("body")}
          />
          {errors.body && (
            <p className="field__error" role="alert">
              {errors.body.message}
            </p>
          )}
        </div>
        <div className="address-form__actions">
          <button type="submit" className="btn btn--brand btn--sm">
            {initial ? "Update review" : "Submit review"}
          </button>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
