import { useEffect, useRef, useState } from "react";

const TAGLINE_WORDS =
  "Your resume should only say what you can prove. Finder checks every line against your verified facts.".split(
    " ",
  );

export function TaglineReveal() {
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const [revealedCount, setRevealedCount] = useState(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return TAGLINE_WORDS.length;
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return TAGLINE_WORDS.length;
    }
    return 0;
  });

  useEffect(() => {
    if (revealedCount >= TAGLINE_WORDS.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        let highest = -1;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-word-index"));
            if (!Number.isNaN(idx) && idx + 1 > highest) {
              highest = idx + 1;
            }
            observer.unobserve(entry.target);
          }
        }
        if (highest > 0) {
          setRevealedCount((prev) => Math.max(prev, highest));
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.5 },
    );

    for (const el of wordRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [revealedCount]);

  return (
    <section className="lv2-section lv2-section-alt">
      <div className="lv2-container">
        <div ref={containerRef} className="lv2-tagline-block">
          <p className="lv2-tagline-text" aria-label={TAGLINE_WORDS.join(" ")}>
            {TAGLINE_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                ref={(node) => {
                  wordRefs.current[index] = node;
                }}
                data-word-index={index}
                className={index < revealedCount ? "lv2-word is-lit" : "lv2-word"}
              >
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
