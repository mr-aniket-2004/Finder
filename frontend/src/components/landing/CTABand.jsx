import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "./useScrollReveal";

export function CTABand() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="lv2-section">
      <div
        ref={ref}
        className={visible ? "lv2-container lv2-reveal is-visible" : "lv2-container lv2-reveal"}
      >
        <div className="lv2-white-cta-card">
          <div>
            <h2 className="lv2-section-heading">Ready to score your next application?</h2>
            <p className="lv2-body-3">
              Create your profile, paste a job description and see exactly where you stand.
            </p>
          </div>
          <div className="lv2-cta-actions">
            <Link to="/signup" className="lv2-btn lv2-btn-md lv2-btn-dark">
              <span>Build your fact bank</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
