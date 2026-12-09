import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Menu, X, ArrowRight } from "lucide-react";
import BrandLogo from "../../../frontend/src/components/layout/BrandLogo.jsx";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Program", href: "#about-program" },
  { label: "What You'll Learn", href: "#what-you-learn" },
  { label: "Career Outcomes", href: "#career-outcomes" },
];

export default function LandingNavbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background-color 0.25s ease, border-color 0.25s ease, backdrop-filter 0.25s ease",
        backgroundColor: scrolled
          ? theme === "light"
            ? "rgba(248, 250, 252, 0.88)"
            : "rgba(7, 11, 20, 0.86)"
          : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? "1px solid var(--border-subtle)"
          : "1px solid transparent",
      }}
    >
      <div
        className="container"
        style={{
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <a href="#home" style={{ display: "inline-flex", alignItems: "center" }}>
          <BrandLogo />
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.75rem",
          }}
          className="landing-desktop-nav"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "var(--text-secondary)",
                transition: "color 0.18s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "38px",
              height: "38px",
              borderRadius: "10px",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <Link
            to="/course"
            className="btn landing-cta-amber"
            style={{
              padding: "0.55rem 1.05rem",
              fontSize: "0.875rem",
              borderRadius: "10px",
            }}
          >
            Explore Course
            <ArrowRight size={15} />
          </Link>

          <button
            type="button"
            className="landing-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            style={{
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              width: "38px",
              height: "38px",
              borderRadius: "10px",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            background: "var(--bg-secondary)",
            borderBottom: "1px solid var(--border-subtle)",
            padding: "1rem 1.25rem 1.25rem",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  padding: "0.25rem 0",
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
