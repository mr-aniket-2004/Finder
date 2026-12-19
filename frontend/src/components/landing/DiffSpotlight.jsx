import { Link } from "react-router-dom";
import { Badge } from "../ui/UiComponents";

export function DiffSpotlight() {
  return (
    <section id="diff-safety" className="landing-section">
      <div className="landing-container landing-diff-grid">
        <div>
          <h2 className="landing-section-heading">Every edit stays grounded in your fact bank</h2>
          <p className="muted">
            Finder never invents skills, employers, or numbers to inflate your score. You review a
            side-by-side diff against your master resume and approve each change before a PDF is
            compiled.
          </p>
          <div style={{ marginTop: "1.25rem" }}>
            <Link to="/signup" className="btn btn-primary">
              Start your fact bank
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="chip-row" style={{ marginBottom: "0.85rem" }}>
            <Badge tone="success">Verified in Fact Bank</Badge>
            <Badge tone="primary">Diff Approval Required</Badge>
          </div>
          <div className="diff-columns">
            <div className="diff-pane">
              <span className="diff-label">Original</span>
              <p>Built backend REST endpoints using Python and relational databases.</p>
            </div>
            <div className="diff-pane diff-pane-tailored">
              <span className="diff-label">Tailored</span>
              <p>Designed FastAPI REST endpoints backed by PostgreSQL with Pydantic validation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
