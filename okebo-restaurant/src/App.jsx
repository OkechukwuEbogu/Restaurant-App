// App.jsx - the root of the website
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import { Routes, Route } from "react-router-dom";
import Menu from "./pages/Menu/Menu";
import ScrollHandler from "./components/ScrollHandler/ScrollHandler";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation/OrderConfirmation";
import Reservations from "./pages/Reservations/Reservations";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Account from "./pages/Account/Account";
import AdminRoute from "./components/AdminRoute/AdminRoute";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import AdminMenu from "./pages/AdminMenu/AdminMenu";
import MyOrders from "./pages/MyOrders/MyOrders";
import Reviews from "./pages/Reviews/Reviews";
import AdminReviews from "./pages/AdminReviews/AdminReviews";

function App() {
  return (
    <>
      <ScrollHandler />
      <Navbar />

      {/* Only this middle part changes with the URL. */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<Account />} />

        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:orderId" element={<OrderConfirmation />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/reviews" element={<Reviews />} />

        {/* Only signed-in administrators can access this route */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/menu"
          element={
            <AdminRoute>
              <AdminMenu />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/reviews"
          element={
            <AdminRoute>
              <AdminReviews />
            </AdminRoute>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
