// Account.jsx - the signed-in customer's page: profile, orders and reservations
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useOrders } from "../../context/OrdersContext";
import { useReservations } from "../../context/ReservationsContext";
import { getStatusLabel } from "../../data/orderStatuses";
import "./Account.css";

// Friendly names for the values saved by the reservation form
const occasionLabels = {
  dining: "Regular dining",
  birthday: "Birthday party",
  corporate: "Corporate gathering",
  other: "Special event",
};

// Friendly names for a reservation's status
const reservationStatusLabels = {
  pending: "Awaiting confirmation",
  approved: "Confirmed",
  cancelled: "Cancelled",
};

// "2026-12-05" becomes "Sat, Dec 5, 2026"
function formatDate(dateString) {
  return new Date(dateString + "T00:00:00").toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// "19:30" becomes "7:30 PM"
function formatTime(timeString) {
  return new Date("1970-01-01T" + timeString).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function Account() {
  // All the hooks come first, before any early return
  const { currentUser, signout } = useAuth();
  const { orders } = useOrders();
  const { reservations } = useReservations();

  // Nobody is signed in: send them to the login page instead
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Keep only the orders and reservations made with this account's email.
  // filter() builds a new list, and reverse() puts the newest first.
  const myEmail = currentUser.email.toLowerCase();
  const myOrders = orders
    .filter((order) => order.email.toLowerCase() === myEmail)
    .reverse();
  const myReservations = reservations
    .filter((reservation) => reservation.email.toLowerCase() === myEmail)
    .reverse();

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            My <span className="accent">Account</span>
          </h1>
        </div>
      </section>

      <section className="account-page">
        {/* WHO IS SIGNED IN, AND THE SIGN OUT BUTTON */}
        <div className="account-header">
          <div>
            <h2 className="account-greeting">
              Hello, <span className="accent">{currentUser.email}</span>
            </h2>
            <p className="account-role">
              {currentUser.role === "admin" ? "Administrator" : "Customer"}
            </p>
          </div>

          {/* Signing out clears the user. This page then redirects to the login page by itself. */}
          <button className="btn btn-primary" onClick={signout}>
            Sign out
          </button>
        </div>

        {/* MY ORDERS */}
        <div className="account-section">
          <h2 className="account-section-title">My orders</h2>

          {myOrders.length === 0 ? (
            <p className="account-empty">
              You haven't placed an order yet.{" "}
              <Link to="/menu">Browse the menu</Link>
            </p>
          ) : (
            <ul className="account-list">
              {myOrders.map((order) => (
                <li className="account-item" key={order.id}>
                  <div className="account-item-top">
                    {/* Clicking the order number opens its confirmation page and status tracker */}
                    <Link
                      to={`/order/${order.id}`}
                      className="account-item-title"
                    >
                      {order.id}
                    </Link>
                    <span className="account-badge account-badge-approved">
                      {getStatusLabel(order.status, order.orderType)}
                    </span>
                  </div>
                  <p className="account-item-meta">
                    {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                    {order.orderType === "delivery" ? "Delivery" : "Pickup"}
                  </p>
                  {/* "2 × Akara, 1 × Zobo" */}
                  <p>
                    {order.items
                      .map((item) => `${item.quantity} × ${item.name}`)
                      .join(", ")}
                  </p>
                  <p className="account-item-total">
                    ${order.total.toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* MY RESERVATIONS */}
        <div className="account-section">
          <h2 className="account-section-title">My reservations</h2>

          {myReservations.length === 0 ? (
            <p className="account-empty">
              You haven't requested a table yet.{" "}
              <Link to="/reservations">Reserve a table</Link>
            </p>
          ) : (
            <ul className="account-list">
              {myReservations.map((reservation) => (
                <li className="account-item" key={reservation.id}>
                  <div className="account-item-top">
                    <span className="account-item-title">{reservation.id}</span>
                    {/* The badge's color class comes from the status: pending, approved or cancelled */}
                    <span
                      className={`account-badge account-badge-${reservation.status}`}
                    >
                      {reservationStatusLabels[reservation.status]}
                    </span>
                  </div>
                  <p>
                    {formatDate(reservation.date)} at{" "}
                    {formatTime(reservation.time)}
                  </p>
                  <p className="account-item-meta">
                    {reservation.guests}{" "}
                    {reservation.guests === 1 ? "guest" : "guests"} ·{" "}
                    {occasionLabels[reservation.eventType]}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}

export default Account;
