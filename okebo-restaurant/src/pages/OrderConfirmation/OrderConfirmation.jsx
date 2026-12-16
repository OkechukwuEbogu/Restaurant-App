// OrderConfirmation.jsx - displays an order retrieved from the backend
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useOrders } from "../../context/OrdersContext";
import "./OrderConfirmation.css";

// The text shown for each order status
const statusLabels = {
  pending: "Order received",
  confirmed: "Order confirmed",
  preparing: "Being prepared",
  ready: "Ready",
  delivered: "Completed",
  cancelled: "Cancelled",
};

function OrderConfirmation() {
  const { orderId } = useParams();
  const { getOrder } = useOrders();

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
        setError(error.message || "Could not retrieve your order.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, getOrder]);

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            <span className="accent">
              {loading
                ? "Loading order..."
                : order
                  ? "Order confirmed"
                  : "Order unavailable"}
            </span>
          </h1>
        </div>
      </section>

      <section className="order-page">
        {/* Loading message */}
        {loading ? (
          <div className="order-missing">
            <p>Retrieving your order...</p>
          </div>
        ) : !order ? (
          // Show an error if the order cannot be retrieved
          <div className="order-missing">
            <p>{error || "We couldn't find that order."}</p>
            <Link to="/menu" className="btn btn-primary">
              Back to the Menu
            </Link>
          </div>
        ) : (
          <div className="order-card">
            <h2 className="order-thanks">
              Thank you,{" "}
              <span className="accent">
                {order.customer_name.split(" ")[0]}.
              </span>
            </h2>

            <div className="order-card-header">
              <div>
                <p className="order-label">Order number</p>
                <p className="order-number">{order.order_id}</p>
              </div>

              <span className="order-status">
                {statusLabels[order.status] || order.status}
              </span>
            </div>

            <p>Placed on {new Date(order.created_at).toLocaleString()}</p>

            {/* Delivery or pickup details */}
            <div>
              <h3 className="order-section-title">
                {order.order_type === "delivery" ? "Delivery to" : "Pickup"}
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
              <h3 className="order-section-title">Your order</h3>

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
              <span>Total</span>
              <span>${Number(order.total_amount).toFixed(2)}</span>
            </div>

            {/* Customer notes */}
            {order.order_notes && (
              <div>
                <h3 className="order-section-title">Your notes</h3>
                <p>{order.order_notes}</p>
              </div>
            )}

            <Link to="/menu" className="btn btn-primary order-button">
              Back to the Menu
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default OrderConfirmation;
