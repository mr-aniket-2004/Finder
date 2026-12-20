export function FeatureCard({ icon: Icon, title, description, pill, featured = false }) {
  return (
    <article className={featured ? "lv2-card lv2-card-featured" : "lv2-card"}>
      <div className="lv2-card-top">
        {Icon && (
          <div className="lv2-icon-box" aria-hidden="true">
            <Icon size={20} weight="regular" />
          </div>
        )}
        {pill && <span className="lv2-card-pill">{pill}</span>}
      </div>
      <h3 className="lv2-title-1">{title}</h3>
      <p className="lv2-body-3">{description}</p>
    </article>
  );
}
