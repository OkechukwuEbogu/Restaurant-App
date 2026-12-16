// OrderConfirmation.jsx - displays an order retrieved from the backend
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useOrders } from "../../context/OrdersContext";
import { useTranslation } from "react-i18next";
import "./OrderConfirmation.css";

// Map the selected language to a date formatting locale
const localeMap = {
  en: "en-CA",
  fr: "fr-CA",
  es: "es-ES",
  ar: "ar",
};

// Translation keys for each order status
const statusKeys = {
  pending: "orderConfirmation.status.pending",
  confirmed: "orderConfirmation.status.confirmed",
  preparing: "orderConfirmation.status.preparing",
  ready: "orderConfirmation.status.ready",
  delivered: "orderConfirmation.status.delivered",
  cancelled: "orderConfirmation.status.cancelled",
};

function OrderConfirmation() {
  const { orderId } = useParams();
  const { getOrder } = useOrders();
  const { t, i18n } = useTranslation();

  const locale = localeMap[i18n.language.split("-")[0]] || "en-CA";

  // Store the order retrieved from the backend
  const [order, setOrder] = useState(null);

  // Track loading and errors
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve the order whenever the order ID changes
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getOrder(orderId);
        setOrder(data);
      } catch (error) {
        setError(error.message || t("orderConfirmation.retrieveError"));
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, getOrder, t]);

  // Translate the order status
  const getStatusLabel = (status) => {
    const key = statusKeys[status];
    return key ? t(key) : status;
  };

  // Format the order date using the selected language
  const formatOrderDate = (date) => {
    return new Date(date).toLocaleString(locale);
  };

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            <span className="accent">
              {loading
                ? t("orderConfirmation.loadingTitle")
                : order
                  ? t("orderConfirmation.confirmedTitle")
                  : t("orderConfirmation.unavailableTitle")}
            </span>
          </h1>
        </div>
      </section>

      <section className="order-page">
        {/* Loading message */}
        {loading ? (
          <div className="order-missing">
            <p>{t("orderConfirmation.retrieving")}</p>
          </div>
        ) : !order ? (
          // Show an error if the order cannot be retrieved
          <div className="order-missing">
            <p>{error || t("orderConfirmation.notFound")}</p>
            <Link to="/menu" className="btn btn-primary">
              {t("orderConfirmation.backToMenu")}
            </Link>
          </div>
        ) : (
          <div className="order-card">
            <h2 className="order-thanks">
              {t("orderConfirmation.thankYou")},{" "}
              <span className="accent">
                {order.customer_name.split(" ")[0]}.
              </span>
            </h2>

            <div className="order-card-header">
              <div>
                <p className="order-label">
                  {t("orderConfirmation.orderNumber")}
                </p>
                <p className="order-number">{order.order_id}</p>
              </div>

              <span className="order-status">
                {getStatusLabel(order.status)}
              </span>
            </div>

            <p>
              {t("orderConfirmation.placedOn")}{" "}
              {formatOrderDate(order.created_at)}
            </p>

            {/* Delivery or pickup details */}
            <div>
              <h3 className="order-section-title">
                {order.order_type === "delivery"
                  ? t("orderConfirmation.deliveryTo")
                  : t("orderConfirmation.pickup")}
              </h3>

              {order.order_type === "delivery" ? (
                <p>{order.delivery_address}</p>
              ) : (
                <p>123 Example Street, Your City</p>
              )}

              <p>
                {order.customer_phone} · {order.customer_email}
              </p>
            </div>

            {/* The dishes */}
            <div>
              <h3 className="order-section-title">
                {t("orderConfirmation.yourOrder")}
              </h3>

              <ul className="order-items">
                {order.items.map((item) => (
                  <li className="order-item" key={item.order_item_id}>
                    <span>
                      {item.quantity} × {item.name}
                    </span>

                    <span>
                      ${(Number(item.unit_price) * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Total calculated by the backend */}
            <div className="order-total">
              <span>{t("orderConfirmation.total")}</span>
              <span>${Number(order.total_amount).toFixed(2)}</span>
            </div>

            {/* Customer notes */}
            {order.order_notes && (
              <div>
                <h3 className="order-section-title">
                  {t("orderConfirmation.yourNotes")}
                </h3>
                <p>{order.order_notes}</p>
              </div>
            )}

            <Link to="/menu" className="btn btn-primary order-button">
              {t("orderConfirmation.backToMenu")}
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default OrderConfirmation;
