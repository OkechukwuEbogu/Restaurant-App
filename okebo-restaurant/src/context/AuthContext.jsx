// AuthContext.jsx - who is signed in, now talking to the real backend
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import API_URL from "../services/api";
const AuthContext = createContext();

export function AuthProvider({ children }) {
  // The signed-in user: { userId, email, role }, or null if nobody is signed in.
  // It's saved so the page remembers the user after a refresh.
  // IMPORTANT: this is only for deciding what to SHOW. Anyone can edit it in DevTools,
  // so the backend must check permissions itself (that's the sessions step).
  const [currentUser, setCurrentUser] = useLocalStorage(
    "okebo-current-user",
    null,
  );

  const signup = async (email, password) => {
    try {
      // Full backend address, plus credentials so cookies work once we add sessions
      const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, message: data.message };
      }

      return { success: true };
    } catch {
      return {
        success: false,
        message: "Could not reach the server. Is the backend running?",
      };
    }
  };

  const signin = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, message: data.message };
      }

      setCurrentUser({
        userId: data.userId,
        email: data.email,
        role: data.role,
      });
      return { success: true };
    } catch {
      return {
        success: false,
        message: "Could not reach the server. Is the backend running?",
      };
    }
  };

  const signout = () => {
    setCurrentUser(null);
  };

  const value = { currentUser, signup, signin, signout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
