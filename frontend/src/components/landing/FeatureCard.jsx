export function FeatureCard({ title, description, tag }) {
  return (
    <article className="card">
      {tag && <span className="badge badge-primary">{tag}</span>}
      <h3 className="landing-card-heading" style={{ marginTop: tag ? "0.75rem" : 0 }}>
        {title}
      </h3>
      <p className="muted">{description}</p>
    </article>
  );
}
