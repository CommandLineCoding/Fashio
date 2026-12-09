import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { CircleCheck } from "lucide-react";
import FormAlert from "../components/FormAlert";
import PasswordInput from "../features/auth/components/PasswordInput";
import PasswordStrength from "../features/auth/components/PasswordStrength";
import { resetPasswordSchema } from "../features/auth/schemas";
import { resetPassword } from "../services/authService";
import { getErrorMessage } from "../utils/errors";
import { zodResolver } from "../utils/zodResolver";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(resetPasswordSchema) });
  const password = useWatch({ control, name: "password" }) ?? "";

  const onSubmit = async ({ password: next }) => {
    setServerError(null);
    try {
      await resetPassword({ token, password: next });
      setDone(true);
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  if (!token) {
    return (
      <div className="auth-card auth-card--login">
        <div className="auth-card__body auth-card__body--center">
          <h1 className="auth-title auth-title--md">Reset link is invalid</h1>
          <p className="auth-sub">
            This link is missing its token or has expired. Request a new one to
            continue.
          </p>
          <Link to="/forgot-password" className="btn btn--crimson btn--lg">
            Request a new link
          </Link>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="auth-card auth-card--login">
        <div className="auth-card__body auth-card__body--center">
          <CircleCheck size={48} className="auth-card__icon" />
          <h1 className="auth-title auth-title--md">Password updated</h1>
          <p className="auth-sub">You can now log in with your new password.</p>
          <Link to="/login" className="btn btn--crimson btn--lg">
            Go to log in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card auth-card--login">
      <div className="auth-card__body">
        <h1 className="auth-title auth-title--md">Set a new password</h1>
        <p className="auth-sub">
          Choose a strong password you haven&apos;t used before.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormAlert message={serverError} />
          <div className="field">
            <label htmlFor="password" className="field__label">
              New password
            </label>
            <PasswordInput
              id="password"
              placeholder="Enter a new password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            {errors.password && (
              <p className="field__error" role="alert">
                {errors.password.message}
              </p>
            )}
            <PasswordStrength value={password} />
          </div>
          <div className="field">
            <label htmlFor="confirm" className="field__label">
              Confirm password
            </label>
            <PasswordInput
              id="confirm"
              placeholder="Re-enter the new password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirm}
              {...register("confirm")}
            />
            {errors.confirm && (
              <p className="field__error" role="alert">
                {errors.confirm.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="btn btn--crimson btn--lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "UPDATING…" : "UPDATE PASSWORD"}
          </button>
        </form>
      </div>
    </div>
  );
}
