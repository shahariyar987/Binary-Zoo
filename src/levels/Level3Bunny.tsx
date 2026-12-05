import { useEffect, useRef, useState } from 'react'
import { motion, useAnimate } from 'framer-motion'
import type { LevelProps } from '../components/LevelFrame'
import { randInt } from '../lib/utils'
import { sfx } from '../lib/sound'
import { useLang } from '../lib/i18n'

const N = 5
const ROUNDS = [
  { speed: 700, swaps: 8 },
  { speed: 520, swaps: 12 },
  { speed: 380, swaps: 16 },
]
const slotLeft = (s: number) => `${10 + s * 20}%`

type Phase = 'peek' | 'cover' | 'shuffle' | 'pick' | 'feedback'

export default function Level3Bunny({ onDone }: LevelProps) {
  const { t } = useLang()
  const [scope, animate] = useAnimate()
  const [round, setRound] = useState(0)
  const [phase, setPhase] = useState<Phase>('peek')
  const [bunny, setBunny] = useState(() => randInt(0, N - 1)) // bucket id hiding the bunny
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const pos = useRef<number[]>([0, 1, 2, 3, 4]) // pos[bucket] = slot
  const [lifted, setLifted] = useState<boolean[]>(() => Array(N).fill(true))

  useEffect(() => {
    let cancelled = false
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
    async function run() {
      if (phase === 'peek') {
        setLifted(Array(N).fill(true))
        sfx.pop()
        await sleep(2000)
        if (cancelled) return
        setLifted(Array(N).fill(false))
        sfx.whoosh()
        await sleep(700)
        if (!cancelled) setPhase('shuffle')
      }
      if (phase === 'shuffle') {
        const { speed, swaps } = ROUNDS[round]
        for (let i = 0; i < swaps && !cancelled; i++) {
          const a = randInt(0, N - 1)
          let b = randInt(0, N - 1)
          while (b === a) b = randInt(0, N - 1)
          const p = pos.current
          const sa = p[a]
          const sb = p[b]
          p[a] = sb
          p[b] = sa
          sfx.tap()
          const d = (speed / 1000) * 0.9
          await Promise.all([
            animate(`[data-bucket="${a}"]`, { left: [slotLeft(sa), slotLeft(sb)], y: [0, -70, 0], scale: [1, 1.1, 1] }, { duration: d, ease: 'easeInOut' }),
            animate(`[data-bucket="${b}"]`, { left: [slotLeft(sb), slotLeft(sa)], y: [0, 40, 0], scale: [1, 0.92, 1] }, { duration: d, ease: 'easeInOut' }),
          ])
          await sleep(speed * 0.1)
        }
        if (!cancelled) setPhase('pick')
      }
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [phase, round, animate])

  useEffect(() => {
    if (phase !== 'feedback') return
    const id = setTimeout(() => {
      if (round + 1 >= ROUNDS.length) onDone(score, ROUNDS.length)
      else {
        setRound(round + 1)
        setBunny(randInt(0, N - 1))
        setPicked(null)
        setPhase('peek')
      }
    }, 2000)
    return () => clearTimeout(id)
  }, [phase, round, score, onDone])

  const choose = (b: number) => {
    if (phase !== 'pick') return
    setPicked(b)
    const ok = b === bunny
    if (ok) {
      setScore((s) => s + 1)
      sfx.good()
    } else sfx.bad()
    setLifted((l) => l.map((_, i) => i === b || i === bunny))
    setPhase('feedback')
  }

  const msg = {
    peek: t('bunnyPeek'),
    cover: '',
    shuffle: t('bunnyShuffle'),
    pick: t('bunnyPick'),
    feedback: picked === bunny ? t('bunnyGood') : t('bunnyBad'),
  }[phase]

  return (
    <div className="l3">
      <div className="round-info">
        {t('round')} {round + 1}/{ROUNDS.length} · ⭐ {score}
      </div>
      <motion.p className="hint" key={phase} initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
        {msg}
      </motion.p>
      <div className="l3-board" ref={scope}>
        <div className="l3-floor" />
        {Array.from({ length: N }, (_, b) => (
          <div key={b} className="l3-slot" data-bucket={b} style={{ left: slotLeft(pos.current[b]) }}>
            {b === bunny && (
              <motion.div className="bunny" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 0.5 }}>
                🐰
              </motion.div>
            )}
            {b !== bunny && lifted[b] && <div className="bunny empty">💨</div>}
            <motion.button
              className={`bucket ${picked === b && b !== bunny ? 'wrong' : ''}`}
              animate={{ y: lifted[b] ? -110 : 0, rotate: lifted[b] ? -12 : 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14 }}
              whileHover={phase === 'pick' ? { scale: 1.1, rotate: 4 } : {}}
              onClick={() => choose(b)}
            >
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <path d="M18 18 L82 18 L72 92 L28 92 Z" fill={['#ff6b9a', '#5b8cff', '#ffb52e', '#3bceac', '#a66cff'][b]} stroke="#3a2a5e" strokeWidth="4" strokeLinejoin="round" />
                <ellipse cx="50" cy="18" rx="34" ry="8" fill="#fff8" stroke="#3a2a5e" strokeWidth="4" />
                <path d="M20 20 Q50 -12 80 20" fill="none" stroke="#3a2a5e" strokeWidth="4" />
                <circle cx="40" cy="55" r="4" fill="#3a2a5e" />
                <circle cx="60" cy="55" r="4" fill="#3a2a5e" />
                <path d="M42 68 Q50 75 58 68" fill="none" stroke="#3a2a5e" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </motion.button>
          </div>
        ))}
      </div>
    </div>
  )
}
