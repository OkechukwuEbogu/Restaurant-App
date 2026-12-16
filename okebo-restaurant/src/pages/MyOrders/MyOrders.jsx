// MyOrders.jsx - displays the signed-in customer's order history
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useOrders } from "../../context/OrdersContext";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";
import "./MyOrders.css";

const localeMap = {
  en: "en-CA",
  fr: "fr-CA",
  es: "es-ES",
  ar: "ar",
};

const statusKeys = {
  pending: "myOrdersPage.status.pending",
  confirmed: "myOrdersPage.status.confirmed",
  preparing: "myOrdersPage.status.preparing",
  ready: "myOrdersPage.status.ready",
  delivered: "myOrdersPage.status.delivered",
  cancelled: "myOrdersPage.status.cancelled",
};

function MyOrders() {
  const { getMyOrders } = useOrders();
  const { currentUser, loading: authLoading } = useAuth();
  const { t, i18n } = useTranslation();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const locale = localeMap[i18n.language.split("-")[0]] || "en-CA";

  // Retrieve the customer's orders from the backend
  useEffect(() => {
    if (authLoading || !currentUser || currentUser.role !== "customer") {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMyOrders();
        setOrders(data);
      } catch (error) {
        setError(error.message || t("myOrdersPage.loadError"));
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [authLoading, currentUser, getMyOrders, t]);

  // Format the order date using the selected language
  const formatDate = (date) => {
    return new Date(date).toLocaleString(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // Translate the order status
  const getStatusLabel = (status) => {
    const key = statusKeys[status];
    return key ? t(key) : status;
  };

  // Wait until the authentication check is complete
  if (authLoading) {
    return (
      <main className="my-orders-page">
        <p className="my-orders-message">{t("myOrdersPage.checkingAccess")}</p>
      </main>
    );
  }

  // Customers must sign in before viewing their orders
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Administrators use the Admin Dashboard instead
  if (currentUser.role !== "customer") {
    return <Navigate to="/admin" replace />;
  }

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">{t("myOrdersPage.title")}</h1>
          <p className="my-orders-banner-text">{t("myOrdersPage.subtitle")}</p>
        </div>
      </section>

      <section className="my-orders-page">
        {loading ? (
          <p className="my-orders-message">{t("myOrdersPage.loading")}</p>
        ) : error ? (
          <div className="my-orders-empty">
            <p>{error}</p>
            <button
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              {t("myOrdersPage.tryAgain")}
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="my-orders-empty">
            <h2>{t("myOrdersPage.emptyTitle")}</h2>
            <p>{t("myOrdersPage.emptyMessage")}</p>
            <Link to="/menu" className="btn btn-primary">
              {t("myOrdersPage.browseMenu")}
            </Link>
          </div>
        ) : (
          <div className="my-orders-content">
            <div className="my-orders-heading">
              <h2>{t("myOrdersPage.yourOrders")}</h2>
              <p>
                {orders.length}{" "}
                {orders.length === 1
                  ? t("myOrdersPage.order")
                  : t("myOrdersPage.orders")}
              </p>
            </div>

            <div className="my-orders-list">
              {orders.map((order) => (
                <article className="my-order-card" key={order.order_id}>
                  <div className="my-order-top">
                    <div>
                      <p className="my-order-label">
                        {t("myOrdersPage.orderNumber")}
                      </p>
                      <h3>#{order.order_id}</h3>
                    </div>

                    <span className={`my-order-status status-${order.status}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>

                  <div className="my-order-details">
                    <div>
                      <span>{t("myOrdersPage.date")}</span>
                      <p>{formatDate(order.created_at)}</p>
                    </div>

                    <div>
                      <span>{t("myOrdersPage.orderType")}</span>
                      <p>
                        {order.order_type === "delivery"
                          ? t("myOrdersPage.delivery")
                          : t("myOrdersPage.pickup")}
                      </p>
                    </div>

                    <div>
                      <span>{t("myOrdersPage.total")}</span>
                      <p>${Number(order.total_amount).toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="my-order-footer">
                    <Link
                      to={`/order/${order.order_id}`}
                      className="my-order-link"
                    >
                      {t("myOrdersPage.viewOrder")}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default MyOrders;
