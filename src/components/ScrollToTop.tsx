import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scrolls window to the top on every route change.
 * Place this once inside the Router, outside AnimatePresence.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Use instant scroll so users always see the top without awkward animation
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
}
