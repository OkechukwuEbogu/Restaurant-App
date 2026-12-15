// App.jsx - the root of the website: navbar on top, page in the middle, footer at the bottom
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

function App() {
  return (
    <>
      <ScrollHandler />
      <Navbar />

      {/* Only this middle part changes with the URL.
          The Navbar and Footer sit outside of it, so they appear on every page. */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<Account />} />
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        {/* ":orderId" is the changing part of the address */}
        <Route path="/order/:orderId" element={<OrderConfirmation />} />
        <Route path="/reservations" element={<Reservations />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
