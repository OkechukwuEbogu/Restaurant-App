// ReservationForm.jsx - submits reservation requests to the backend
import { useState } from "react";
import { useReservations } from "../../context/ReservationsContext";
import "./ReservationForm.css";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: 2,
  eventType: "dining",
  notes: "",
};

function getTodayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function formatDate(dateString) {
  return new Date(dateString + "T00:00:00").toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatTime(timeString) {
  return new Date("1970-01-01T" + timeString).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function ReservationForm() {
  const { addReservation } = useReservations();

  const [form, setForm] = useState(emptyForm);
  const [confirmation, setConfirmation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  // Submit the reservation to the backend
  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Save the reservation in MySQL
      const saved = await addReservation({
        ...form,
        guests: Number(form.guests),
      });

      // Show confirmation only after successful submission
      setConfirmation(saved);
      setForm(emptyForm);
    } catch (error) {
      setError(error.message || "Could not submit your reservation.");
    } finally {
      setLoading(false);
    }
  };

  // Show the confirmation after a successful reservation
  if (confirmation) {
    return (
      <div className="reservation-confirmation">
        <h3 className="reservation-confirmation-title">
          Reservation requested
        </h3>

        <p>
          Thank you, {confirmation.name.split(" ")[0]}. We've received your
          request for{" "}
          <strong>
            {confirmation.guests}{" "}
            {confirmation.guests === 1 ? "guest" : "guests"}
          </strong>{" "}
          on <strong>{formatDate(confirmation.date)}</strong> at{" "}
          <strong>{formatTime(confirmation.time)}</strong>.
        </p>

        <p>
          Reference: <strong>{confirmation.id}</strong>
        </p>

        <p>We'll be in touch to confirm your table.</p>

        <button
          className="btn btn-primary"
          onClick={() => setConfirmation(null)}
        >
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <label htmlFor="res-name">Your name</label>
      <input
        id="res-name"
        name="name"
        type="text"
        required
        value={form.name}
        onChange={handleChange}
      />

      <label htmlFor="res-email">Email</label>
      <input
        id="res-email"
        name="email"
        type="email"
        required
        value={form.email}
        onChange={handleChange}
      />

      <label htmlFor="res-phone">Phone number</label>
      <input
        id="res-phone"
        name="phone"
        type="tel"
        required
        value={form.phone}
        onChange={handleChange}
      />

      <div className="reservation-row">
        <div>
          <label htmlFor="res-date">Date</label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={getTodayString()}
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="res-time">Time</label>
          <input
            id="res-time"
            name="time"
            type="time"
            required
            value={form.time}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="res-guests">Guests</label>
          <input
            id="res-guests"
            name="guests"
            type="number"
            required
            min="1"
            max="50"
            value={form.guests}
            onChange={handleChange}
          />
        </div>
      </div>

      <label htmlFor="res-event">Occasion</label>
      <select
        id="res-event"
        name="eventType"
        value={form.eventType}
        onChange={handleChange}
      >
        <option value="dining">Regular dining</option>
        <option value="birthday">Birthday party</option>
        <option value="corporate">Corporate gathering</option>
        <option value="other">Other special event</option>
      </select>

      <label htmlFor="res-notes">Special requests</label>
      <textarea
        id="res-notes"
        name="notes"
        rows="4"
        placeholder="Tell us about the event, dietary needs, seating..."
        value={form.notes}
        onChange={handleChange}
      ></textarea>

      {/* Display an error if the backend rejects the reservation */}
      {error && <p className="reservation-error">{error}</p>}

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Submitting..." : "Request a Table"}
      </button>

      <p className="reservation-note">
        We’ll be in touch to confirm your table.
      </p>
    </form>
  );
}

export default ReservationForm;
