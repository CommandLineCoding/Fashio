import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight } from "lucide-react";
import FormAlert from "../components/FormAlert";
import PasswordInput from "../features/auth/components/PasswordInput";
import SocialLoginButton from "../features/auth/components/SocialLoginButton";
import { loginSchema } from "../features/auth/schemas";
import {
  clearAuthError,
  loginUser,
  selectAuthStatus,
} from "../features/auth/store/authSlice";
import { zodResolver } from "../utils/zodResolver";
import { useToast } from "../features/notifications/useToast";

export default function Login() {
  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const toast = useToast();
  const serverError = useSelector((s) => s.auth.error);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  // Don't show a stale error from a previous visit.
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  // On success the auth state flips and AuthLayout redirects to where the
  // user was heading (or home).
  const onSubmit = async (values) => {
    const result = await dispatch(loginUser(values));
    if (loginUser.fulfilled.match(result)) {
      const { user } = result.payload;
      toast.success(`Welcome back, ${user.name ?? user.username}!`);
    }
  };
  const loading = status === "loading";

  return (
    <div className="auth-card auth-card--login">
      <div className="auth-card__body">
        <h1 className="auth-title auth-title--lg">Welcome Back to Fashio</h1>
        <p className="auth-sub">
          Log in to access your wishlist, bag, and orders.
        </p>

        <div className="social-stack">
          <SocialLoginButton provider="google" />
          <SocialLoginButton provider="github" />
        </div>

        <div className="divider">
          <span>OR EMAIL / MOBILE</span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormAlert message={serverError} />

          <div className="field">
            <label htmlFor="identifier" className="field__label">
              Email or mobile number
            </label>
            <input
              id="identifier"
              className="input"
              placeholder="Enter your email or mobile"
              autoComplete="username"
              aria-invalid={!!errors.identifier}
              {...register("identifier")}
            />
            {errors.identifier && (
              <p className="field__error" role="alert">
                {errors.identifier.message}
              </p>
            )}
          </div>

          <div className="field">
            <div className="field__row">
              <label htmlFor="password" className="field__label">
                Password
              </label>
              <Link to="/forgot-password" className="link-brand">
                Forgot Password?
              </Link>
            </div>
            <PasswordInput
              id="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            {errors.password && (
              <p className="field__error" role="alert">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn btn--crimson btn--lg"
            disabled={loading}
          >
            {loading ? "LOGGING IN…" : "LOG IN"}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        Are you a vendor?{" "}
        <Link to="/seller">
          Log in to Seller Hub <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
