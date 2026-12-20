import { useScrollReveal } from "./useScrollReveal";

export function ProblemSolution() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="lv2-section lv2-section-base">
      <div className="lv2-container">
        <div
          ref={ref}
          className={visible ? "lv2-problem-box lv2-reveal is-visible" : "lv2-problem-box lv2-reveal"}
        >
          <h2 className="lv2-heading-4">
            Most resume tools rewrite your experience freely. Finder does not.
          </h2>
          <p className="lv2-body-3">
            You store verified facts once. Tailoring can only select, reorder and rephrase them.
            Skills you do not have go into your learning gap list, not onto your resume.
          </p>
        </div>
      </div>
    </section>
  );
}
