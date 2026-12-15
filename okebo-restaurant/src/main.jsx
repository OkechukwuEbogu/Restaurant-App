import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
// Load variables first so global.css can use them
import "./styles/variables.css";
import "./styles/global.css";
import { OrdersProvider } from "./context/OrdersContext";

import App from "./App.jsx";
import { ReservationsProvider } from "./context/ReservationsContext";
import { AuthProvider } from "./context/AuthContext";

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
