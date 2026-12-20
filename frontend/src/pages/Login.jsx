
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";

import { Input, Button } from "../Components";
import Logo from "../Components/Logo";
import { loginUser, clearAuthError } from "../store/authSlice";

function Login() {
  const dispatch = useDispatch();
  const { user, error, loading } = useSelector((state) => state.auth);

  const location = useLocation();
  const from = location.state?.from?.pathname ?? "/";

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  if (user) return <Navigate to={from} replace />;

  const handleChange = (key) => (event) => {
    setForm((previous) => ({
      ...previous,
      [key]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(loginUser(form));
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-10">
      <div
        className="w-full max-w-md rounded-2xl border p-6 shadow-sm sm:p-8"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        {/* Logo */}
        <div className="mb-7 flex justify-center">
          <Logo />
        </div>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-main)" }}
          >
            Welcome back
          </h1>

          <p
            className="mt-2 text-sm leading-6"
            style={{ color: "var(--text-secondary)" }}
          >
            Sign in to continue your movie journey.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange("email")}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            required
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange("password")}
          />

          {error && (
            <p
              className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500"
              role="alert"
            >
              <i className="fa-solid fa-circle-exclamation mr-2" />
              {error}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
            {!loading && (
              <i className="fa-solid fa-arrow-right text-xs" />
            )}
          </Button>
        </form>

        {/* Register Link */}
        <div
          className="mt-7 border-t pt-5 text-center"
          style={{ borderColor: "var(--border)" }}
        >
          <p
            className="text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            New to CineTrack?{" "}
            <Link
              className="font-semibold hover:underline"
              style={{ color: "var(--accent)" }}
              to="/register"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
