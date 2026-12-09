import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useToast } from "../../notifications/useToast";
import { zodResolver } from "../../../utils/zodResolver";

const schema = z.object({ email: z.email("Enter a valid email address") });

export default function NewsletterForm() {
  const toast = useToast();
  const [subscribed, setSubscribed] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  // TODO: post to the newsletter endpoint once it exists.
  const onSubmit = ({ email }) => {
    setSubscribed(true);
    toast.success(`Thanks! ${email} is subscribed.`);
    reset();
  };

  return (
    <form
      className="newsletter"
      onSubmit={handleSubmit(onSubmit)}
      aria-label="Newsletter"
      noValidate
    >
      <div className="newsletter__row">
        <input
          type="email"
          placeholder="Your email address"
          aria-label="Email address"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register("email", { onChange: () => setSubscribed(false) })}
        />
        <button type="submit">Subscribe</button>
      </div>
      {errors.email && (
        <p className="field__error newsletter__msg" role="alert">
          {errors.email.message}
        </p>
      )}
      {subscribed && (
        <p className="newsletter__msg newsletter__msg--ok" role="status">
          You&apos;re on the list!
        </p>
      )}
    </form>
  );
}
