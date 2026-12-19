import { Link } from "react-router-dom";

export function CTABand() {
  return (
    <section className="landing-section landing-cta-section">
      <div className="landing-container landing-cta-box">
        <h2 className="landing-section-heading">Ready to evaluate your next Python backend role?</h2>
        <p className="muted">
          Create your profile, paste a job description, and see exactly where you stand.
        </p>
        <div className="btn-row" style={{ justifyContent: "center", marginTop: "1.25rem" }}>
          <Link to="/signup" className="btn btn-primary">
            Create free account
          </Link>
        </div>
      </div>
    </section>
  );
}
