import { Badge, Button } from "./ui/UiComponents";

export function DiffItem({ diff, onDecision }) {
  return (
    <div className="diff-card">
      <div className="card-header">
        <div>
          <strong>{diff.section}</strong>
          <div className="chip-row" style={{ marginTop: "0.35rem" }}>
            <Badge tone={diff.inFactBank ? "success" : "danger"}>
              {diff.inFactBank ? "Verified in Fact Bank" : "Outside Fact Bank Warning"}
            </Badge>
            <Badge tone={diff.status === "accepted" ? "success" : diff.status === "rejected" ? "danger" : "neutral"}>
              {diff.status}
            </Badge>
          </div>
        </div>
        <div className="btn-row">
          <Button
            variant={diff.status === "accepted" ? "primary" : "secondary"}
            onClick={() => onDecision(diff.id, "accepted")}
          >
            Accept
          </Button>
          <Button variant="secondary" onClick={() => onDecision(diff.id, "rejected")}>
            Reject
          </Button>
        </div>
      </div>

      <div className="diff-columns">
        <div className="diff-pane">
          <span className="diff-label">Original Master Resume</span>
          <p>{diff.original}</p>
        </div>
        <div className="diff-pane diff-pane-tailored">
          <span className="diff-label">Proposed Tailored Text</span>
          <p>{diff.tailored}</p>
        </div>
      </div>
    </div>
  );
}
