import { ArrowRight, Check } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const MATCHED_SKILLS = ["SQL", "Excel", "Python"];
const MISSING_SKILLS = ["Power BI", "Tableau", "Statistics"];

const HORIZON_PILLARS = [
  { value: "0 to 100", label: "Deterministic + hybrid match score" },
  { value: "Fact bank", label: "Only verified claims enter resumes" },
  { value: "Side by side", label: "Mandatory diff approval before build" },
  { value: "ATS checked", label: "Text extraction verified on export" },
];

const RING_RADIUS = 62;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const SAMPLE_SCORE = 73;
const RING_OFFSET = RING_CIRCUMFERENCE * (1 - SAMPLE_SCORE / 100);

export function Hero() {
  return (
    <section className="lv2-section lv2-hero-section">
      <div className="lv2-container">
        <div className="lv2-hero-grid">
          <div className="lv2-hero-copy">
            <span className="lv2-eyebrow">Verified fact bank tailoring</span>
            <h1 className="lv2-hero-title">
              Score the jobs
              <br />
              you apply to.
              <br />
              Tailor a resume
              <br />
              that stays true.
            </h1>
            <p className="lv2-hero-sub">
              Paste any job description and see your match score from 0 to 100, the skills you are
              missing, and an ATS friendly PDF resume built only from facts you have verified.
            </p>

            <div className="lv2-hero-cta-row">
              <Link to="/signup" className="lv2-btn lv2-btn-md lv2-btn-primary">
                <span>Build your fact bank</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
              <a href="#how-it-works" className="lv2-btn lv2-btn-md lv2-btn-outline">
                See how it works
              </a>
            </div>

            <p className="lv2-caption-2">Free during the prototype. No credit card needed.</p>
            <p className="lv2-proof-line">
              <Check size={14} weight="bold" aria-hidden="true" />
              <span>Every resume change is shown as a diff that you approve before export.</span>
            </p>
          </div>

          <div className="lv2-hero-stage">
            <div className="lv2-portal-glow" aria-hidden="true" />
            <div className="lv2-portal-back" aria-hidden="true" />

            <aside className="lv2-preview-card" aria-label="Sample match score preview card">
              <div className="lv2-preview-head">
                <div>
                  <h2 className="lv2-title-1">Junior Data Analyst</h2>
                  <p className="lv2-caption-2">Pune · Hybrid</p>
                </div>
                <span className="lv2-card-pill">Sample match</span>
              </div>

              <div className="lv2-ring-wrap" aria-label="73 percent match score">
                <svg width="140" height="140" viewBox="0 0 140 140" className="lv2-ring-svg">
                  <circle
                    cx="70"
                    cy="70"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.14)"
                    strokeWidth="11"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={RING_OFFSET}
                    transform="rotate(-90 70 70)"
                  />
                </svg>
                <div className="lv2-ring-center">
                  <span className="lv2-score-num">{SAMPLE_SCORE}%</span>
                  <span className="lv2-caption-2">Match</span>
                </div>
              </div>

              <div className="lv2-chip-section">
                <p className="lv2-caption-4">Matched skills</p>
                <div className="lv2-chip-group">
                  {MATCHED_SKILLS.map((skill) => (
                    <span key={skill} className="lv2-chip lv2-chip-matched">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lv2-chip-section">
                <p className="lv2-caption-4">Missing skills</p>
                <div className="lv2-chip-group">
                  {MISSING_SKILLS.map((skill) => (
                    <span key={skill} className="lv2-chip lv2-chip-missing">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            <div className="lv2-pedestal" aria-hidden="true" />
          </div>
        </div>

        <div className="lv2-horizon-bar">
          {HORIZON_PILLARS.map((item) => (
            <div key={item.value} className="lv2-horizon-item">
              <strong className="lv2-horizon-val">{item.value}</strong>
              <span className="lv2-caption-2">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
