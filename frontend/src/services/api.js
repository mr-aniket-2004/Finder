const API_BASE = "/api/v1";

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) {
    throw new Error(`Health check failed (${res.status})`);
  }
  return res.json();
}

export async function evaluateJobMatch(job, candidate) {
  const res = await fetch(`${API_BASE}/matches/evaluate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ job, candidate }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(detail || `Match evaluation failed (${res.status})`);
  }
  return res.json();
}
