import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { ChevronDown, CircleCheck } from "lucide-react";
import FormAlert from "../components/FormAlert";
import PasswordInput from "../features/auth/components/PasswordInput";
import PasswordStrength from "../features/auth/components/PasswordStrength";
import SocialLoginButton from "../features/auth/components/SocialLoginButton";
import { registerSchema } from "../features/auth/schemas";
import {
  clearAuthError,
  registerUser,
  selectAuthStatus,
} from "../features/auth/store/authSlice";
import { zodResolver } from "../utils/zodResolver";
import { useToast } from "../features/notifications/useToast";

const emailCheck = registerSchema.shape.email;

const roles = [
  { id: "buyer", label: "Shopping Account (Buyer)" },
  { id: "vendor", label: "Seller Account (Vendor)" },
];

export default function Register() {
  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const toast = useToast();
  const serverError = useSelector((s) => s.auth.error);
  const [socialError, setSocialError] = useState(null);
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState(
    searchParams.get("role") === "vendor" ? "vendor" : "buyer",
  );
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { terms: false },
  });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const email = useWatch({ control, name: "email" }) ?? "";
  const password = useWatch({ control, name: "password" }) ?? "";
  const emailValid = emailCheck.safeParse(email).success;
  const loading = status === "loading";

  // The API only stores username/email/password for now; role and phone stay
  // client-side. Field errors from the API are mapped back onto the form.
  const onSubmit = async (values) => {
    setSocialError(null);
    const result = await dispatch(registerUser({ ...values, role }));
    if (registerUser.fulfilled.match(result)) {
      toast.success(`Welcome to Fashio, ${values.firstName}!`);
    }
    if (registerUser.rejected.match(result)) {
      const fields = result.payload?.fields ?? {};
      const map = { username: "email", email: "email", password: "password" };
      for (const [key, message] of Object.entries(fields)) {
        if (map[key]) setError(map[key], { message });
      }
    }
  };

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
        <FormAlert message={socialError ?? serverError} />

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
          <PasswordInput
            iconSize={24}
            placeholder="Password"
            aria-label="Password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          {errors.password && (
            <p className="field__error">{errors.password.message}</p>
          )}
          <PasswordStrength value={password} />
        </div>

        <label className="terms">
          <input type="checkbox" {...register("terms")} />
          <span>
            I agree to Fashio&apos;s <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </span>
        </label>
        {errors.terms && <p className="field__error">{errors.terms.message}</p>}

        <button
          type="submit"
          className="btn btn--brand btn--lg"
          disabled={loading}
        >
          {loading ? "CREATING ACCOUNT…" : "CREATE ACCOUNT"}
        </button>
      </form>

      <div className="divider divider--plain">
        <span>Or sign up using</span>
      </div>
      <div className="social-round">
        <SocialLoginButton
          provider="google"
          variant="round"
          onError={setSocialError}
        />
        <SocialLoginButton
          provider="github"
          variant="round"
          onError={setSocialError}
        />
      </div>
    </div>
  );
}
