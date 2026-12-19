import { Button, Card } from "../components/ui/UiComponents";
import { useAuth } from "../hooks/useAuth";
import { useJob } from "../hooks/useJob";

export function Settings() {
  const { user, isDemo } = useAuth();
  const { facts, jobs, applications, notify } = useJob();

  const handleExport = () => {
    const payload = JSON.stringify({ facts, jobs, applications }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "finder-export.json";
    link.click();
    URL.revokeObjectURL(url);
    notify("Exported Finder data as JSON.", "success");
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p className="muted">Account information and data portability.</p>
        </div>
      </div>

      <Card title="Account">
        <p>
          <strong>Signed in as:</strong> {user?.email} {isDemo ? "(Demo Mode)" : ""}
        </p>
        <p className="muted">
          Phase 1 runs in single-user mode with Supabase Row Level Security ready for multi-user
          expansion.
        </p>
      </Card>

      <Card title="Export My Data" subtitle="Download your fact bank, analyzed jobs, and tracker.">
        <Button onClick={handleExport}>Export JSON</Button>
      </Card>
    </div>
  );
}
