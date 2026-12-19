import { useState } from "react";
import { FactForm } from "../components/FactForm";
import { Badge, Button, Card } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";
import { FACT_CATEGORIES } from "../utils/constants";

export function Profile() {
  const { facts, addFact, updateFact, deleteFact } = useJob();
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all" ? facts : facts.filter((f) => f.category === activeCategory);

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>My Profile (Verified Fact Bank)</h1>
          <p className="muted">
            The heart of Finder: resumes can only select, reorder, and rephrase verified facts from
            this list.
          </p>
        </div>
      </div>

      <Card title="Add Fact Item">
        <FactForm onSubmit={addFact} />
      </Card>

      <Card
        title={`Fact Bank (${filtered.length})`}
        action={
          <select
            aria-label="Filter fact category"
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {FACT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        }
      >
        <div className="fact-list">
          {filtered.map((fact) => (
            <div key={fact.id} className="fact-row">
              <div>
                <div className="chip-row">
                  <strong>{fact.title}</strong>
                  <Badge tone="neutral">{fact.category}</Badge>
                  <Badge tone={fact.verified ? "success" : "danger"}>
                    {fact.verified ? "verified" : "unverified"}
                  </Badge>
                </div>
                <p className="muted" style={{ margin: "0.35rem 0 0" }}>
                  {fact.content} · <em>Evidence: {fact.evidence}</em>
                </p>
              </div>
              <div className="btn-row">
                <Button
                  variant="secondary"
                  onClick={() => updateFact(fact.id, { verified: !fact.verified })}
                >
                  {fact.verified ? "Unverify" : "Verify"}
                </Button>
                <Button variant="secondary" onClick={() => deleteFact(fact.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
