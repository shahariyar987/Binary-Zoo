import { useMemo } from 'react'

const CRITTERS = ['🦋', '🐝', '🎈', '⭐', '🐞', '🫧', '🌸', '🎈', '⭐', '🐠']

/** Sky, drifting clouds, rolling hills and floating critters behind every screen. */
export default function Background({ theme = 'sky' }: { theme?: 'sky' | 'jungle' | 'space' }) {
  const floaters = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        e: CRITTERS[i % CRITTERS.length],
        left: Math.random() * 100,
        delay: -Math.random() * 20,
        dur: 14 + Math.random() * 14,
        size: 18 + Math.random() * 22,
      })),
    [],
  )
  return (
    <div className={`bg bg-${theme}`} aria-hidden>
      <div className="sun" />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`cloud cloud-${i}`} />
      ))}
      {floaters.map((f, i) => (
        <span
          key={i}
          className="floater"
          style={{ left: `${f.left}%`, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s`, fontSize: f.size }}
        >
          {f.e}
        </span>
      ))}
      <div className="hill hill-back" />
      <div className="hill hill-front" />
    </div>
  )
}
