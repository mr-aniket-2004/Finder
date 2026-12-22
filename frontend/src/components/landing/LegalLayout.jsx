import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import "./fonts";
import "./landing.css";

export function LegalLayout({ pageTitle, heading, lastUpdated, sections, children }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const [indicator, setIndicator] = useState({ top: 0, height: 34 });
  const linkRefs = useRef({});

  useEffect(() => {
    const previousTitle = document.title;
    document.title = pageTitle;
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
    };
  }, [pageTitle]);

  useEffect(() => {
    const activeLink = linkRefs.current[activeId];
    if (activeLink) {
      setIndicator({
        top: activeLink.offsetTop,
        height: activeLink.offsetHeight,
      });
    }
  }, [activeId]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const elements = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="lv2-page">
      <Navbar />
      <main id="main-content" className="lv2-section">
        <div className="lv2-container">
          <div className="lv2-legal-wrap">
            <div className="lv2-legal-meta">
              <div>
                <h1 className="lv2-section-heading" style={{ marginBottom: "8px" }}>
                  {heading}
                </h1>
                <p className="lv2-caption-2">
                  <strong>Last updated:</strong> {lastUpdated}
                </p>
              </div>
              <Link to="/" className="lv2-btn lv2-btn-md lv2-btn-outline">
                Back to home
              </Link>
            </div>

            <div className="lv2-legal-layout">
              <aside className="lv2-legal-toc" aria-label={`${heading} sections`}>
                <p className="lv2-legal-toc-title">On this page</p>
                <nav className="lv2-legal-toc-nav" aria-label="On this page">
                  <span
                    className="lv2-legal-toc-indicator"
                    aria-hidden="true"
                    style={{
                      transform: `translateY(${indicator.top}px)`,
                      height: `${indicator.height}px`,
                    }}
                  />
                  {sections.map((item, idx) => (
                    <a
                      key={item.id}
                      ref={(el) => {
                        linkRefs.current[item.id] = el;
                      }}
                      href={`#${item.id}`}
                      style={{ animationDelay: `${Math.min(idx * 25, 240)}ms` }}
                      className={
                        activeId === item.id
                          ? "lv2-legal-toc-link is-active"
                          : "lv2-legal-toc-link"
                      }
                      aria-current={activeId === item.id ? "true" : undefined}
                      onClick={(e) => handleSectionClick(e, item.id)}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </aside>

              <div className="lv2-legal-prose">{children}</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
