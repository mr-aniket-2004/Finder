import { useNavigate, useParams } from "react-router-dom";
import { ScoreCircle } from "../components/ScoreCircle";
import { SkillChips } from "../components/SkillChips";
import { Button, Card } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";

export function MatchResult() {
  const { jobId } = useParams();
  const { jobs, saveApplication } = useJob();
  const navigate = useNavigate();

  const job = jobs.find((item) => item.id === jobId) || jobs[0];

  if (!job) {
    return (
      <Card title="No Match Found">
        <Button onClick={() => navigate("/analyze")}>Analyze a job</Button>
      </Card>
    );
  }

  const handleSkip = () => {
    saveApplication(job, "Saved");
    navigate("/dashboard");
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>{job.title}</h1>
          <p className="muted">
            {job.company} · {job.location} ({job.workMode})
          </p>
        </div>
        <div className="btn-row">
          <Button variant="secondary" onClick={handleSkip}>
            Skip
          </Button>
          <Button onClick={() => navigate(`/analyze/${job.id}/review`)}>
            Generate tailored resume
          </Button>
        </div>
      </div>

      <Card>
        <div className="match-hero">
          <ScoreCircle score={job.score} />
          <div className="breakdown-list">
            <div className="breakdown-item">
              <span>Required Skills</span>
              <strong>{Math.round(job.breakdown.required_skills)}%</strong>
            </div>
            <div className="breakdown-item">
              <span>Preferred Skills</span>
              <strong>{Math.round(job.breakdown.preferred_skills)}%</strong>
            </div>
            <div className="breakdown-item">
              <span>Experience Fit</span>
              <strong>{Math.round(job.breakdown.experience_level)}%</strong>
            </div>
            <div className="breakdown-item">
              <span>Location & Mode</span>
              <strong>{Math.round(job.breakdown.location_and_work_mode)}%</strong>
            </div>
          </div>
        </div>
      </Card>

      <div className="two-col">
        <Card title="Matched Skills">
          <SkillChips items={job.matchedSkills} tone="success" emptyLabel="No matched skills" />
        </Card>
        <Card title="Missing Skills (Gap List)">
          <SkillChips items={job.missingSkills} tone="danger" emptyLabel="No skill gaps" />
        </Card>
      </div>

      <Card title="Reasoning">
        <ul className="plain-list">
          {job.reasoning.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
