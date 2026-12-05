// Logo.jsx - the reusable Okẹ́bo logo (mark + wordmark)
import "./Logo.css";

// variant: "dark"  = for dark backgrounds (hero, navbar, footer)
//          "light" = for cream backgrounds
// inline:  true puts the mark beside the text (better for the navbar)
function Logo({ variant = "dark", inline = false }) {
  return (
    <div className={`logo logo-${variant} ${inline ? "logo-inline" : ""}`}>
      {/* The mark: colors come from the CSS classes, not from the SVG itself */}
      <svg className="logo-mark" viewBox="0 0 100 100" aria-hidden="true">
        <circle
          className="logo-ring"
          cx="50"
          cy="58"
          r="26"
          fill="none"
          strokeWidth="7"
        />
        <circle className="logo-dot" cx="50" cy="58" r="10" />
        <path
          className="logo-leaf"
          d="M50 30 C 40 26 33 17 35 6 C 46 10 53 20 50 30 Z"
        />
        <path
          className="logo-leaf"
          d="M50 30 C 60 26 67 17 65 6 C 54 10 47 20 50 30 Z"
        />
      </svg>

      {/* The wordmark is real text so the tone marks render in our heading font */}
      <div className="logo-text">
        <span className="logo-name">Okẹ́bo</span>
        <span className="logo-sub">Restaurant</span>
      </div>
    </div>
  );
}

export default Logo;
