import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { LevelProps } from '../components/LevelFrame'
import { shuffle } from '../lib/utils'
import { sfx } from '../lib/sound'
import TimerBar from '../components/TimerBar'
import { useLang } from '../lib/i18n'

const TIME = 70 // 1 minute 10 seconds
const C = 220 // centre of the 440x440 board
// ring: ball count, radius, direction (1 = clockwise), seconds per turn
const RINGS = [
  { n: 4, r: 52, dir: 1, period: 28, color: '#ff6b9a' },
  { n: 6, r: 100, dir: -1, period: 36, color: '#ffb52e' },
  { n: 12, r: 148, dir: -1, period: 48, color: '#3bceac' },
  { n: 18, r: 198, dir: 1, period: 60, color: '#5b8cff' },
]
const TOTAL = RINGS.reduce((a, r) => a + r.n, 0) // 40

export default function Level5Rings({ onDone }: LevelProps) {
  const { t: tr } = useLang()
  // Ring 1 always holds the number 1 plus three random others; 2..40 are scattered randomly.
  const numbers = useMemo(() => {
    const rest = shuffle(Array.from({ length: TOTAL - 1 }, (_, i) => i + 2))
    const ring1 = shuffle([1, ...rest.slice(0, 3)])
    const out: number[][] = [ring1]
    let k = 3
    for (let i = 1; i < RINGS.length; i++) {
      out.push(rest.slice(k, k + RINGS[i].n))
      k += RINGS[i].n
    }
    return out
  }, [])

  const [next, setNext] = useState(1)
  const [left, setLeft] = useState(TIME)
  const [t, setT] = useState(0)
  const [wrong, setWrong] = useState<number | null>(null)
  const [pops, setPops] = useState<{ id: number; x: number; y: number }[]>([])
  const doneRef = useRef(false)
  const nextRef = useRef(1)

  const finish = (score: number) => {
    if (doneRef.current) return
    doneRef.current = true
    setTimeout(() => onDone(score, TOTAL), 700)
  }

  // Animation clock + countdown
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const loop = (now: number) => {
      const el = (now - start) / 1000
      setT(el)
      const l = Math.max(0, TIME - el)
      setLeft(l)
      if (l <= 0) {
        finish(nextRef.current - 1)
        return
      }
      if (!doneRef.current) raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const tap = (num: number, x: number, y: number) => {
    if (doneRef.current) return
    if (num < nextRef.current) return
    if (num === nextRef.current) {
      sfx.pop()
      nextRef.current += 1
      setNext(nextRef.current)
      setPops((p) => [...p.slice(-6), { id: num, x, y }])
      if (num === TOTAL) {
        sfx.win()
        finish(TOTAL)
      }
    } else {
      sfx.bad()
      setWrong(num)
      setTimeout(() => setWrong((w) => (w === num ? null : w)), 400)
    }
  }

  return (
    <div className="l5">
      <TimerBar left={left} total={TIME} label={`${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`} />
      <div className="l5-find">
        {tr('tap')} <motion.b key={next} initial={{ scale: 2.2, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}>{next > TOTAL ? '🎉' : next}</motion.b>
        <span className="l5-progress">{next - 1}/{TOTAL}</span>
      </div>
      <svg className="l5-board" viewBox="0 0 440 440">
        <defs>
          <radialGradient id="ballg" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {RINGS.map((ring, ri) => (
          <circle key={ri} cx={C} cy={C} r={ring.r} fill="none" stroke={ring.color} strokeOpacity={0.35} strokeWidth={30} strokeDasharray="4 10" />
        ))}
        <g className="l5-centre">
          <circle cx={C} cy={C} r={22} fill="#fff" stroke="#3a2a5e" strokeWidth={3} />
          <text x={C} y={C + 9} textAnchor="middle" fontSize={26}>
            🐼
          </text>
        </g>
        {RINGS.map((ring, ri) =>
          numbers[ri].map((num, i) => {
            const ang = ((i / ring.n) * 360 + ring.dir * (t / ring.period) * 360) * (Math.PI / 180)
            const x = C + Math.cos(ang) * ring.r
            const y = C + Math.sin(ang) * ring.r
            const done = num < next
            return (
              <g
                key={num}
                className={`l5-ball ${done ? 'done' : ''} ${wrong === num ? 'wrong' : ''}`}
                transform={`translate(${x} ${y})`}
                onPointerDown={(e) => tap(num, e.clientX, e.clientY)}
              >
                <circle r={ri === 0 ? 20 : 17} fill={done ? '#e2e8f0' : ring.color} stroke="#3a2a5e" strokeWidth={2.5} />
                {!done && <circle r={ri === 0 ? 20 : 17} fill="url(#ballg)" />}
                <text y={6} textAnchor="middle" fontSize={ri === 0 ? 17 : 15} fontWeight={800} fill={done ? '#94a3b8' : '#fff'} stroke={done ? 'none' : '#3a2a5e'} strokeWidth={done ? 0 : 0.8}>
                  {done ? '✓' : num}
                </text>
              </g>
            )
          }),
        )}
      </svg>
      {pops.map((p) => (
        <motion.span
          key={p.id}
          className="pop-float"
          style={{ left: p.x, top: p.y }}
          initial={{ opacity: 1, y: 0, scale: 0.6 }}
          animate={{ opacity: 0, y: -60, scale: 1.4 }}
          transition={{ duration: 0.8 }}
        >
          +1
        </motion.span>
      ))}
    </div>
  )
}
