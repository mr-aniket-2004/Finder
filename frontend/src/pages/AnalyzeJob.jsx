import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";

export function AnalyzeJob() {
  const { analyzeJob } = useJob();
  const navigate = useNavigate();

  const [title, setTitle] = useState("Python Backend Developer");
  const [company, setCompany] = useState("Stark Inc.");
  const [location, setLocation] = useState("Bengaluru, India");
  const [workMode, setWorkMode] = useState("hybrid");
  const [sourceUrl, setSourceUrl] = useState("");
  const [rawDescription, setRawDescription] = useState(
    "We are hiring a fresher (0-1 years) Python Backend Developer.\nRequired: Python, FastAPI, Django, PostgreSQL, REST APIs, Git.\nNice to have: Docker, Redis, Celery.",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const job = await analyzeJob({
        title,
        company,
        location,
        work_mode: workMode,
        source_url: sourceUrl.trim() || null,
        raw_description: rawDescription,
      });
      navigate(`/analyze/${job.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze job.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Analyze Job</h1>
          <p className="muted">
            Paste a job description or posting URL to compute a hybrid match score and skill gap.
          </p>
        </div>
      </div>

      <Card>
        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="field">
              <span>Role</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>
            <label className="field">
              <span>Company</span>
              <input value={company} onChange={(e) => setCompany(e.target.value)} required />
            </label>
          </div>

          <div className="form-row">
            <label className="field">
              <span>Location</span>
              <input value={location} onChange={(e) => setLocation(e.target.value)} />
            </label>
            <label className="field">
              <span>Work Mode</span>
              <select value={workMode} onChange={(e) => setWorkMode(e.target.value)}>
                <option value="hybrid">Hybrid</option>
                <option value="remote">Remote</option>
                <option value="onsite">Onsite</option>
                <option value="unspecified">Unspecified</option>
              </select>
            </label>
          </div>

          <label className="field">
            <span>Posting URL (optional)</span>
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://boards.greenhouse.io/..."
            />
          </label>

          <label className="field">
            <span>Job Description</span>
            <textarea
              rows={7}
              value={rawDescription}
              onChange={(e) => setRawDescription(e.target.value)}
              required
            />
          </label>

          {error && <p className="error-text">{error}</p>}

          <Button type="submit" disabled={loading}>
            {loading ? "Analyzing..." : "Analyze"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
