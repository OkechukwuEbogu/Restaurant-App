// Signup.jsx - the create account page
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

function Signup() {
  const { currentUser, signup, signin } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    // Step 1: create the account
    const signupResult = await signup(form.email, form.password);

    if (!signupResult.success) {
      setLoading(false);
      setError(signupResult.message);
      return; // stop here, nothing more to do
    }

    // Step 2: the account exists, so sign in with the same details.
    // (The backend's signup doesn't sign anyone in by itself.)
    const signinResult = await signin(form.email, form.password);

    setLoading(false);
    if (!signinResult.success) {
      setError(
        "Your account was created, but signing in failed. Please try signing in.",
      );
    }
    // On success, currentUser changes and the <Navigate> below redirects.
  };

  if (currentUser) {
    return <Navigate to="/account" replace />;
  }

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            Join <span className="accent">Okẹ́bo</span>
          </h1>
        </div>
      </section>

      <section className="auth-page">
        <div className="auth-card">
          <h2 className="auth-title">Create your account</h2>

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
            {/* minLength is 8 because the backend requires at least 8 characters */}
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
            />
            <p className="auth-hint">At least 8 characters.</p>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Signup;
