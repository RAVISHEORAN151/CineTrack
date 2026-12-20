
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";

import { Input, Button } from "../Components";
import Logo from "../Components/Logo";
import { registerUser, clearAuthError } from "../store/authSlice";

function Register() {
  const dispatch = useDispatch();
  const { user, error, loading } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [localError, setLocalError] = useState("");

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  if (user) return <Navigate to="/" replace />;

  const handleChange = (key) => (event) => {
    setForm((previous) => ({
      ...previous,
      [key]: event.target.value,
    }));

    if (key === "password") {
      setLocalError("");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.password.length < 8) {
      setLocalError("Password must be at least 8 characters.");
      return;
    }

    setLocalError("");
    dispatch(registerUser(form));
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
        <div className="mb-7 flex justify-center">
          <Logo />
        </div>

        <div className="mb-7 text-center">
          <h1
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-main)" }}
          >
            Create your account
          </h1>

          <p
            className="mt-2 text-sm leading-6"
            style={{ color: "var(--text-secondary)" }}
          >
            Start tracking your favorite movies and shows.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Full Name"
            placeholder="Your name"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange("name")}
          />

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
            placeholder="At least 8 characters"
            required
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange("password")}
            error={localError}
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
            {loading ? "Creating Account..." : "Create Account"}
            {!loading && (
              <i className="fa-solid fa-arrow-right text-xs" />
            )}
          </Button>
        </form>

        <div
          className="mt-7 border-t pt-5 text-center"
          style={{ borderColor: "var(--border)" }}
        >
          <p
            className="text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Already have an account?{" "}
            <Link
              className="font-semibold hover:underline"
              style={{ color: "var(--accent)" }}
              to="/login"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
