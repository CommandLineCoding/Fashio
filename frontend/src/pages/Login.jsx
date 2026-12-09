import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { GithubIcon, GoogleIcon } from "../components/BrandIcons";
import { zodResolver } from "../utils/zodResolver";

const schema = z.object({
  identifier: z.string().trim().min(1, "Enter your email or mobile number"),
  password: z.string().min(1, "Enter your password"),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  // TODO: wire to the auth API once the login endpoint exists.
  const onSubmit = () => {};

  return (
    <div className="auth-card auth-card--login">
      <div className="auth-card__body">
        <h1 className="auth-title auth-title--lg">Welcome Back to Fashio</h1>
        <p className="auth-sub">
          Log in to access your wishlist, bag, and orders.
        </p>

        <div className="social-stack">
          <button type="button" className="btn btn--social">
            <GoogleIcon size={22} />
            Continue with Google
          </button>
          <button type="button" className="btn btn--dark">
            <GithubIcon size={24} />
            Continue with GitHub
          </button>
        </div>

        <div className="divider">
          <span>OR EMAIL / MOBILE</span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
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
              <Link to="/login" className="link-brand">
                Forgot Password?
              </Link>
            </div>
            <div className="input-wrap">
              <input
                id="password"
                className="input"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
              <button
                type="button"
                className="input-wrap__btn"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            </div>
            {errors.password && (
              <p className="field__error" role="alert">
                {errors.password.message}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn--crimson btn--lg">
            LOG IN
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        Are you a vendor?{" "}
        <Link to="/login">
          Log in to Seller Hub <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
