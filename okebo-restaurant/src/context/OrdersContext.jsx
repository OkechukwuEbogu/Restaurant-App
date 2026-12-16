// OrdersContext.jsx - handles placing and retrieving orders from the backend
import { createContext, useContext } from "react";
import API_URL from "../services/api";

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  // Send the order to the backend
  const placeOrder = async (orderDetails) => {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        customer_name: orderDetails.name,
        customer_email: orderDetails.email,
        customer_phone: orderDetails.phone,
        order_type: orderDetails.orderType,
        delivery_address:
          orderDetails.orderType === "delivery"
            ? `${orderDetails.address}, ${orderDetails.city}`
            : null,
        order_notes: orderDetails.notes,
        items: orderDetails.items.map((item) => ({
          menu_item_id: item.id,
          quantity: item.quantity,
        })),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not place order.");
    }

    return data;
  };

  // Retrieve a particular order from the backend
  const getOrder = async (orderId) => {
    const response = await fetch(`${API_URL}/orders/${orderId}`, {
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not retrieve order.");
    }

    return data;
  };

  // Retrieve all orders belonging to the signed-in customer
  const getMyOrders = async () => {
    const response = await fetch(`${API_URL}/orders`, {
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not retrieve your orders.");
    }

    return data;
  };

  const value = { placeOrder, getOrder, getMyOrders };

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrdersContext);
}
