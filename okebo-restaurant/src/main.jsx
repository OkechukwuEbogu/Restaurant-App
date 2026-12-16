import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { OrdersProvider } from "./context/OrdersContext";
import { ReservationsProvider } from "./context/ReservationsContext";
import { AuthProvider } from "./context/AuthContext";
import App from "./App.jsx";

// Load styles and language configuration
import "./styles/variables.css";
import "./styles/global.css";
import "./i18n";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <OrdersProvider>
            <ReservationsProvider>
              <App />
            </ReservationsProvider>
          </OrdersProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
