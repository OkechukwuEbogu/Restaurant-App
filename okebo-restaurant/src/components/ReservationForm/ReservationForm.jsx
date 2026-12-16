// ReservationForm.jsx - submits reservation requests to the backend
import { useState } from "react";
import { useReservations } from "../../context/ReservationsContext";
import { useTranslation } from "react-i18next";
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

// Use the selected language when formatting dates and times
const localeMap = {
  en: "en-CA",
  fr: "fr-CA",
  es: "es-ES",
  ar: "ar",
};

function getTodayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function formatDate(dateString, locale) {
  return new Date(dateString + "T00:00:00").toLocaleDateString(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatTime(timeString, locale) {
  return new Date("1970-01-01T" + timeString).toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
  });
}

function ReservationForm() {
  const { addReservation } = useReservations();
  const { t, i18n } = useTranslation();

  const locale = localeMap[i18n.language.split("-")[0]] || "en-CA";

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
      setError(error.message || t("reservation.submitError"));
    } finally {
      setLoading(false);
    }
  };

  // Show the confirmation after a successful reservation
  if (confirmation) {
    return (
      <div className="reservation-confirmation">
        <h3 className="reservation-confirmation-title">
          {t("reservation.confirmationTitle")}
        </h3>

        <p>
          {t("reservation.thankYou")}, {confirmation.name.split(" ")[0]}.{" "}
          {t("reservation.receivedRequest")}{" "}
          <strong>
            {confirmation.guests}{" "}
            {confirmation.guests === 1
              ? t("reservation.guest")
              : t("reservation.guests")}
          </strong>{" "}
          {t("reservation.on")}{" "}
          <strong>{formatDate(confirmation.date, locale)}</strong>{" "}
          {t("reservation.at")}{" "}
          <strong>{formatTime(confirmation.time, locale)}</strong>.
        </p>

        <p>
          {t("reservation.reference")}: <strong>{confirmation.id}</strong>
        </p>

        <p>{t("reservation.confirmationNote")}</p>

        <button
          className="btn btn-primary"
          onClick={() => setConfirmation(null)}
        >
          {t("reservation.anotherReservation")}
        </button>
      </div>
    );
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <label htmlFor="res-name">{t("reservation.name")}</label>
      <input
        id="res-name"
        name="name"
        type="text"
        required
        value={form.name}
        onChange={handleChange}
      />

      <label htmlFor="res-email">{t("reservation.email")}</label>
      <input
        id="res-email"
        name="email"
        type="email"
        required
        value={form.email}
        onChange={handleChange}
      />

      <label htmlFor="res-phone">{t("reservation.phone")}</label>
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
          <label htmlFor="res-date">{t("reservation.date")}</label>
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
          <label htmlFor="res-time">{t("reservation.time")}</label>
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
          <label htmlFor="res-guests">{t("reservation.guestsLabel")}</label>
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

      <label htmlFor="res-event">{t("reservation.occasion")}</label>
      <select
        id="res-event"
        name="eventType"
        value={form.eventType}
        onChange={handleChange}
      >
        <option value="dining">{t("reservation.dining")}</option>
        <option value="birthday">{t("reservation.birthday")}</option>
        <option value="corporate">{t("reservation.corporate")}</option>
        <option value="other">{t("reservation.other")}</option>
      </select>

      <label htmlFor="res-notes">{t("reservation.specialRequests")}</label>
      <textarea
        id="res-notes"
        name="notes"
        rows="4"
        placeholder={t("reservation.notesPlaceholder")}
        value={form.notes}
        onChange={handleChange}
      ></textarea>

      {/* Display an error if the backend rejects the reservation */}
      {error && <p className="reservation-error">{error}</p>}

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? t("reservation.submitting") : t("reservation.requestTable")}
      </button>

      <p className="reservation-note">{t("reservation.confirmationNote")}</p>
    </form>
  );
}

export default ReservationForm;
