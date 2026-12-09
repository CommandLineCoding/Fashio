import { TriangleAlert } from "lucide-react";

// Plain anchors on purpose: this can render outside the router, and a full
// page load is the safest way out of a broken state.
export default function ErrorFallback({ onRetry }) {
  return (
    <div className="container empty empty--page" role="alert">
      <TriangleAlert size={48} className="empty__icon" aria-hidden="true" />
      <h1 className="page-title">Something went wrong</h1>
      <p>
        An unexpected error stopped this page from loading. Your bag and
        wishlist are safe.
      </p>
      <div className="step-actions">
        {onRetry && (
          <button
            type="button"
            className="btn btn--brand btn--sm"
            onClick={onRetry}
          >
            Try again
          </button>
        )}
        <a href="/" className="btn btn--outline btn--sm">
          Back to home
        </a>
      </div>
    </div>
  );
}
