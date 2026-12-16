// CartContext.jsx - the shared cart that any component can use
import { createContext, useContext, useState, useEffect } from "react";
import API_URL from "../services/api";

const CartContext = createContext();

export function CartProvider({ children }) {
  // Load the saved cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("okebo-cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save the cart whenever it changes
  useEffect(() => {
    localStorage.setItem("okebo-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Refresh saved cart details using the current database menu
  useEffect(() => {
    async function refreshCart() {
      try {
        const response = await fetch(`${API_URL}/menu`);

        if (!response.ok) {
          throw new Error("Could not refresh menu details.");
        }

        const menuItems = await response.json();

        // Update names, prices and availability without changing quantities
        setCartItems((currentItems) =>
          currentItems.map((cartItem) => {
            const menuItem = menuItems.find((item) => item.id === cartItem.id);

            // Keep the item visible if it is no longer available
            if (!menuItem) {
              return { ...cartItem, available: false };
            }

            return {
              ...cartItem,
              name: menuItem.name,
              price: menuItem.price,
              available: true,
            };
          }),
        );
      } catch (error) {
        console.error("Cart refresh error:", error);
      }
    }

    refreshCart();
  }, []);

  // Add a dish to the cart
  const addToCart = (dish) => {
    const existing = cartItems.find((item) => item.id === dish.id);

    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...dish, available: true, quantity: 1 }]);
    }
  };

  // Increase or decrease a dish's quantity
  const changeQuantity = (id, change) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // Remove a dish completely
  const removeFromCart = (id) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== id),
    );
  };

  // Empty the cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate the total number of items
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Calculate the cart total
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const value = {
    cartItems,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook for accessing the cart
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext);
}
