import { useDispatch, useSelector } from "react-redux";
import { GithubIcon, GoogleIcon } from "../../../components/BrandIcons";
import { selectAuthStatus, socialLogin } from "../store/authSlice";
import { useToast } from "../../notifications/useToast";

const providers = {
  google: { label: "Google", Icon: GoogleIcon },
  github: { label: "GitHub", Icon: GithubIcon },
};

// variant "wide": full-width pill with text (login); "round": icon only (signup).
export default function SocialLoginButton({
  provider,
  variant = "wide",
  onError,
}) {
  const dispatch = useDispatch();
  const loading = useSelector(selectAuthStatus) === "loading";
  const toast = useToast();
  const { label, Icon } = providers[provider];

  const onClick = async () => {
    const result = await dispatch(socialLogin(provider));
    if (socialLogin.fulfilled.match(result) && result.payload) {
      toast.success(`Signed in with ${label}.`);
    }
    if (socialLogin.rejected.match(result)) {
      onError?.(result.payload?.message ?? `Could not continue with ${label}.`);
    }
  };

  if (variant === "round") {
    return (
      <button
        type="button"
        className="social-round__btn"
        aria-label={`Sign up with ${label}`}
        disabled={loading}
        onClick={onClick}
      >
        <Icon size={provider === "github" ? 28 : 26} />
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`btn ${provider === "github" ? "btn--dark" : "btn--social"}`}
      disabled={loading}
      onClick={onClick}
    >
      <Icon size={provider === "github" ? 24 : 22} />
      Continue with {label}
    </button>
  );
}
