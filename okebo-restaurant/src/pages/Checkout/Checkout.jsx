// Checkout.jsx - where the visitor enters their details and places the order
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Checkout.css";
import { useNavigate } from "react-router-dom";
import { useOrders } from "../../context/OrdersContext";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { placeOrder } = useOrders();
  // useNavigate gives us a function that changes the page from code
  const navigate = useNavigate();

  // ONE state object holds every field of the form
  const [form, setForm] = useState({
    orderType: "delivery", // "delivery" or "pickup"
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });

  // One function updates whichever input was changed.
  // event.target.name is the input's name attribute (like "email"),
  // and event.target.value is what the visitor typed.
  const handleChange = (event) => {
    const { name, value } = event.target;
    // Copy the old form, then replace only the field that changed.
    // [name] uses the VALUE of the variable as the key: if name is "email", this sets email.
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // stops the page from reloading

    // Save the order. placeOrder gives us back the new order's id.
    const orderId = placeOrder({ ...form, items: cartItems, total: cartTotal });

    // Empty the cart, since its contents are now an order
    clearCart();

    // Go to the confirmation page for this order, for example /order/OKB-482913
    navigate(`/order/${orderId}`);
  };

  return (
    <main>
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            <span className="accent">Checkout</span>
          </h1>
        </div>
      </section>

      <section className="checkout-page">
        {/* Nothing to check out if the cart is empty */}
        {cartItems.length === 0 ? (
          <div className="checkout-empty">
            <p>Your cart is empty.</p>
            <Link to="/menu" className="btn btn-primary">
              Browse the Menu
            </Link>
          </div>
        ) : (
          <div className="checkout-layout">
            {/* LEFT: the form */}
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h2 className="checkout-heading">
                How would you like your order?
              </h2>
              <div className="order-type">
                {/* Radio buttons: only one of the two can be selected.
                    checked is true for the option that matches the state. */}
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
                  Delivery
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
                  Pickup
                </label>
              </div>

              <h2 className="checkout-heading">Your details</h2>

              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
              />

              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
              />

              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
              />

              {/* "&&" means: draw this part only when delivery is selected.
                  Because the address fields aren't drawn for pickup, "required" only applies to delivery. */}
              {form.orderType === "delivery" && (
                <>
                  <h2 className="checkout-heading">Delivery address</h2>

                  <label htmlFor="address">Street address</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    value={form.address}
                    onChange={handleChange}
                  />

                  <label htmlFor="city">City</label>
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

              {/* For pickup, show where to collect the order (placeholder address) */}
              {form.orderType === "pickup" && (
                <p className="checkout-note">
                  You can pick up your order at 123 Example Street, Your City.
                </p>
              )}

              <label htmlFor="notes">Notes for the kitchen (optional)</label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                placeholder="Allergies, spice level, delivery instructions..."
                value={form.notes}
                onChange={handleChange}
              ></textarea>

              <button type="submit" className="btn btn-primary">
                Place Order
              </button>
            </form>

            {/* RIGHT: a summary of what's being ordered */}
            <aside className="checkout-summary">
              <h2 className="checkout-summary-title">Your order</h2>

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
                <span>Total</span>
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
