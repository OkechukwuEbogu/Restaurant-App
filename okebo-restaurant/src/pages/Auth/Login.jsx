// Login.jsx - the sign in page
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";
import "./Auth.css";

function Login() {
  const { currentUser, signin } = useAuth();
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

    const result = await signin(form.email, form.password);

    setLoading(false);

    if (!result.success) {
      setError(t("loginPage.loginError"));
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
            {t("loginPage.welcome")}{" "}
            <span className="accent">{t("loginPage.back")}</span>
          </h1>
        </div>
      </section>

      <section className="auth-page">
        <div className="auth-card">
          <h2 className="auth-title">{t("loginPage.title")}</h2>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="email">{t("loginPage.email")}</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
            />

            <label htmlFor="password">{t("loginPage.password")}</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
            />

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
              {loading ? t("loginPage.signingIn") : t("loginPage.signIn")}
            </button>
          </form>

          <p className="auth-switch">
            {t("loginPage.newCustomer")}{" "}
            <Link to="/signup">{t("loginPage.createAccount")}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
