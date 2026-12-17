// AdminDashboard.jsx - displays live restaurant statistics
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import API_URL from "../../services/api";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

// Format the reservation date without changing its calendar day.
function formatDate(dateValue) {
  if (!dateValue) return "—";

  const datePart = String(dateValue).slice(0, 10);
  const [year, month, day] = datePart.split("-");

  return `${day}/${month}/${year}`;
}

// Convert a database time into a readable 12-hour time.
function formatTime(timeValue) {
  if (!timeValue) return "—";

  const [hours, minutes] = String(timeValue).split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-CA", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function AdminDashboard() {
  const { currentUser } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve dashboard information from the backend.
  useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await fetch(`${API_URL}/admin/dashboard`, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load dashboard.");
        }

        setDashboard(data);
      } catch (error) {
        setError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <main className="admin-dashboard">
        <p className="dashboard-message">Loading dashboard...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="admin-dashboard">
        <p className="dashboard-error">{error}</p>
      </main>
    );
  }

  // The four main dashboard statistics.
  // The dashboard statistics and their destination pages.
  const statistics = [
    {
      title: "Total Orders",
      value: dashboard.totalOrders,
      icon: "🧾",
    },
    {
      title: "Reservations",
      value: dashboard.totalReservations,
      icon: "📅",
    },
    {
      title: "Menu Items",
      value: dashboard.totalMenuItems,
      icon: "🍽️",
      link: "/admin/menu",
    },
    {
      title: "Pending Orders",
      value: dashboard.pendingOrders,
      icon: "⏳",
    },
    {
      title: "Customer Reviews",
      value: "View Insights",
      icon: "⭐",
      link: "/admin/reviews",
    },
  ];

  return (
    <main className="admin-dashboard">
      {/* Dashboard heading */}
      <div className="dashboard-heading">
        <div>
          <p className="dashboard-eyebrow">OKEBO RESTAURANT</p>
          <h1>Admin Dashboard</h1>
          <p className="dashboard-welcome">
            Welcome back, {currentUser?.email}
          </p>
        </div>
      </div>

      {/* Statistics cards */}
      <section className="dashboard-stats">
        {statistics.map((statistic) => {
          const cardContent = (
            <>
              <div className="stat-card-top">
                <span className="stat-icon">{statistic.icon}</span>
                <span className="stat-title">{statistic.title}</span>
              </div>

              <p className="stat-value">{statistic.value}</p>

              {statistic.link && (
                <span className="stat-card-action">Click to manage →</span>
              )}
            </>
          );

          return statistic.link ? (
            <Link
              to={statistic.link}
              className="dashboard-stat-card dashboard-stat-link"
              key={statistic.title}
            >
              {cardContent}
            </Link>
          ) : (
            <article className="dashboard-stat-card" key={statistic.title}>
              {cardContent}
            </article>
          );
        })}
      </section>

      {/* Upcoming reservations */}
      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">CUSTOMER BOOKINGS</p>
            <h2>Upcoming Reservations</h2>
          </div>

          <span className="reservation-count">
            {dashboard.upcomingReservations.length} upcoming
          </span>
        </div>

        {dashboard.upcomingReservations.length === 0 ? (
          <p className="dashboard-empty">There are no upcoming reservations.</p>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Guests</th>
                  <th>Occasion</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {dashboard.upcomingReservations.map((reservation) => (
                  <tr key={reservation.reservation_id}>
                    <td>
                      <strong>{reservation.customer_name}</strong>
                      <span className="reservation-email">
                        {reservation.email}
                      </span>
                    </td>

                    <td>{formatDate(reservation.reservation_date)}</td>
                    <td>{formatTime(reservation.reservation_time)}</td>
                    <td>{reservation.number_of_guests}</td>

                    <td className="occasion-text">{reservation.occasion}</td>

                    <td>
                      <span
                        className={`reservation-status ${reservation.status}`}
                      >
                        {reservation.status}
                      </span>
                    </td>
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

export default AdminDashboard;
