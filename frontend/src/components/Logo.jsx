import { Link } from "react-router-dom";

export default function Logo({ size = "md" }) {
  return (
    <Link to="/" className={`logo logo--${size}`} aria-label="Fashio home">
      <span>FASHI</span>
      <span className="logo__o" aria-hidden="true">
        O
      </span>
    </Link>
  );
}
