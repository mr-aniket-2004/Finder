export function ScoreCircle({ score }) {
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));
  const tone = safeScore >= 75 ? "#4ADE80" : safeScore >= 50 ? "#60A5FA" : "#F87171";

  return (
    <div
      className="score-circle"
      style={{
        background: `conic-gradient(${tone} ${safeScore * 3.6}deg, rgba(255, 255, 255, 0.14) 0deg)`,
      }}
      aria-label={`Match score ${safeScore} percent`}
    >
      <div className="score-circle-inner">
        <strong className="score-circle-value">{safeScore}%</strong>
        <span>Match</span>
      </div>
    </div>
  );
}
