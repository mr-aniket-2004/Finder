export function ScoreCircle({ score }) {
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));
  const tone = safeScore >= 75 ? "#16A34A" : safeScore >= 50 ? "#4F46E5" : "#DC2626";

  return (
    <div
      className="score-circle"
      style={{
        background: `conic-gradient(${tone} ${safeScore * 3.6}deg, #E2E8F0 0deg)`,
      }}
      aria-label={`Match score ${safeScore} percent`}
    >
      <div className="score-circle-inner">
        <strong>{safeScore}%</strong>
        <span>Match</span>
      </div>
    </div>
  );
}
