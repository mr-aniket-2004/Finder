import { ChartDonut, GitDiff, Kanban, ShieldCheck } from "@phosphor-icons/react";
import { FeatureCard } from "./FeatureCard";
import { useScrollReveal } from "./useScrollReveal";

const BENEFITS = [
  {
    icon: ChartDonut,
    title: "Know where you stand",
    description:
      "See a 0 to 100 match score, with matched and missing skills, for every job description you paste.",
  },
  {
    icon: ShieldCheck,
    featured: true,
    title: "Nothing invented",
    description:
      "Tailoring draws only from your fact bank, so no skill, employer or number is made up.",
  },
  {
    icon: GitDiff,
    title: "Stay in control",
    description:
      "Review every proposed edit as a side by side diff and approve it before a PDF is compiled.",
  },
  {
    icon: Kanban,
    title: "Track every application",
    description:
      "Link each job posting, match report and resume version from Saved through Offer.",
  },
];

export function Benefits() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="benefits" className="lv2-section lv2-section-alt">
      <div
        ref={ref}
        className={visible ? "lv2-container lv2-reveal is-visible" : "lv2-container lv2-reveal"}
      >
        <h2 className="lv2-section-heading">Built for honest, measurable job matching</h2>
        <p className="lv2-section-sub">
          Four safeguards keep every score explainable and every tailored resume truthful.
        </p>
        <div className="lv2-four-grid">
          {BENEFITS.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
