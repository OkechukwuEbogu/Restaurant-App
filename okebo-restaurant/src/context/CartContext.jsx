// CartContext.jsx - the shared cart that any component can use
import { createContext, useContext, useState, useEffect } from "react";

// 1. Create the shared box. It starts empty, and the Provider below fills it.
const CartContext = createContext();

// 2. The Provider component: it owns the cart state and shares it.
// "children" is a special prop: it holds whatever we place between the
// <CartProvider> tags (in our case, the whole app).
export function CartProvider({ children }) {
  // useState can be given a function instead of a value. React runs it only once,
  // when the component first appears, and uses what it returns as the starting value.
  const [cartItems, setCartItems] = useState(() => {
    try {
      // Look for a saved cart under the name "okebo-cart"
      const saved = localStorage.getItem("okebo-cart");
      // If something was saved, turn the text back into a list. If not, start empty.
      return saved ? JSON.parse(saved) : [];
    } catch {
      // If the saved text is damaged or storage isn't available, start with an empty cart
      return [];
    }
  });
  // useEffect with [cartItems] at the end runs after the first render and again
  // every time cartItems changes. Each time, we save the cart as text.
  useEffect(() => {
    localStorage.setItem("okebo-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // const [cartItems, setCartItems] = useLocalStorage('okebo-cart', [])

  // Adds a dish: if it's already in the cart, increase its quantity, otherwise add it
  const addToCart = (dish) => {
    const existing = cartItems.find((item) => item.id === dish.id);

    if (existing) {
      // map() builds a NEW list where only the matching dish has its quantity increased
      setCartItems(
        cartItems.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      // A NEW list with the dish added at the end, starting at quantity 1.
      // { ...dish, quantity: 1 } copies the dish's details and adds the quantity.
      setCartItems([...cartItems, { ...dish, quantity: 1 }]);
    }
  };
  // Changes a dish's quantity by +1 or -1. If the quantity reaches 0, the dish is removed.
  const changeQuantity = (id, change) => {
    setCartItems(
      cartItems
        // First map(): build a list where the matching dish has its new quantity
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item,
        )
        // Then filter(): keep only the dishes that still have a quantity above 0
        .filter((item) => item.quantity > 0),
    );
  };

  // Removes a dish completely, whatever its quantity
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Empties the cart (we'll use this after an order is placed)
  const clearCart = () => {
    setCartItems([]);
  };

  // The total number of items (e.g. 2 Akara + 1 Zobo = 3).
  // reduce() walks through the list and adds up the quantities.
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  // The total price: each dish's price times its quantity, added up
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  // Everything we want other components to be able to use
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

// 3. The custom hook: components call useCart() to get the things in the box.
// (The comment below silences a harmless editor warning about exporting two things.)
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext);
}
