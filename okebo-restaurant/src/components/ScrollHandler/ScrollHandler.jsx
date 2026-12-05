// ScrollHandler.jsx - scrolls to the right place whenever the URL changes.
// It shows nothing on the page, it only runs code.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollHandler() {
  // useLocation is a router hook that gives us the current URL, split into parts.
  // For the URL "/#story": pathname is "/" and hash is "#story".
  const { pathname, hash } = useLocation();

  // This runs after the page appears, and again every time pathname or hash changes
  useEffect(() => {
    if (hash) {
      // The URL has a "#something": find the element with that id and scroll to it.
      // hash.slice(1) removes the "#" so "#story" becomes "story".
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // No hash, so it's a normal page change: jump back to the top of the new page
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null; // this component draws nothing
}

export default ScrollHandler;
