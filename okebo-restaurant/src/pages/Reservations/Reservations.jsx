// Reservations.jsx - the page for booking a table or a special event
import ReservationForm from "../../components/ReservationForm/ReservationForm";
import "./Reservations.css";

function Reservations() {
  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            Reserve a <span className="accent">Table</span>
          </h1>
        </div>
      </section>

      <section className="reservations-page">
        <div className="reservations-grid">
          {/* LEFT: a few words about what we can host */}
          <div>
            <h2 className="section-title">
              Planning something <span className="accent">special?</span>
            </h2>
            <p className="reservations-text">
              Book a table for dinner, or let us host your celebration. Choose
              the occasion in the form and tell us what you have in mind.
            </p>
            <ul className="reservations-list">
              <li>Birthday parties</li>
              <li>Corporate gatherings</li>
              <li>Family celebrations</li>
            </ul>
          </div>

          {/* RIGHT: the same form component used on the Home page */}
          <ReservationForm />
        </div>
      </section>
    </main>
  );
}

export default Reservations;
