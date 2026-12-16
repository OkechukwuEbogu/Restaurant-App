import { useState, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { LuShoppingBag } from "react-icons/lu";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const { cartCount } = useCart();
  const { currentUser, loading, signout } = useAuth();
  const { t, i18n } = useTranslation();

  const userInitial = currentUser?.email?.charAt(0).toUpperCase();

  // Handle scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Change the website language and close the dropdown.
  const handleLanguageChange = (language) => {
    i18n.changeLanguage(language);
    setLanguageOpen(false);
  };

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
        <Link to="/">{t("navbar.home")}</Link>
        <Link to="/menu">{t("navbar.menu")}</Link>
        <Link to="/#story">{t("navbar.story")}</Link>
        <Link to="/#gallery">{t("navbar.gallery")}</Link>
        <a href="#visit">{t("navbar.visit")}</a>

        {/* Authentication links for visitors. */}
        {!loading && !currentUser && (
          <>
            <Link to="/login">{t("navbar.login")}</Link>
            <Link to="/signup">{t("navbar.signup")}</Link>
          </>
        )}

        {/* Links for signed-in customers and administrators. */}
        {!loading && currentUser && (
          <>
            {currentUser.role === "customer" && (
              <Link to="/my-orders">{t("navbar.myOrders")}</Link>
            )}

            {currentUser.role === "admin" && (
              <Link to="/admin">{t("navbar.admin")}</Link>
            )}

            <div className="navbar-user">
              <span className="navbar-avatar" title={currentUser.email}>
                {userInitial}
              </span>
              <span className="navbar-user-email">{currentUser.email}</span>
            </div>

            <button className="navbar-signout" onClick={handleSignout}>
              {t("navbar.logout")}
            </button>
          </>
        )}

        <Link
          to="/reservations"
          className="btn btn-light navbar-reserve-mobile"
        >
          {t("navbar.reservations")}
        </Link>
      </nav>

      <div className="navbar-actions">
        {/* Custom language dropdown */}
        <div className="language-dropdown">
          <button
            type="button"
            className="language-toggle"
            onClick={() => setLanguageOpen(!languageOpen)}
            aria-expanded={languageOpen}
            aria-label="Select language"
          >
            {(i18n.resolvedLanguage || "en").toUpperCase()}
            <span className="language-arrow">{languageOpen ? "▲" : "▼"}</span>
          </button>

          {languageOpen && (
            <div className="language-options">
              <button
                type="button"
                className={i18n.resolvedLanguage === "en" ? "active" : ""}
                onClick={() => handleLanguageChange("en")}
              >
                English (EN)
              </button>

              <button
                type="button"
                className={i18n.resolvedLanguage === "fr" ? "active" : ""}
                onClick={() => handleLanguageChange("fr")}
              >
                Français (FR)
              </button>

              <button
                type="button"
                className={i18n.resolvedLanguage === "es" ? "active" : ""}
                onClick={() => handleLanguageChange("es")}
              >
                Español (ES)
              </button>

              <button
                type="button"
                className={i18n.resolvedLanguage === "ar" ? "active" : ""}
                onClick={() => handleLanguageChange("ar")}
              >
                العربية (AR)
              </button>
            </div>
          )}
        </div>

        <Link
          to="/reservations"
          className="btn btn-light navbar-reserve-desktop"
        >
          {t("navbar.reservations")}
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
