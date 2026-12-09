import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../store/authSlice";

// Layout route: renders child routes for signed-in users, otherwise sends them
// to /login and remembers where they were headed.
export default function ProtectedRoute() {
  const authenticated = useSelector(selectIsAuthenticated);
  const location = useLocation();

  if (!authenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
