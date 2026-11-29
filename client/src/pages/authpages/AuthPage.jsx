import "./auth.css";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { API_URL, getToken, setToken } from "../../api.js";

const COPY = {
  login: {
    title: "Log in to Vezore",
    button: "Log in",
    busy: "Logging in…",
    path: "/api/auth/login",
    switchText: "New here?",
    switchTo: "/signup",
    switchLabel: "Create an account",
  },
  signup: {
    title: "Create your account",
    button: "Create account",
    busy: "Creating account…",
    path: "/api/auth/signup",
    switchText: "Already have an account?",
    switchTo: "/login",
    switchLabel: "Log in",
  },
};

export default function AuthPage({ mode = "login" }) {
  const copy = COPY[mode];
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Already logged in
  if (getToken()) return <Navigate to="/" replace />;

  function handleChange(event) {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // Plain fetch on purpose: a wrong password is a 401 and must not redirect
      const response = await fetch(`${API_URL}${copy.path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong. Try again.");
      }

      setToken(data.token);
      navigate("/", { replace: true }); // change "/" to your home route
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">{copy.title}</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <div className="auth-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              minLength={mode === "signup" ? 8 : undefined}
              value={form.password}
              onChange={handleChange}
              required
            />
            {mode === "signup" && (
              <p className="auth-hint">At least 8 characters.</p>
            )}
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="auth-submit" disabled={isSubmitting}>
            {isSubmitting ? copy.busy : copy.button}
          </button>
        </form>

        <p className="auth-switch">
          {copy.switchText} <Link to={copy.switchTo}>{copy.switchLabel}</Link>
        </p>
      </div>
    </div>
  );
}
