import { useState } from "react";
import { FACT_CATEGORIES } from "../utils/constants";
import { Button } from "./ui/UiComponents";

export function FactForm({ onSubmit, initialCategory = "skill" }) {
  const [category, setCategory] = useState(initialCategory);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [evidence, setEvidence] = useState("");
  const [verified, setVerified] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit({
      category,
      title: title.trim(),
      content: content.trim(),
      evidence: evidence.trim() || "Self-verified",
      verified,
    });
    setTitle("");
    setContent("");
    setEvidence("");
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {FACT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Title / Skill Name</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. FastAPI or Project Title"
            required
          />
        </label>
      </div>
      <label className="field">
        <span>Verified Details</span>
        <textarea
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Exact factual claim, metric, or project bullet..."
          required
        />
      </label>
      <div className="form-row">
        <label className="field">
          <span>Evidence / Link</span>
          <input
            value={evidence}
            onChange={(e) => setEvidence(e.target.value)}
            placeholder="GitHub repo, certificate, or transcript"
          />
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={verified}
            onChange={(e) => setVerified(e.target.checked)}
          />
          <span>Mark as verified fact</span>
        </label>
      </div>
      <Button type="submit">Add Verified Fact</Button>
    </form>
  );
}
