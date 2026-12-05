// Cart.jsx - the page that shows what the visitor has added to their cart
import { Link } from "react-router-dom";
import { LuMinus, LuPlus, LuTrash2 } from "react-icons/lu";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  // Take what we need out of the shared cart box
  const { cartItems, changeQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <main>
      {/* The same dark banner we used on the Menu page */}
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            Your <span className="accent">Cart</span>
          </h1>
        </div>
      </section>

      <section className="cart-page">
        {/* condition ? showThis : showThat
            If the cart is empty we show a message, otherwise the cart itself */}
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link to="/menu" className="btn btn-primary">
              Browse the Menu
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* LEFT: one row for each dish in the cart */}
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li className="cart-item" key={item.id}>
                  <div>
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>

                  {/* The minus and plus buttons around the quantity */}
                  <div className="cart-item-quantity">
                    <button
                      aria-label={`Remove one ${item.name}`}
                      onClick={() => changeQuantity(item.id, -1)}
                    >
                      <LuMinus />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      aria-label={`Add one ${item.name}`}
                      onClick={() => changeQuantity(item.id, 1)}
                    >
                      <LuPlus />
                    </button>
                  </div>

                  {/* Price times quantity for this row */}
                  <p className="cart-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    className="cart-item-remove"
                    aria-label={`Remove ${item.name} from the cart`}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <LuTrash2 />
                  </button>
                </li>
              ))}
            </ul>

            {/* RIGHT: the order summary */}
            <aside className="cart-summary">
              <h2 className="cart-summary-title">Order Summary</h2>
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <p className="cart-summary-note">
                You'll choose delivery or pickup at checkout.
              </p>
              <Link to="/checkout" className="btn btn-primary">
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default Cart;
