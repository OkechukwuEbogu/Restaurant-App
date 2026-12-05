// ReservationForm.jsx - the table reservation form. It saves the request and then
// shows a confirmation. It's used on the Home page and on the Reservations page.
import { useState } from "react";
import { useReservations } from "../../context/ReservationsContext";
import "./ReservationForm.css";

// The form's starting values (outside the component, so it's created only once)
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

// Today's date as "YYYY-MM-DD", used to stop people from picking a day in the past
function getTodayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0"); // "3" becomes "03"
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

// "2026-12-05" becomes "Saturday, December 5, 2026"
function formatDate(dateString) {
  return new Date(dateString + "T00:00:00").toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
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

function ReservationForm() {
  const { addReservation } = useReservations();

  // All the fields in one object, like the checkout form
  const [form, setForm] = useState(emptyForm);

  // The saved reservation, once submitted (null means "show the form")
  const [confirmation, setConfirmation] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Number() turns the guests text into a number before saving
    const saved = addReservation({ ...form, guests: Number(form.guests) });
    setConfirmation(saved); // switch to the confirmation view
    setForm(emptyForm); // clear the form for next time
  };

  // If a reservation was just made, show the confirmation instead of the form.
  // (Hooks like useState always come BEFORE a return like this one.)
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
          {/* min stops the visitor from choosing a day that has already passed */}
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

      {/* A dropdown. Like the other fields, its value comes from state. */}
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

      <button type="submit" className="btn btn-primary">
        Request a Table
      </button>
      <p className="reservation-note">
        We’ll be in touch to confirm your table.
      </p>
    </form>
  );
}

export default ReservationForm;
