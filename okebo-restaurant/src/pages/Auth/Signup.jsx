// Signup.jsx - the create account page
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";
import "./Auth.css";

function Signup() {
  const { currentUser, signup, signin } = useAuth();
  const { t } = useTranslation();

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

    // Step 1: Create the customer account.
    const signupResult = await signup(form.email, form.password);

    if (!signupResult.success) {
      setLoading(false);
      setError(signupResult.message);
      return;
    }

    // Step 2: Automatically sign in the newly created customer.
    const signinResult = await signin(form.email, form.password);

    setLoading(false);

    if (!signinResult.success) {
      setError(t("signupPage.signinError"));
    }
  };

  // Redirect signed-in users to Home.
  if (currentUser) {
    return <Navigate to="/" replace />;
  }

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            {t("signupPage.join")} <span className="accent">Okẹ́bo</span>
          </h1>
        </div>
      </section>

      <section className="auth-page">
        <div className="auth-card">
          <h2 className="auth-title">{t("signupPage.title")}</h2>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="email">{t("signupPage.email")}</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
            />

            <label htmlFor="password">{t("signupPage.password")}</label>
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

            <p className="auth-hint">{t("signupPage.passwordHint")}</p>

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
              {loading
                ? t("signupPage.creating")
                : t("signupPage.createAccount")}
            </button>
          </form>

          <p className="auth-switch">
            {t("signupPage.existingCustomer")}{" "}
            <Link to="/login">{t("signupPage.signIn")}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Signup;
