// Footer.jsx - the bottom section of every page
import "./Footer.css";

function Footer() {
  return (
    // id="visit" lets the "Visit" link in the navbar scroll down to this footer
    <footer className="footer" id="visit">
      <div className="footer-grid">
        {/* Column 1: the name and a short line about the restaurant */}
        <div className="footer-column">
          <h3 className="footer-brand">Okẹ́bo</h3>
          <p>
            West African cooking, made with care and shared around the table.
          </p>
        </div>

        {/* Column 2: address (placeholder, replace with the real one later) */}
        <div className="footer-column">
          <h3 className="footer-title">Visit Us</h3>
          <p>123 Example Street</p>
          <p>Your City</p>
        </div>

        {/* Column 3: opening hours (placeholder) */}
        <div className="footer-column">
          <h3 className="footer-title">Opening Hours</h3>
          <p>Mon – Fri: 12pm – 10pm</p>
          <p>Sat – Sun: 11am – 11pm</p>
        </div>

        {/* Column 4: contact details (placeholder) */}
        <div className="footer-column">
          <h3 className="footer-title">Contact</h3>
          <p>(000) 000-0000</p>
          <p>hello@example.com</p>
        </div>
      </div>

      {/* The line at the very bottom */}
      <p className="footer-bottom">
        © 2026 Okẹ́bo Restaurant. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
