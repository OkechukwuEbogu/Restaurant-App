// Cart.jsx - the page that shows what the visitor has added to their cart
import { Link } from "react-router-dom";
import { LuMinus, LuPlus, LuTrash2 } from "react-icons/lu";
import { useCart } from "../../context/CartContext";
import { useTranslation } from "react-i18next";
import "./Cart.css";

function Cart() {
  const { cartItems, changeQuantity, removeFromCart, cartTotal } = useCart();
  const { t } = useTranslation();

  return (
    <main>
      {/* PAGE BANNER */}
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            {t("cart.your")} <span className="accent">{t("cart.title")}</span>
          </h1>
        </div>
      </section>

      <section className="cart-page">
        {/* Show a message if the cart is empty */}
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>{t("cart.empty")}</p>
            <Link to="/menu" className="btn btn-primary">
              {t("cart.browseMenu")}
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
                      ${item.price.toFixed(2)} {t("cart.each")}
                    </p>
                  </div>

                  {/* Quantity controls */}
                  <div className="cart-item-quantity">
                    <button
                      aria-label={`${t("cart.removeOne")} ${item.name}`}
                      onClick={() => changeQuantity(item.id, -1)}
                    >
                      <LuMinus />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      aria-label={`${t("cart.addOne")} ${item.name}`}
                      onClick={() => changeQuantity(item.id, 1)}
                    >
                      <LuPlus />
                    </button>
                  </div>

                  {/* Price times quantity */}
                  <p className="cart-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    className="cart-item-remove"
                    aria-label={`${t("cart.remove")} ${item.name} ${t("cart.fromCart")}`}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <LuTrash2 />
                  </button>
                </li>
              ))}
            </ul>

            {/* RIGHT: order summary */}
            <aside className="cart-summary">
              <h2 className="cart-summary-title">{t("cart.orderSummary")}</h2>

              <div className="cart-summary-row">
                <span>{t("cart.subtotal")}</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              <p className="cart-summary-note">{t("cart.checkoutNote")}</p>

              <Link to="/checkout" className="btn btn-primary">
                {t("cart.checkout")}
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default Cart;
