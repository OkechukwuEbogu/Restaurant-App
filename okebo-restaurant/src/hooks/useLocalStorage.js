// useLocalStorage.js - a custom hook: works like useState, but the value is also saved in
// localStorage, so it survives refreshes. It's just the cart's load/save code in one place.
import { useState, useEffect } from "react";

// key = the name to save under, initialValue = what to use if nothing is saved yet
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Save every time the value (or the key) changes
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  // The same pair that useState gives, so we use it the same way
  return [value, setValue];
}
