import { useNavigate, useParams } from "react-router-dom";
import { Badge, Button, Card } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";

export function ResumePreview() {
  const { jobId } = useParams();
  const { jobs, facts, diffs, saveApplication, notify } = useJob();
  const navigate = useNavigate();

  const job = jobs.find((j) => j.id === jobId) || jobs[0];
  const acceptedDiffs = diffs.filter((d) => d.status === "accepted");

  const handleDownload = () => {
    notify("PDF compiler wiring comes in Phase 1 step 6 (Tectonic/Typst sandbox).", "info");
  };

  const handleMarkApplied = () => {
    if (job) {
      saveApplication(job, "Applied");
    }
    navigate("/applications");
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Resume Preview & Download</h1>
          <p className="muted">
            {job ? `Tailored for ${job.company} — ${job.title}` : "ATS-checked PDF preview"}
          </p>
        </div>
        <div className="btn-row">
          <Button variant="secondary" onClick={handleDownload}>
            Download PDF
          </Button>
          <Button onClick={handleMarkApplied}>Mark as applied</Button>
        </div>
      </div>

      <Card
        title="ATS Document Preview (Draft)"
        action={<Badge tone="success">ATS Text Check Ready</Badge>}
      >
        <div className="resume-paper">
          <h2>Aniket Chandiwade</h2>
          <p className="muted">Python Backend Developer · India</p>
          <hr />
          <h3>Summary</h3>
          <p>
            {acceptedDiffs.find((d) => d.section === "Summary")?.tailored ||
              facts.find((f) => f.category === "personal")?.content}
          </p>
          <h3>Verified Skills</h3>
          <p>
            {facts
              .filter((f) => f.category === "skill" && f.verified)
              .map((f) => f.title)
              .join(" · ")}
          </p>
          <h3>Projects</h3>
          <ul>
            {facts
              .filter((f) => f.category === "project" && f.verified)
              .map((f) => (
                <li key={f.id}>
                  <strong>{f.title}:</strong> {f.content}
                </li>
              ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
