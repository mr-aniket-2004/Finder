import { useState } from "react";
import { StatusBadge } from "../components/StatusBadge";
import { Button, Card, Modal, Table } from "../components/ui/UiComponents";
import { useJob } from "../hooks/useJob";
import { APPLICATION_STAGES } from "../utils/constants";

export function Applications() {
  const { applications, updateApplication } = useJob();
  const [editing, setEditing] = useState(null);
  const [notes, setNotes] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");

  const openEditor = (app) => {
    setEditing(app);
    setNotes(app.notes || "");
    setFollowUpDate(app.followUpDate || "");
  };

  const saveEdit = () => {
    if (!editing) return;
    updateApplication(editing.id, { notes, followUpDate });
    setEditing(null);
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Applications Tracker</h1>
          <p className="muted">Track opportunities from Saved to Offer with linked resume versions.</p>
        </div>
      </div>

      <Card>
        <Table
          rows={applications}
          emptyText="No applications tracked yet."
          columns={[
            { key: "company", label: "Company" },
            { key: "role", label: "Role" },
            { key: "score", label: "Score", render: (row) => `${row.score}%` },
            {
              key: "stage",
              label: "Stage",
              render: (row) => (
                <div className="stage-cell">
                  <StatusBadge stage={row.stage} />
                  <select
                    aria-label={`Stage for ${row.company}`}
                    value={row.stage}
                    onChange={(e) => updateApplication(row.id, { stage: e.target.value })}
                  >
                    {APPLICATION_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              ),
            },
            { key: "date", label: "Date" },
            { key: "resumeVersion", label: "Resume" },
            {
              key: "actions",
              label: "Notes",
              render: (row) => (
                <Button variant="secondary" onClick={() => openEditor(row)}>
                  Edit Notes
                </Button>
              ),
            },
          ]}
        />
      </Card>

      <Modal
        open={Boolean(editing)}
        title={editing ? `${editing.company} — Notes & Follow-up` : ""}
        onClose={() => setEditing(null)}
      >
        <div className="form-stack">
          <label className="field">
            <span>Follow-up Date</span>
            <input
              type="date"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Notes</span>
            <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
          <Button onClick={saveEdit}>Save</Button>
        </div>
      </Modal>
    </div>
  );
}
