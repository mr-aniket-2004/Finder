const STEPS = [
  {
    step: "01",
    title: "Build your verified fact bank",
    description:
      "Save skills, projects, education, and metrics once with supporting evidence so nothing is ever fabricated.",
  },
  {
    step: "02",
    title: "Paste a job description",
    description:
      "Extract required and preferred Python backend skills deterministically and view your 0-100 match breakdown.",
  },
  {
    step: "03",
    title: "Approve diffs & export PDF",
    description:
      "Review every proposed resume edit side by side before compiling an ATS-checked PDF and logging your application.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="landing-section">
      <div className="landing-container">
        <h2 className="landing-section-heading">How Finder works</h2>
        <div className="landing-three-grid">
          {STEPS.map((item) => (
            <div key={item.step} className="card">
              <span className="landing-step-num">{item.step}</span>
              <h3 className="landing-card-heading">{item.title}</h3>
              <p className="muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
