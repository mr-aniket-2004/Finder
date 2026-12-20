import { ArrowRight, ClipboardText, Database } from "@phosphor-icons/react";
import { useScrollReveal } from "./useScrollReveal";

const STEPS = [
  {
    step: "01",
    icon: Database,
    title: "Build your fact bank",
    description:
      "Save skills, projects, education and metrics once, with supporting evidence.",
  },
  {
    step: "02",
    icon: ClipboardText,
    title: "Paste a job description",
    description:
      "Finder pulls out the required and preferred skills and shows your match breakdown.",
  },
  {
    step: "03",
    icon: ArrowRight,
    title: "Approve and export",
    description:
      "Review each suggested edit, approve it, then export an ATS friendly PDF.",
  },
];

export function HowItWorks() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="how-it-works" className="lv2-section lv2-section-base">
      <div
        ref={ref}
        className={visible ? "lv2-container lv2-reveal is-visible" : "lv2-container lv2-reveal"}
      >
        <h2 className="lv2-section-heading">How Finder works</h2>
        <div className="lv2-three-grid">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.step} className="lv2-card">
                <div className="lv2-step-top">
                  <div className="lv2-icon-box" aria-hidden="true">
                    <Icon size={20} weight="regular" />
                  </div>
                  <span className="lv2-caption-2">{item.step}</span>
                </div>
                <h3 className="lv2-title-1">{item.title}</h3>
                <p className="lv2-body-3">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
