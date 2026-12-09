import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { ChevronDown, CircleCheck, Eye, EyeOff } from "lucide-react";
import { GithubIcon, GoogleIcon } from "../components/BrandIcons";
import { passwordStrength } from "../features/auth/utils/password";
import { zodResolver } from "../utils/zodResolver";

const emailSchema = z.email();

const schema = z.object({
  firstName: z.string().trim().min(1, "Required"),
  lastName: z.string().trim().min(1, "Required"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Enter a 10-digit phone number"),
  password: z.string().min(8, "Use at least 8 characters"),
  terms: z.literal(true, { error: "Please accept the terms to continue" }),
});

const roles = [
  { id: "buyer", label: "Shopping Account (Buyer)" },
  { id: "vendor", label: "Seller Account (Vendor)" },
];

export default function Register() {
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState(
    searchParams.get("role") === "vendor" ? "vendor" : "buyer",
  );
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { terms: false },
  });

  const email = useWatch({ control, name: "email" }) ?? "";
  const password = useWatch({ control, name: "password" }) ?? "";
  const emailValid = emailSchema.safeParse(email).success;
  const strength = passwordStrength(password);

  // TODO: wire to POST /api/auth/register/. The API currently takes
  // username/email/password only; role, names and phone need backend support.
  const onSubmit = () => {};

  return (
    <div className="auth-card auth-card--register">
      <div className="role-toggle" role="tablist" aria-label="Account type">
        {roles.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={role === r.id}
            className={role === r.id ? "is-active" : ""}
            onClick={() => setRole(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <h1 className="auth-title">Create Your Account</h1>
      <p className="auth-sub">
        {role === "buyer"
          ? "Get personalized fashion recommendations and instant checkout."
          : "Open your storefront and start selling to Fashio shoppers."}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field-pair">
          <div>
            <input
              className="input"
              placeholder="First Name"
              aria-label="First name"
              autoComplete="given-name"
              aria-invalid={!!errors.firstName}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="field__error">{errors.firstName.message}</p>
            )}
          </div>
          <div>
            <input
              className="input"
              placeholder="Last Name"
              aria-label="Last name"
              autoComplete="family-name"
              aria-invalid={!!errors.lastName}
              {...register("lastName")}
            />
            {errors.lastName && (
              <p className="field__error">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div className="field">
          <div className="input-wrap">
            <input
              className="input"
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {emailValid && (
              <CircleCheck
                className="input-wrap__ok"
                size={26}
                aria-label="Valid email"
              />
            )}
          </div>
          {errors.email && (
            <p className="field__error">{errors.email.message}</p>
          )}
        </div>

        <div className="field">
          <div className="phone">
            <span className="phone__code">
              +91 <ChevronDown size={14} aria-hidden="true" />
            </span>
            <input
              className="phone__input"
              type="tel"
              inputMode="numeric"
              placeholder="Phone Number"
              aria-label="Phone number"
              autoComplete="tel-national"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
          </div>
          {errors.phone && (
            <p className="field__error">{errors.phone.message}</p>
          )}
        </div>

        <div className="field">
          <div className="input-wrap">
            <input
              className="input"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              aria-label="Password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            <button
              type="button"
              className="input-wrap__btn"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
            </button>
          </div>
          {errors.password && (
            <p className="field__error">{errors.password.message}</p>
          )}
          {strength.score > 0 && (
            <div className="strength" aria-live="polite">
              <div className="strength__bars">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={
                      n <= strength.score
                        ? `is-on is-level-${strength.score}`
                        : ""
                    }
                  />
                ))}
              </div>
              <span className="strength__label">{strength.label}</span>
            </div>
          )}
        </div>

        <label className="terms">
          <input type="checkbox" {...register("terms")} />
          <span>
            I agree to Fashio&apos;s <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </span>
        </label>
        {errors.terms && <p className="field__error">{errors.terms.message}</p>}

        <button type="submit" className="btn btn--brand btn--lg">
          CREATE ACCOUNT
        </button>
      </form>

      <div className="divider divider--plain">
        <span>Or sign up using</span>
      </div>
      <div className="social-round">
        <button type="button" aria-label="Sign up with Google">
          <GoogleIcon size={26} />
        </button>
        <button type="button" aria-label="Sign up with GitHub">
          <GithubIcon size={28} />
        </button>
      </div>
    </div>
  );
}
