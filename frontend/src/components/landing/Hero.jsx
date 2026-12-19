import { Link } from "react-router-dom";
import { ScoreCircle } from "../ScoreCircle";
import { Badge } from "../ui/UiComponents";

const MOCK_MATCHED = ["Python", "FastAPI", "PostgreSQL"];
const MOCK_MISSING = ["Docker", "Redis", "Celery"];

export function Hero() {
  return (
    <section className="landing-section landing-hero-section">
      <div className="landing-container landing-hero-grid">
        <div className="landing-hero-copy">
          <h1>Score Python backend jobs and tailor safe resumes in minutes.</h1>
          <p className="landing-hero-sub">
            Transparent hybrid match scoring, skill-gap clarity, and ATS-ready PDFs built strictly
            from your verified fact bank.
          </p>
          <div className="btn-row">
            <Link to="/signup" className="btn btn-primary">
              Get started
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
          </div>
        </div>

        <div className="card landing-mockup-card" aria-label="Sample match score preview">
          <div className="card-header">
            <div>
              <strong>Junior Python Backend Developer</strong>
              <p className="card-subtitle">Bengaluru · Hybrid</p>
            </div>
            <ScoreCircle score={74} />
          </div>

          <div className="landing-mockup-groups">
            <div>
              <span className="diff-label">Matched Skills</span>
              <div className="chip-row" style={{ marginTop: "0.4rem" }}>
                {MOCK_MATCHED.map((skill) => (
                  <Badge key={skill} tone="success">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <span className="diff-label">Missing Skills</span>
              <div className="chip-row" style={{ marginTop: "0.4rem" }}>
                {MOCK_MISSING.map((skill) => (
                  <Badge key={skill} tone="danger">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
