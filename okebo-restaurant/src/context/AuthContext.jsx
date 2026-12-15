// AuthContext.jsx - who is signed in. The backend session is the source of truth.
import { createContext, useContext, useEffect, useState } from "react";
import API_URL from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // The signed-in user: { userId, email, role }, or null
  const [currentUser, setCurrentUser] = useState(null);

  // true while we're still asking the backend whether a session exists
  const [loading, setLoading] = useState(true);

  // Runs once when the site loads. If the browser still has a valid session cookie,
  // /api/profile answers with the user and we are signed in again after a refresh.
  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch(`${API_URL}/profile`, {
          credentials: "include",
        });

        if (response.ok) {
          const data = await response.json();
          setCurrentUser(data.user);
        }
      } catch (error) {
        console.error("Unable to check the session:", error);
      } finally {
        // Success or failure, we're done checking
        setLoading(false);
      }
    }

    checkSession();
  }, []);

  const signup = async (email, password) => {
    try {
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
        credentials: "include", // lets the browser receive and store the session cookie
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        return { success: false, message: data.message };
      }

      // The backend now answers with { message, user }
      setCurrentUser(data.user);
      return { success: true };
    } catch {
      return {
        success: false,
        message: "Could not reach the server. Is the backend running?",
      };
    }
  };

  // Ask the backend to destroy the session, then clear the user in React
  const signout = async () => {
    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout request failed:", error);
    }
    setCurrentUser(null);
  };

  const value = { currentUser, loading, signup, signin, signout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
