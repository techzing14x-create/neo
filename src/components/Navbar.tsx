import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function scrollToSection(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isDark = theme === "dark";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate("/");
      // After navigation the page scrolls to top via ScrollToTop component,
      // then we also scroll to the target section
      setTimeout(() => scrollToSection(href), 120);
    } else {
      scrollToSection(href);
    }
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    // If not on home, Link component navigates → ScrollToTop fires
  };

  const navBg = scrolled ? "var(--nav-bg-scrolled)" : "var(--nav-bg)";
  const navBorder = scrolled ? "var(--nav-border-scrolled)" : "var(--nav-border)";
  const textColor = "var(--text-secondary)";
  const textHover = "var(--text-primary)";

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-[500]"
        style={{ paddingTop: "12px" }}
      >
        <div className="container-site">
          <div
            className="flex items-center justify-between gap-4 px-5 py-3 rounded-2xl"
            style={{
              background: navBg,
              border: "1px solid",
              borderColor: navBorder,
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
            }}
          >
            {/* Logo */}
            <Link
              to="/"
              onClick={handleLogoClick}
              className="flex items-center gap-2.5 shrink-0"
              style={{ textDecoration: "none" }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", flexShrink: 0 }}
              >
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-sm font-semibold" style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                  NEOTASKER
                </span>
                <span className="text-xs ml-1" style={{ color: "var(--text-muted)" }}>
                  TECHNOLOGIES
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  className="px-3.5 py-2 rounded-lg text-sm"
                  style={{
                    color: textColor,
                    fontWeight: 450,
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    transition: "color 0.15s, background 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.color = textHover;
                    el.style.background = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.color = textColor;
                    el.style.background = "transparent";
                  }}
                >
                  {l.label}
                </button>
              ))}
            </nav>

            {/* Right side: CTA + theme toggle */}
            <div className="hidden lg:flex items-center gap-2">
              <button onClick={() => handleNav("#contact")} className="btn btn-ghost btn-sm">Contact Us</button>
              <button onClick={() => handleNav("#services")} className="btn btn-primary btn-sm">Explore Services</button>
              <ThemeToggle theme={theme} toggle={toggleTheme} />
            </div>

            {/* Mobile: theme toggle + hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle theme={theme} toggle={toggleTheme} />
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="p-2 rounded-lg"
                style={{
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border)",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -8, height: 0 }}
                transition={{ duration: 0.22 }}
                className="mt-2 rounded-2xl overflow-hidden"
                style={{
                  background: "var(--mobile-menu-bg)",
                  border: "1px solid var(--border)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <div className="p-3 flex flex-col gap-0.5">
                  {NAV_LINKS.map((l) => (
                    <button
                      key={l.href}
                      onClick={() => handleNav(l.href)}
                      className="text-left px-4 py-3 rounded-xl text-sm"
                      style={{
                        color: "var(--text-secondary)",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        transition: "color 0.15s, background 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "var(--text-primary)";
                        e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--text-secondary)";
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {l.label}
                    </button>
                  ))}
                  <div className="pt-2 mt-1 flex flex-col gap-2" style={{ borderTop: "1px solid var(--border)" }}>
                    <button onClick={() => handleNav("#contact")} className="btn btn-ghost w-full">Contact Us</button>
                    <button onClick={() => handleNav("#services")} className="btn btn-primary w-full">Explore Services</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}

function ThemeToggle({ theme, toggle }: { theme: "dark" | "light"; toggle: () => void }) {
  return (
    <motion.button
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      whileTap={{ scale: 0.9 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          <motion.span key="sun" initial={{ opacity: 0, rotate: -60 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 60 }} transition={{ duration: 0.2 }}>
            <Sun size={15} />
          </motion.span>
        ) : (
          <motion.span key="moon" initial={{ opacity: 0, rotate: 60 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -60 }} transition={{ duration: 0.2 }}>
            <Moon size={15} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
