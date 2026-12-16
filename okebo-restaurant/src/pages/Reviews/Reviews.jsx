// Reviews.jsx - allows customers to submit feedback about Okebo
import { useState } from "react";
import { useTranslation } from "react-i18next";
import API_URL from "../../services/api";
import "./Reviews.css";

function Reviews() {
  const { t } = useTranslation();

  // Store the customer's review information.
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    rating: 5,
    review_text: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Update the form whenever a customer types.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Submit the review to the backend.
  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || t("reviewsPage.submitError"));
      }

      // Show a different message if the review was saved
      // but AI analysis could not be completed.
      if (result.analysisStatus === "completed") {
        setMessage(t("reviewsPage.success"));
      } else {
        setMessage(t("reviewsPage.savedWithoutAnalysis"));
      }

      // Clear the form after a successful submission.
      setFormData({
        customer_name: "",
        customer_email: "",
        rating: 5,
        review_text: "",
      });
    } catch (err) {
      setError(err.message || t("reviewsPage.submitError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      {/* Page banner */}
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>

          <h1 className="section-title">
            {t("reviewsPage.share")}{" "}
            <span className="accent">{t("reviewsPage.experience")}</span>
          </h1>
        </div>
      </section>

      <section className="reviews-page">
        <div className="reviews-grid">
          {/* LEFT: Information about customer feedback */}
          <div className="reviews-intro">
            <h2 className="section-title">
              {t("reviewsPage.opinion")}{" "}
              <span className="accent">{t("reviewsPage.matters")}</span>
            </h2>

            <p className="reviews-text">{t("reviewsPage.description")}</p>

            <ul className="reviews-list">
              <li>{t("reviewsPage.pointOne")}</li>
              <li>{t("reviewsPage.pointTwo")}</li>
              <li>{t("reviewsPage.pointThree")}</li>
            </ul>
          </div>

          {/* RIGHT: Customer review form */}
          <form className="reviews-form" onSubmit={handleSubmit}>
            <h2>{t("reviewsPage.formTitle")}</h2>

            <p className="reviews-form-description">
              {t("reviewsPage.formDescription")}
            </p>

            <div className="review-form-group">
              <label htmlFor="customer_name">{t("reviewsPage.name")}</label>

              <input
                type="text"
                id="customer_name"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                placeholder={t("reviewsPage.namePlaceholder")}
                required
                maxLength={100}
              />
            </div>

            <div className="review-form-group">
              <label htmlFor="customer_email">{t("reviewsPage.email")}</label>

              <input
                type="email"
                id="customer_email"
                name="customer_email"
                value={formData.customer_email}
                onChange={handleChange}
                placeholder={t("reviewsPage.emailPlaceholder")}
                required
                maxLength={255}
              />
            </div>

            <div className="review-form-group">
              <label>{t("reviewsPage.rating")}</label>

              <div
                className="review-stars"
                role="group"
                aria-label={t("reviewsPage.rating")}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={
                      star <= Number(formData.rating)
                        ? "review-star active"
                        : "review-star"
                    }
                    onClick={() =>
                      setFormData((previous) => ({
                        ...previous,
                        rating: star,
                      }))
                    }
                    aria-label={`${star} ${t("reviewsPage.stars")}`}
                    aria-pressed={Number(formData.rating) === star}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="review-form-group">
              <label htmlFor="review_text">{t("reviewsPage.review")}</label>

              <textarea
                id="review_text"
                name="review_text"
                value={formData.review_text}
                onChange={handleChange}
                placeholder={t("reviewsPage.reviewPlaceholder")}
                rows="6"
                required
                maxLength={2000}
              />
            </div>

            {error && (
              <p className="review-message error-message" role="alert">
                {error}
              </p>
            )}

            {message && (
              <p className="review-message success-message" role="status">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="review-submit-button"
              disabled={loading}
            >
              {loading ? t("reviewsPage.submitting") : t("reviewsPage.submit")}
            </button>

            <p className="review-ai-note">{t("reviewsPage.aiNote")}</p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Reviews;
