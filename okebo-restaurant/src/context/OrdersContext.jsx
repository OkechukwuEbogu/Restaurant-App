// OrdersContext.jsx - keeps every placed order, shared with any component that needs it
import { createContext, useContext, useState, useEffect } from "react";

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  // Load the saved orders when the site starts (same pattern as the cart)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("okebo-orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save the orders every time they change
  useEffect(() => {
    localStorage.setItem("okebo-orders", JSON.stringify(orders));
  }, [orders]);

  // Creates an order from the details we receive, saves it, and returns its id
  const placeOrder = (orderDetails) => {
    const newOrder = {
      ...orderDetails,
      // A simple order number from the clock (the backend will create real ones later)
      id: "OKB-" + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(), // the date and time, as text
      status: "received", // every order starts as "received"
    };
    setOrders([...orders, newOrder]);
    return newOrder.id;
  };

  // Finds one order by its id (gives back undefined if there isn't one)
  const getOrder = (id) => orders.find((order) => order.id === id);

  const value = { orders, placeOrder, getOrder };

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrders() {
  return useContext(OrdersContext);
}
