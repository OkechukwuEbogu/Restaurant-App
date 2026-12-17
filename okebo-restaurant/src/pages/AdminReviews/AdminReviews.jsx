// AdminReviews.jsx - displays customer reviews and AI sentiment analysis
import { useEffect, useMemo, useState } from "react";
import API_URL from "../../services/api";
import "./AdminReviews.css";

// Format the review date.
function formatDate(dateValue) {
  if (!dateValue) return "—";

  return new Date(dateValue).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Make sure JSON values from the database are treated as arrays.
function toArray(value) {
  if (Array.isArray(value)) return value;

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
}

// Find the most frequently mentioned AI feedback points.
function getCommonPoints(reviews, field) {
  const counts = {};

  reviews.forEach((review) => {
    toArray(review[field]).forEach((point) => {
      const text = String(point).trim();

      if (text) {
        counts[text] = (counts[text] || 0) + 1;
      }
    });
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
}

function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve customer reviews from the protected admin API.
  async function fetchReviews() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/reviews`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load customer reviews.");
      }

      // Supports either an array response or an object containing reviews.
      setReviews(Array.isArray(data) ? data : data.reviews || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchReviews();
  }, []);

  // Calculate review statistics from the database records.
  const statistics = useMemo(() => {
    const total = reviews.length;

    const averageRating =
      total === 0
        ? "0.0"
        : (
            reviews.reduce(
              (sum, review) => sum + Number(review.rating || 0),
              0,
            ) / total
          ).toFixed(1);

    const positive = reviews.filter(
      (review) => review.overall_sentiment === "positive",
    ).length;

    const negative = reviews.filter(
      (review) => review.overall_sentiment === "negative",
    ).length;

    const neutral = reviews.filter(
      (review) => review.overall_sentiment === "neutral",
    ).length;

    const completed = reviews.filter(
      (review) => review.analysis_status === "completed",
    ).length;

    return {
      total,
      averageRating,
      positive,
      negative,
      neutral,
      completed,
      pending: total - completed,
      positivePercent: total ? Math.round((positive / total) * 100) : 0,
      negativePercent: total ? Math.round((negative / total) * 100) : 0,
      neutralPercent: total ? Math.round((neutral / total) * 100) : 0,
    };
  }, [reviews]);

  const commonPositive = useMemo(
    () => getCommonPoints(reviews, "positive_points"),
    [reviews],
  );

  const commonNegative = useMemo(
    () => getCommonPoints(reviews, "negative_points"),
    [reviews],
  );

  // Display the latest improvement suggestions from the AI.
  const improvements = reviews
    .filter(
      (review) =>
        review.analysis_status === "completed" && review.suggested_improvement,
    )
    .slice(0, 5);

  if (loading) {
    return (
      <main className="admin-reviews">
        <p className="admin-reviews-message">Loading customer reviews...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="admin-reviews">
        <p className="admin-reviews-error">{error}</p>
        <button className="admin-reviews-refresh" onClick={fetchReviews}>
          Try Again
        </button>
      </main>
    );
  }

  return (
    <main className="admin-reviews">
      {/* Page heading */}
      <div className="admin-reviews-heading">
        <div>
          <p className="admin-reviews-eyebrow">OKEBO RESTAURANT</p>
          <h1>Customer Reviews & AI Insights</h1>
          <p>
            Understand customer experiences through feedback and AI analysis.
          </p>
        </div>

        <button className="admin-reviews-refresh" onClick={fetchReviews}>
          Refresh Reviews
        </button>
      </div>

      {/* Main statistics */}
      <section className="review-statistics">
        <article className="review-stat-card">
          <span>Total Reviews</span>
          <strong>{statistics.total}</strong>
        </article>

        <article className="review-stat-card">
          <span>Average Rating</span>
          <strong>{statistics.averageRating} / 5 ★</strong>
        </article>

        <article className="review-stat-card">
          <span>Positive Reviews</span>
          <strong>{statistics.positive}</strong>
        </article>

        <article className="review-stat-card">
          <span>Negative Reviews</span>
          <strong>{statistics.negative}</strong>
        </article>

        <article className="review-stat-card">
          <span>Neutral Reviews</span>
          <strong>{statistics.neutral}</strong>
        </article>

        <article className="review-stat-card">
          <span>AI Analyses Completed</span>
          <strong>{statistics.completed}</strong>
        </article>
      </section>

      {/* Sentiment distribution */}
      <section className="admin-review-section">
        <div className="admin-review-section-heading">
          <div>
            <p className="admin-reviews-eyebrow">AI ANALYSIS</p>
            <h2>Customer Sentiment</h2>
          </div>
          <span>{statistics.total} reviews analysed or submitted</span>
        </div>

        <div className="sentiment-bars">
          <div className="sentiment-row">
            <div className="sentiment-label">
              <span>Positive</span>
              <strong>
                {statistics.positivePercent}% ({statistics.positive})
              </strong>
            </div>
            <div className="sentiment-track">
              <div
                className="sentiment-fill positive"
                style={{ width: `${statistics.positivePercent}%` }}
              />
            </div>
          </div>

          <div className="sentiment-row">
            <div className="sentiment-label">
              <span>Negative</span>
              <strong>
                {statistics.negativePercent}% ({statistics.negative})
              </strong>
            </div>
            <div className="sentiment-track">
              <div
                className="sentiment-fill negative"
                style={{ width: `${statistics.negativePercent}%` }}
              />
            </div>
          </div>

          <div className="sentiment-row">
            <div className="sentiment-label">
              <span>Neutral</span>
              <strong>
                {statistics.neutralPercent}% ({statistics.neutral})
              </strong>
            </div>
            <div className="sentiment-track">
              <div
                className="sentiment-fill neutral"
                style={{ width: `${statistics.neutralPercent}%` }}
              />
            </div>
          </div>
        </div>

        {statistics.pending > 0 && (
          <p className="analysis-pending">
            {statistics.pending} review(s) have not completed AI analysis.
          </p>
        )}
      </section>

      {/* AI feedback insights */}
      <section className="admin-review-section">
        <p className="admin-reviews-eyebrow">CUSTOMER FEEDBACK</p>
        <h2>What Customers Are Saying</h2>

        <div className="ai-insights-grid">
          <article className="ai-insight-card">
            <h3>Most Mentioned Positives</h3>
            {commonPositive.length === 0 ? (
              <p>No positive feedback points available yet.</p>
            ) : (
              <ul>
                {commonPositive.map(([point, count]) => (
                  <li key={point}>
                    {point}
                    <span>{count}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>

          <article className="ai-insight-card">
            <h3>Common Areas to Improve</h3>
            {commonNegative.length === 0 ? (
              <p>No negative feedback points available yet.</p>
            ) : (
              <ul>
                {commonNegative.map(([point, count]) => (
                  <li key={point}>
                    {point}
                    <span>{count}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </div>
      </section>

      {/* AI improvement suggestions */}
      <section className="admin-review-section">
        <p className="admin-reviews-eyebrow">AI RECOMMENDATIONS</p>
        <h2>Suggested Improvements</h2>

        {improvements.length === 0 ? (
          <p className="admin-reviews-empty">
            No AI improvement suggestions are available yet.
          </p>
        ) : (
          <div className="improvement-list">
            {improvements.map((review) => (
              <article key={review.review_id} className="improvement-card">
                <p>{review.suggested_improvement}</p>
                <span>
                  Based on review #{review.review_id} — {review.customer_name}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* All customer reviews */}
      <section className="admin-review-section">
        <div className="admin-review-section-heading">
          <div>
            <p className="admin-reviews-eyebrow">CUSTOMER FEEDBACK</p>
            <h2>All Customer Reviews</h2>
          </div>
          <span>{reviews.length} total</span>
        </div>

        {reviews.length === 0 ? (
          <p className="admin-reviews-empty">
            No customer reviews have been submitted yet.
          </p>
        ) : (
          <div className="admin-reviews-table-wrapper">
            <table className="admin-reviews-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Rating</th>
                  <th>Review</th>
                  <th>AI Sentiment</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {reviews.map((review) => (
                  <tr key={review.review_id}>
                    <td>
                      <strong>{review.customer_name}</strong>
                      <span className="admin-review-email">
                        {review.customer_email}
                      </span>
                    </td>

                    <td className="admin-review-rating">
                      {"★".repeat(Number(review.rating || 0))}
                      {"☆".repeat(5 - Number(review.rating || 0))}
                    </td>

                    <td className="admin-review-text">{review.review_text}</td>

                    <td>
                      <span
                        className={`sentiment-badge ${
                          review.analysis_status === "completed"
                            ? review.overall_sentiment
                            : "unavailable"
                        }`}
                      >
                        {review.analysis_status === "completed"
                          ? review.overall_sentiment
                          : review.analysis_status}
                      </span>
                    </td>

                    <td>{formatDate(review.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminReviews;
