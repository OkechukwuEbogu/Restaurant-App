import { useState, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { LuShoppingBag } from "react-icons/lu";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useCart();
  const { currentUser, loading, signout } = useAuth();

  // Get the first letter of the user's email.
  const userInitial = currentUser?.email?.charAt(0).toUpperCase();

  // Handle scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sign out the current user.
  const handleSignout = async () => {
    await signout();
    setMenuOpen(false);
  };

  return (
    <header className={scrolled ? "navbar navbar-scrolled" : "navbar"}>
      <Link to="/" className="navbar-logo">
        Okẹ́bo
      </Link>

      <nav
        className={menuOpen ? "navbar-links open" : "navbar-links"}
        onClick={() => setMenuOpen(false)}
      >
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/#story">Our Story</Link>
        <Link to="/#gallery">Gallery</Link>
        <a href="#visit">Visit</a>

        {/* Authentication links for visitors. */}
        {!loading && !currentUser && (
          <>
            <Link to="/login">Sign in</Link>
            <Link to="/signup">Sign up</Link>
          </>
        )}

        {/* Links for signed-in customers and administrators. */}
        {!loading && currentUser && (
          <>
            {currentUser.role === "admin" && (
              <Link to="/admin">Admin Dashboard</Link>
            )}

            <div className="navbar-user">
              <span className="navbar-avatar" title={currentUser.email}>
                {userInitial}
              </span>
              <span className="navbar-user-email">{currentUser.email}</span>
            </div>

            <button className="navbar-signout" onClick={handleSignout}>
              Sign out
            </button>
          </>
        )}

        <Link
          to="/reservations"
          className="btn btn-light navbar-reserve-mobile"
        >
          Reserve a Table
        </Link>
      </nav>

      <div className="navbar-actions">
        <Link
          to="/reservations"
          className="btn btn-light navbar-reserve-desktop"
        >
          Reserve a Table
        </Link>

        <Link to="/cart" className="navbar-cart" aria-label="Open your cart">
          <LuShoppingBag />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open or close the menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
