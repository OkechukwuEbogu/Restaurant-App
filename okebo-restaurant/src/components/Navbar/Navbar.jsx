import { useState, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { LuShoppingBag } from "react-icons/lu";
import { useCart } from "../../context/CartContext";

function Navbar() {
  // "scrolled" remembers whether the user has scrolled down (false = still at the top)
  const [scrolled, setScrolled] = useState(false);
  // "menuOpen" remembers whether the mobile dropdown menu is showing
  const [menuOpen, setMenuOpen] = useState(false);
  // Take the item count out of the shared cart box
  const { cartCount } = useCart();

  // useEffect runs once, when the navbar first appears on the page
  useEffect(() => {
    // This function runs every time the user scrolls
    const handleScroll = () => {
      // window.scrollY = how many pixels we have scrolled down
      setScrolled(window.scrollY > 50);
    };

    // Start listening for scroll events
    window.addEventListener("scroll", handleScroll);

    // Cleanup: stop listening if the navbar is ever removed from the page
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "navbar navbar-scrolled" : "navbar"}>
      <a href="/" className="navbar-logo">
        Okẹ́bo
      </a>

      {/* The "open" class is added only when menuOpen is true.
          Clicking a link closes the menu again. */}
      <nav
        className={menuOpen ? "navbar-links open" : "navbar-links"}
        onClick={() => setMenuOpen(false)}
      >
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/#story">Our Story</Link>
        <Link to="/#gallery">Gallery</Link>
        {/* "Visit" stays a normal <a> because the footer exists on every page */}
        <a href="#visit">Visit</a>

        {/* The mobile copy of the Reserve button */}
        <Link
          to="/reservations"
          className="btn btn-light navbar-reserve-mobile"
        >
          Reserve a Table
        </Link>
      </nav>

      {/* The right side: Reserve button, cart icon and hamburger button */}
      <div className="navbar-actions">
        <Link to="/reservations" className="btn btn-light">
          Reserve a Table
        </Link>

        <Link to="/cart" className="navbar-cart" aria-label="Open your cart">
          <LuShoppingBag />
          {/* The red circle with the number only appears when the cart has something in it */}
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open or close the menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
