// Reservations.jsx - the page for booking a table or a special event
import ReservationForm from "../../components/ReservationForm/ReservationForm";
import { useTranslation } from "react-i18next";
import "./Reservations.css";

function Reservations() {
  const { t } = useTranslation();

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            {t("reservationsPage.reserve")}{" "}
            <span className="accent">{t("reservationsPage.table")}</span>
          </h1>
        </div>
      </section>

      <section className="reservations-page">
        <div className="reservations-grid">
          {/* LEFT: information about the events we can host */}
          <div>
            <h2 className="section-title">
              {t("reservationsPage.planning")}{" "}
              <span className="accent">{t("reservationsPage.special")}</span>
            </h2>

            <p className="reservations-text">
              {t("reservationsPage.description")}
            </p>

            <ul className="reservations-list">
              <li>{t("reservationsPage.birthday")}</li>
              <li>{t("reservationsPage.corporate")}</li>
              <li>{t("reservationsPage.family")}</li>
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
