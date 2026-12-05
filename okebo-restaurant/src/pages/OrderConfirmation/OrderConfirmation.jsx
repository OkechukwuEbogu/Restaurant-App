// OrderConfirmation.jsx - shown after placing an order, and whenever its address is opened
import { Link, useParams } from "react-router-dom";
import { useOrders } from "../../context/OrdersContext";
import "./OrderConfirmation.css";

// The text shown for each status (in the next step we'll add a full progress tracker)
const statusLabels = {
  received: "Order received",
  preparing: "Being prepared",
  ready: "Ready",
  delivered: "Completed",
};

function OrderConfirmation() {
  // useParams reads the changing part of the address.
  // For "/order/OKB-482913" the route is "/order/:orderId", so orderId is "OKB-482913".
  const { orderId } = useParams();
  const { getOrder } = useOrders();

  // Look the order up (this is undefined if no order has that id)
  const order = getOrder(orderId);

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            <span className="accent">
              {order ? "Order confirmed" : "Order not found"}
            </span>
          </h1>
        </div>
      </section>

      <section className="order-page">
        {!order ? (
          // No order with this id
          <div className="order-missing">
            <p>We couldn't find that order on this device.</p>
            <Link to="/menu" className="btn btn-primary">
              Back to the Menu
            </Link>
          </div>
        ) : (
          <div className="order-card">
            <h2 className="order-thanks">
              {/* split(' ')[0] takes the first word of the name */}
              Thank you,{" "}
              <span className="accent">{order.name.split(" ")[0]}.</span>
            </h2>

            <div className="order-card-header">
              <div>
                <p className="order-label">Order number</p>
                <p className="order-number">{order.id}</p>
              </div>
              <span className="order-status">{statusLabels[order.status]}</span>
            </div>

            <p>Placed on {new Date(order.createdAt).toLocaleString()}</p>

            {/* Delivery or pickup details */}
            <div>
              <h3 className="order-section-title">
                {order.orderType === "delivery" ? "Delivery to" : "Pickup"}
              </h3>
              {order.orderType === "delivery" ? (
                <p>
                  {order.address}, {order.city}
                </p>
              ) : (
                <p>123 Example Street, Your City</p>
              )}
              <p>
                {order.phone} · {order.email}
              </p>
            </div>

            {/* The dishes */}
            <div>
              <h3 className="order-section-title">Your order</h3>
              <ul className="order-items">
                {order.items.map((item) => (
                  <li className="order-item" key={item.id}>
                    <span>
                      {item.quantity} × {item.name}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-total">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>

            {/* Only shown when the customer wrote a note */}
            {order.notes && (
              <div>
                <h3 className="order-section-title">Your notes</h3>
                <p>{order.notes}</p>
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
