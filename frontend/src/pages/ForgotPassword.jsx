import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { MailCheck } from "lucide-react";
import FormAlert from "../components/FormAlert";
import { forgotPasswordSchema } from "../features/auth/schemas";
import { requestPasswordReset } from "../services/authService";
import { getErrorMessage } from "../utils/errors";
import { zodResolver } from "../utils/zodResolver";

export default function ForgotPassword() {
  const [sentTo, setSentTo] = useState(null);
  const [serverError, setServerError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async ({ email }) => {
    setServerError(null);
    try {
      await requestPasswordReset({ email });
      setSentTo(email);
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  if (sentTo) {
    return (
      <div className="auth-card auth-card--login">
        <div className="auth-card__body auth-card__body--center">
          <MailCheck size={48} className="auth-card__icon" />
          <h1 className="auth-title auth-title--md">Check your inbox</h1>
          <p className="auth-sub">
            If an account exists for <strong>{sentTo}</strong>, we&apos;ve sent
            a link to reset your password.
          </p>
          <Link to="/login" className="btn btn--crimson btn--lg">
            Back to log in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card auth-card--login">
      <div className="auth-card__body">
        <h1 className="auth-title auth-title--md">Forgot your password?</h1>
        <p className="auth-sub">
          Enter your email and we&apos;ll send you a link to reset it.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormAlert message={serverError} />
          <div className="field">
            <label htmlFor="email" className="field__label">
              Email address
            </label>
            <input
              id="email"
              type="email"
              className="input"
              placeholder="Enter your email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {errors.email && (
              <p className="field__error" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="btn btn--crimson btn--lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "SENDING…" : "SEND RESET LINK"}
          </button>
        </form>
      </div>
    </div>
  );
}
