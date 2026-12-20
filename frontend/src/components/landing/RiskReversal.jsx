import { useScrollReveal } from "./useScrollReveal";

export function RiskReversal() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="lv2-section lv2-section-alt lv2-risk-section">
      <div
        ref={ref}
        className={visible ? "lv2-container lv2-reveal is-visible" : "lv2-container lv2-reveal"}
      >
        <div className="lv2-risk-box">
          <p className="lv2-body-3">
            Try Finder on one job description. It is free during the prototype and needs no credit
            card. Your profile and saved items remain under your control.
          </p>
        </div>
      </div>
    </section>
  );
}
