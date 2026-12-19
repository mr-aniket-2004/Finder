import { useNavigate, useParams } from "react-router-dom";
import { DiffItem } from "../components/DiffItem";
import { Button, Card } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";

export function DiffReview() {
  const { jobId } = useParams();
  const { diffs, setDiffStatus, jobs } = useJob();
  const navigate = useNavigate();

  const job = jobs.find((j) => j.id === jobId) || jobs[0];
  const hasUnverifiedWarning = diffs.some((d) => !d.inFactBank && d.status === "accepted");

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Resume Diff Review</h1>
          <p className="muted">
            {job ? `${job.title} at ${job.company}` : "Compare tailored edits against master"}
            {" · "}Approve changes before PDF compilation.
          </p>
        </div>
        <div className="btn-row">
          <Button variant="secondary" onClick={() => navigate(`/analyze/${jobId}`)}>
            Back to Match
          </Button>
          <Button
            disabled={hasUnverifiedWarning}
            onClick={() => navigate(`/analyze/${jobId}/resume`)}
          >
            Approve & Preview PDF
          </Button>
        </div>
      </div>

      {hasUnverifiedWarning && (
        <div className="warning-banner">
          Warning: An accepted change references content outside your verified fact bank. Reject it
          or add evidence to your fact bank before compiling.
        </div>
      )}

      <div className="page-stack">
        {diffs.map((diff) => (
          <DiffItem key={diff.id} diff={diff} onDecision={setDiffStatus} />
        ))}
      </div>

      <Card title="Fact-Bank Safety Guarantee">
        <p className="muted">
          Every approved bullet traces directly to a verified <code>fact_items</code> record. User
          strings are escaped before Tectonic/Typst PDF compilation.
        </p>
      </Card>
    </div>
  );
}
