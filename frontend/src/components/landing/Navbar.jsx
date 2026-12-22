import { List, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SECTION_LINKS = [
  { id: "how-it-works", label: "How it works" },
  { id: "benefits", label: "Benefits" },
  { id: "fact-safety", label: "Fact safety" },
  { id: "faq", label: "FAQ" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const elements = SECTION_LINKS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header className="lv2-nav-wrap">
        <div className="lv2-nav">
          <Link
            to="/"
            className="lv2-wordmark"
            aria-label="Finder home"
            onClick={() => setMenuOpen(false)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="lv2-wordmark-icon"
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
            <span>Finder</span>
          </Link>

          <nav className="lv2-nav-links" aria-label="Primary">
            {SECTION_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeId === item.id ? "lv2-nav-link is-active" : "lv2-nav-link"}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="lv2-nav-actions">
            <Link to="/login" className="lv2-btn lv2-btn-sm lv2-btn-outline">
              Login
            </Link>
            <Link to="/signup" className="lv2-btn lv2-btn-sm lv2-btn-primary">
              Sign up
            </Link>
          </div>

          <button
            type="button"
            className="lv2-menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={menuOpen ? "lv2-menu-icon is-open" : "lv2-menu-icon"}>
              {menuOpen ? <X size={20} weight="regular" /> : <List size={20} weight="regular" />}
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="lv2-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <nav className="lv2-mobile-links">
            {SECTION_LINKS.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{ animationDelay: `${index * 60}ms` }}
                className="lv2-mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="lv2-mobile-actions" style={{ animationDelay: "240ms" }}>
            <Link
              to="/login"
              className="lv2-btn lv2-btn-md lv2-btn-outline"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="lv2-btn lv2-btn-md lv2-btn-primary"
              onClick={() => setMenuOpen(false)}
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
