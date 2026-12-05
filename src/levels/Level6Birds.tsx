import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import type { LevelProps } from '../components/LevelFrame'
import { randInt, shuffle } from '../lib/utils'
import { sfx } from '../lib/sound'
import TimerBar from '../components/TimerBar'
import { useLang } from '../lib/i18n'

const COLS = 3
const ROWS = 4
const N = COLS * ROWS // 12 birds
const RACE_S = 30
const cellPos = (slot: number) => ({
  left: `${(100 / COLS) * (slot % COLS) + 100 / COLS / 2}%`,
  top: `${(100 / ROWS) * Math.floor(slot / COLS) + 100 / ROWS / 2}%`,
})

type Phase = 'show' | 'race' | 'pick' | 'feedback'

function Bird({ flap }: { flap: boolean }) {
  return (
    <svg viewBox="0 0 100 80" width="100%" height="100%">
      <ellipse cx="50" cy="48" rx="30" ry="24" fill="#ffd23f" stroke="#3a2a5e" strokeWidth="4" />
      <circle cx="68" cy="30" r="17" fill="#ffd23f" stroke="#3a2a5e" strokeWidth="4" />
      <circle cx="73" cy="27" r="4" fill="#3a2a5e" />
      <circle cx="74.5" cy="25.5" r="1.4" fill="#fff" />
      <path d="M84 30 L97 34 L84 38 Z" fill="#ff8c42" stroke="#3a2a5e" strokeWidth="3" strokeLinejoin="round" />
      <path d="M22 44 L6 36 L14 52 Z" fill="#ffb52e" stroke="#3a2a5e" strokeWidth="3" strokeLinejoin="round" />
      <path
        className={flap ? 'wing flap' : 'wing'}
        d="M38 46 Q50 22 62 46 Q50 56 38 46 Z"
        fill="#ffb52e"
        stroke="#3a2a5e"
        strokeWidth="3"
      />
      <circle cx="62" cy="38" r="3.5" fill="#ff9eb5" />
    </svg>
  )
}

export default function Level6Birds({ onDone }: LevelProps) {
  const { t } = useLang()
  const [phase, setPhase] = useState<Phase>('show')
  const [target] = useState(() => randInt(0, N - 1))
  const [pos, setPos] = useState<number[]>(() => shuffle(Array.from({ length: N }, (_, i) => i))) // pos[bird] = slot
  const [left, setLeft] = useState(RACE_S)
  const [picked, setPicked] = useState<number | null>(null)

  useEffect(() => {
    if (phase !== 'show') return
    sfx.pop()
    const id = setTimeout(() => {
      sfx.go()
      setPhase('race')
    }, 3500)
    return () => clearTimeout(id)
  }, [phase])

  // The race: birds keep swapping places, faster as time goes on
  useEffect(() => {
    if (phase !== 'race') return
    const start = Date.now()
    let timer: ReturnType<typeof setTimeout>
    const step = () => {
      const el = (Date.now() - start) / 1000
      if (el >= RACE_S) {
        setPhase('pick')
        return
      }
      setPos((p) => {
        const q = p.slice()
        const swaps = el < 10 ? 2 : el < 20 ? 3 : 4
        for (let s = 0; s < swaps; s++) {
          const a = randInt(0, N - 1)
          let b = randInt(0, N - 1)
          while (b === a) b = randInt(0, N - 1)
          ;[q[a], q[b]] = [q[b], q[a]]
        }
        return q
      })
      sfx.tap()
      timer = setTimeout(step, Math.max(700, 1600 - el * 30))
    }
    timer = setTimeout(step, 600)
    const tick = setInterval(() => setLeft(Math.max(0, RACE_S - (Date.now() - start) / 1000)), 100)
    return () => {
      clearTimeout(timer)
      clearInterval(tick)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'feedback') return
    const id = setTimeout(() => onDone(picked === target ? 1 : 0, 1), 2200)
    return () => clearTimeout(id)
  }, [phase, picked, target, onDone])

  const choose = (b: number) => {
    if (phase !== 'pick') return
    setPicked(b)
    if (b === target) sfx.good()
    else sfx.bad()
    setPhase('feedback')
  }

  const msg = {
    show: t('birdShow'),
    race: t('birdRace'),
    pick: t('birdPick'),
    feedback: picked === target ? t('birdGood') : t('birdBad'),
  }[phase]

  return (
    <div className="l6">
      <TimerBar left={phase === 'show' ? RACE_S : left} total={RACE_S} />
      <motion.p className="hint" key={phase} initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
        {msg}
      </motion.p>
      <div className={`l6-track ${phase === 'race' ? 'racing' : ''}`}>
        {pos.map((slot, b) => {
          const glow = b === target && (phase === 'show' || phase === 'feedback')
          return (
            <motion.button
              key={b}
              className={`bird ${glow ? 'glow' : ''} ${phase === 'feedback' && picked === b && b !== target ? 'wrong' : ''}`}
              animate={{ ...cellPos(slot), y: phase === 'race' ? [0, -6, 0] : 0 }}
              transition={{
                left: { type: 'spring', stiffness: 120, damping: 16 },
                top: { type: 'spring', stiffness: 120, damping: 16 },
                y: { repeat: phase === 'race' ? Infinity : 0, duration: 0.35 + (b % 4) * 0.05 },
              }}
              whileHover={phase === 'pick' ? { scale: 1.15 } : {}}
              onClick={() => choose(b)}
            >
              {glow && phase === 'show' && (
                <motion.span className="arrow" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}>
                  ⬇️
                </motion.span>
              )}
              <Bird flap={phase === 'race'} />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
