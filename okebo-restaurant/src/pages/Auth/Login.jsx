// Login.jsx - the sign in page
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

function Login() {
  const { currentUser, signin } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(""); // the message shown when sign in fails
  const [loading, setLoading] = useState(false); // true while we wait for the server

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  // "async" lets us use "await" inside to wait for the server's answer
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    // Wait for the backend to answer
    const result = await signin(form.email, form.password);

    setLoading(false);
    if (!result.success) {
      setError(result.message);
    }
    // On success there's nothing else to do here: currentUser changes, the page
    // re-renders, and the <Navigate> below sends the visitor away from this page.
  };

  // A visitor who is already signed in doesn't need this page.
  // (Later, admins will be sent to the admin dashboard instead.)
  if (currentUser) {
    return <Navigate to="/account" replace />;
  }

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            Welcome <span className="accent">back</span>
          </h1>
        </div>
      </section>

      <section className="auth-page">
        <div className="auth-card">
          <h2 className="auth-title">Sign in</h2>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
            />

            {/* role="alert" makes screen readers announce the message when it appears */}
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            {/* The button is disabled while waiting, so it can't be clicked twice */}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="auth-switch">
            New to Okẹ́bo? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
