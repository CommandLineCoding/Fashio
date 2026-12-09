import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container empty empty--page">
      <p className="empty__code">404</p>
      <h1 className="page-title">We couldn&apos;t find that page</h1>
      <p>The link may be broken or the page may have moved.</p>
      <Link to="/" className="btn btn--brand btn--sm">
        Back to home
      </Link>
    </div>
  );
}
