export default function TimerBar({ left, total, label }: { left: number; total: number; label?: string }) {
  const pct = Math.max(0, Math.min(100, (left / total) * 100))
  const color = pct > 50 ? '#4ade80' : pct > 25 ? '#facc15' : '#f87171'
  return (
    <div className="timerbar">
      <span className="timer-icon">⏰</span>
      <div className="timer-track">
        <div className="timer-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className={`timer-num ${pct <= 25 ? 'urgent' : ''}`}>{label ?? Math.ceil(left)}</span>
    </div>
  )
}
