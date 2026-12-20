import { ArrowRight, ShieldCheck } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "./useScrollReveal";

export function DiffSpotlight() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="fact-safety" className="lv2-section lv2-section-alt">
      <div
        ref={ref}
        className={
          visible
            ? "lv2-container lv2-diff-grid lv2-reveal is-visible"
            : "lv2-container lv2-diff-grid lv2-reveal"
        }
      >
        <div className="lv2-diff-copy">
          <h2 className="lv2-section-heading">Every edit stays grounded in your fact bank.</h2>
          <p className="lv2-body-3">
            Finder never invents skills, employers or numbers to lift your score. You review each
            change against your master resume before anything is exported.
          </p>
          <div className="lv2-diff-cta">
            <Link to="/signup" className="lv2-btn lv2-btn-md lv2-btn-primary">
              <span>Build your fact bank</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lv2-card">
          <div className="lv2-chip-group" style={{ marginBottom: "16px" }}>
            <span className="lv2-chip lv2-chip-matched">
              <ShieldCheck size={14} weight="regular" aria-hidden="true" />
              <span>Verified in fact bank</span>
            </span>
            <span className="lv2-chip lv2-chip-neutral">Approval required</span>
          </div>

          <div className="lv2-diff-blocks">
            <div className="lv2-diff-block">
              <span className="lv2-caption-4">Original</span>
              <p className="lv2-diff-text">
                Prepared weekly sales reports using Excel and SQL queries.
              </p>
            </div>
            <div className="lv2-diff-block lv2-diff-block-tailored">
              <span className="lv2-caption-4">Tailored</span>
              <p className="lv2-diff-text">
                Produced weekly sales reports using SQL queries and Excel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
