// Checkout.jsx - where the visitor enters their details and places the order
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrdersContext";
import { useTranslation } from "react-i18next";
import "./Checkout.css";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Form fields
  const [form, setForm] = useState({
    orderType: "delivery",
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });

  // Track submission and errors
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  // Submit the order to the backend
  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Send customer details and cart items to the backend
      const result = await placeOrder({
        ...form,
        items: cartItems,
      });

      // Clear the cart only after the backend confirms success
      clearCart();

      // Navigate using the actual database order ID
      navigate(`/order/${result.orderId}`);
    } catch (error) {
      // Display any error returned by the backend
      setError(error.message || t("checkout.orderError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            <span className="accent">{t("checkout.title")}</span>
          </h1>
        </div>
      </section>

      <section className="checkout-page">
        {cartItems.length === 0 ? (
          <div className="checkout-empty">
            <p>{t("cart.empty")}</p>
            <Link to="/menu" className="btn btn-primary">
              {t("cart.browseMenu")}
            </Link>
          </div>
        ) : (
          <div className="checkout-layout">
            {/* LEFT: the form */}
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h2 className="checkout-heading">{t("checkout.howOrder")}</h2>

              <div className="order-type">
                <label
                  className={
                    form.orderType === "delivery"
                      ? "order-type-option selected"
                      : "order-type-option"
                  }
                >
                  <input
                    type="radio"
                    name="orderType"
                    value="delivery"
                    checked={form.orderType === "delivery"}
                    onChange={handleChange}
                  />
                  {t("checkout.delivery")}
                </label>

                <label
                  className={
                    form.orderType === "pickup"
                      ? "order-type-option selected"
                      : "order-type-option"
                  }
                >
                  <input
                    type="radio"
                    name="orderType"
                    value="pickup"
                    checked={form.orderType === "pickup"}
                    onChange={handleChange}
                  />
                  {t("checkout.pickup")}
                </label>
              </div>

              <h2 className="checkout-heading">{t("checkout.details")}</h2>

              <label htmlFor="name">{t("checkout.fullName")}</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
              />

              <label htmlFor="email">{t("checkout.email")}</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
              />

              <label htmlFor="phone">{t("checkout.phone")}</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
              />

              {/* Show address fields only for delivery */}
              {form.orderType === "delivery" && (
                <>
                  <h2 className="checkout-heading">
                    {t("checkout.deliveryAddress")}
                  </h2>

                  <label htmlFor="address">{t("checkout.streetAddress")}</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    value={form.address}
                    onChange={handleChange}
                  />

                  <label htmlFor="city">{t("checkout.city")}</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    required
                    value={form.city}
                    onChange={handleChange}
                  />
                </>
              )}

              {/* Pickup location */}
              {form.orderType === "pickup" && (
                <p className="checkout-note">{t("checkout.pickupMessage")}</p>
              )}

              <label htmlFor="notes">{t("checkout.kitchenNotes")}</label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                placeholder={t("checkout.notesPlaceholder")}
                value={form.notes}
                onChange={handleChange}
              ></textarea>

              {/* Display backend errors */}
              {error && <p className="checkout-error">{error}</p>}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading
                  ? t("checkout.placingOrder")
                  : t("checkout.placeOrder")}
              </button>
            </form>

            {/* RIGHT: order summary */}
            <aside className="checkout-summary">
              <h2 className="checkout-summary-title">
                {t("checkout.yourOrder")}
              </h2>

              <ul className="checkout-summary-list">
                {cartItems.map((item) => (
                  <li className="checkout-summary-item" key={item.id}>
                    <span>
                      {item.quantity} × {item.name}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>

              <div className="checkout-summary-total">
                <span>{t("checkout.total")}</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default Checkout;
