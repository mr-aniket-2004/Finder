import { useState } from "react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="landing-nav">
      <div className="landing-container landing-nav-inner">
        <Link to="/" className="landing-brand">
          <span className="brand-dot" />
          <strong>Finder</strong>
        </Link>

        <nav className="landing-nav-links" aria-label="Landing navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#diff-safety">Fact Safety</a>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
          <Link to="/signup" className="btn btn-primary">
            Sign up
          </Link>
        </div>

        <button
          type="button"
          className="landing-menu-toggle btn btn-secondary"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="landing-mobile-menu">
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#diff-safety" onClick={() => setMenuOpen(false)}>
            Fact Safety
          </a>
          <div className="btn-row">
            <Link to="/login" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
              Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
