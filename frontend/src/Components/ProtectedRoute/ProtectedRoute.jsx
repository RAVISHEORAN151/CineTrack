
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute() {
  const { user, loading, initialized } = useSelector(
    (state) => state.auth
  );

  const location = useLocation();

  // Wait until authentication is checked.
  if (!initialized || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div
          className="h-8 w-8 animate-spin rounded-full border-4 border-current border-t-transparent"
          style={{ color: "var(--accent)" }}
        />
      </div>
    );
  }

  return user ? (
    <Outlet />
  ) : (
    <Navigate
      to="/login"
      state={{ from: location }}
      replace
    />
  );
}

export default ProtectedRoute;
