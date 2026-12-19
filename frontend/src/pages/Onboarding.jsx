import { useNavigate } from "react-router-dom";
import { FactForm } from "../components/FactForm";
import { Badge, Button, Card } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";

export function Onboarding() {
  const { facts, addFact } = useJob();
  const navigate = useNavigate();

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Fact Bank Onboarding</h1>
          <p className="muted">
            Add verified skills, education, and projects. Tailored resumes can only draw from
            these facts.
          </p>
        </div>
        <Button onClick={() => navigate("/dashboard")}>Continue to Dashboard</Button>
      </div>

      <Card title="Add a Verified Fact">
        <FactForm onSubmit={addFact} />
      </Card>

      <Card title={`Saved Facts (${facts.length})`}>
        <div className="fact-list">
          {facts.map((fact) => (
            <div key={fact.id} className="fact-row">
              <div>
                <strong>{fact.title}</strong>
                <p className="muted">{fact.content}</p>
              </div>
              <Badge tone="success">{fact.verified ? "Verified" : "Unverified"}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
