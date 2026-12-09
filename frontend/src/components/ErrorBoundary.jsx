import { Component } from "react";
import { useLocation } from "react-router-dom";
import ErrorFallback from "./ErrorFallback";

// Catches errors thrown while rendering its children and shows a fallback
// instead of a blank page. Changing `resetKey` (for example on navigation)
// clears the error so the next page gets a fresh start.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  retry = () => this.setState({ error: null });

  render() {
    if (this.state.error) return <ErrorFallback onRetry={this.retry} />;
    return this.props.children;
  }
}

// Boundary that resets whenever the route changes.
export function RouteErrorBoundary({ children }) {
  const { key } = useLocation();
  return <ErrorBoundary resetKey={key}>{children}</ErrorBoundary>;
}
