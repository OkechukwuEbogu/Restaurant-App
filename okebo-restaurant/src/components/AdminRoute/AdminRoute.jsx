// AdminRoute.jsx - protects pages that only admins can access
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AdminRoute({ children }) {
  const { currentUser, loading } = useAuth();

  // Wait until the backend finishes checking the session
  if (loading) {
    return <p>Checking access...</p>;
  }

  // Redirect signed-out users to login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Prevent customers from accessing admin pages
  if (currentUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // Only admins can see the protected page
  return children;
}

export default AdminRoute;
