import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import { Badge, Button, Card, Table } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";
import { fetchHealth } from "../services/api";

export function Dashboard() {
  const { jobs, applications, facts } = useJob();
  const navigate = useNavigate();
  const [apiStatus, setApiStatus] = useState("Checking FastAPI...");

  useEffect(() => {
    fetchHealth()
      .then((res) => setApiStatus(`Backend Online (${res.pdf_engine})`))
      .catch(() => setApiStatus("Backend Offline (using mock fallback)"));
  }, []);

  const appliedCount = applications.filter((a) => a.stage !== "Saved").length;
  const interviewCount = applications.filter((a) => a.stage === "Interview").length;
  const avgScore = jobs.length
    ? Math.round(jobs.reduce((acc, j) => acc + j.score, 0) / jobs.length)
    : 0;
  const completeness = Math.min(100, Math.round((facts.length / 8) * 100));

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Track your Python backend job matches, verified facts, and pipeline.</p>
        </div>
        <div className="btn-row">
          <Badge tone={apiStatus.includes("Online") ? "success" : "neutral"}>{apiStatus}</Badge>
          <Button onClick={() => navigate("/analyze")}>Analyze a new job</Button>
        </div>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <span className="muted">Jobs Analyzed</span>
          <strong className="stat-value">{jobs.length}</strong>
        </Card>
        <Card className="stat-card">
          <span className="muted">Applied</span>
          <strong className="stat-value">{appliedCount}</strong>
        </Card>
        <Card className="stat-card">
          <span className="muted">Interviews</span>
          <strong className="stat-value">{interviewCount}</strong>
        </Card>
        <Card className="stat-card">
          <span className="muted">Average Match Score</span>
          <strong className="stat-value">{avgScore}%</strong>
        </Card>
      </div>

      <Card
        title="Fact Bank Completeness"
        subtitle={`${facts.length} verified entries ready for safe resume tailoring`}
        action={<Link to="/profile">Manage fact bank</Link>}
      >
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${completeness}%` }} />
        </div>
        <p className="muted" style={{ marginTop: "0.5rem" }}>
          {completeness}% complete (add education, skills, projects, and metrics for stronger tailoring).
        </p>
      </Card>

      <Card
        title="Recent Applications"
        action={<Link to="/applications">View tracker</Link>}
      >
        <Table
          rows={applications.slice(0, 5)}
          emptyText="No applications saved yet. Analyze a job to get started."
          columns={[
            { key: "company", label: "Company" },
            { key: "role", label: "Role" },
            { key: "score", label: "Score", render: (row) => `${row.score}%` },
            {
              key: "stage",
              label: "Status",
              render: (row) => <StatusBadge stage={row.stage} />,
            },
            { key: "date", label: "Date" },
          ]}
        />
      </Card>
    </div>
  );
}
