import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { LevelProps } from '../components/LevelFrame'
import { randInt } from '../lib/utils'
import { sfx } from '../lib/sound'
import TimerBar from '../components/TimerBar'
import { useLang } from '../lib/i18n'

const ROUNDS = [
  { speed: 650 },
  { speed: 470 },
  { speed: 340 },
]
const SHUFFLE_S = 10
const N = 4

// Slot positions around a circle, in % of the board
const SLOTS = Array.from({ length: N }, (_, i) => {
  const a = (i / N) * Math.PI * 2 - Math.PI / 2
  return { left: 50 + Math.cos(a) * 32, top: 50 + Math.sin(a) * 32 }
})

type Phase = 'reveal' | 'shuffle' | 'pick' | 'feedback'

export default function Level2Ball({ onDone }: LevelProps) {
  const { t } = useLang()
  const [round, setRound] = useState(0)
  const [phase, setPhase] = useState<Phase>('reveal')
  const [target, setTarget] = useState(() => randInt(0, N - 1))
  const [pos, setPos] = useState<number[]>([0, 1, 2, 3]) // pos[ball] = slot
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [left, setLeft] = useState(SHUFFLE_S)
  const scoreRef = useRef(0)
  const speed = ROUNDS[round].speed

  // Reveal the special ball, then start shuffling
  useEffect(() => {
    if (phase !== 'reveal') return
    sfx.pop()
    const id = setTimeout(() => setPhase('shuffle'), 2200)
    return () => clearTimeout(id)
  }, [phase])

  // Shuffle for 10 seconds
  useEffect(() => {
    if (phase !== 'shuffle') return
    const start = Date.now()
    const step = setInterval(() => {
      setPos((p) => {
        const q = p.slice()
        if (Math.random() < 0.25) return q.map((s) => (s + (Math.random() < 0.5 ? 1 : N - 1)) % N) // spin all
        const a = randInt(0, N - 1)
        let b = randInt(0, N - 1)
        while (b === a) b = randInt(0, N - 1)
        ;[q[a], q[b]] = [q[b], q[a]]
        return q
      })
      sfx.tap()
    }, speed)
    const t = setInterval(() => {
      const l = SHUFFLE_S - (Date.now() - start) / 1000
      setLeft(Math.max(0, l))
      if (l <= 0) {
        clearInterval(step)
        clearInterval(t)
        setTimeout(() => setPhase('pick'), speed)
      }
    }, 100)
    return () => {
      clearInterval(step)
      clearInterval(t)
    }
  }, [phase, speed])

  // After feedback, next round or finish
  useEffect(() => {
    if (phase !== 'feedback') return
    const id = setTimeout(() => {
      if (round + 1 >= ROUNDS.length) onDone(scoreRef.current, ROUNDS.length)
      else {
        setRound(round + 1)
        setTarget(randInt(0, N - 1))
        setPicked(null)
        setLeft(SHUFFLE_S)
        setPhase('reveal')
      }
    }, 1800)
    return () => clearTimeout(id)
  }, [phase, round, onDone])

  const choose = (ball: number) => {
    if (phase !== 'pick') return
    setPicked(ball)
    if (ball === target) {
      scoreRef.current += 1
      setScore(scoreRef.current)
      sfx.good()
    } else sfx.bad()
    setPhase('feedback')
  }

  const msg = {
    reveal: t('ballReveal'),
    shuffle: t('ballShuffle'),
    pick: t('ballPick'),
    feedback: picked === target ? t('ballGood') : t('ballBad'),
  }[phase]

  return (
    <div className="l2">
      <div className="round-info">
        {t('round')} {round + 1}/{ROUNDS.length} · ⭐ {score}
      </div>
      <TimerBar left={phase === 'reveal' ? SHUFFLE_S : left} total={SHUFFLE_S} />
      <motion.p className="hint" key={phase} initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
        {msg}
      </motion.p>
      <div className="l2-board">
        <motion.div className="l2-ring" animate={{ rotate: phase === 'shuffle' ? 360 : 0 }} transition={{ repeat: phase === 'shuffle' ? Infinity : 0, duration: 6, ease: 'linear' }} />
        {pos.map((slot, ball) => {
          const isTarget = ball === target
          const golden = isTarget && (phase === 'reveal' || phase === 'feedback')
          return (
            <motion.button
              key={ball}
              className={`ball ${golden ? 'golden' : ''} ${phase === 'feedback' && picked === ball && !isTarget ? 'wrong' : ''}`}
              animate={{
                left: `${SLOTS[slot].left}%`,
                top: `${SLOTS[slot].top}%`,
                scale: golden ? [1, 1.25, 1] : 1,
              }}
              transition={{
                left: { duration: (speed / 1000) * 0.85, ease: 'easeInOut' },
                top: { duration: (speed / 1000) * 0.85, ease: 'easeInOut' },
                scale: { repeat: golden ? Infinity : 0, duration: 0.7 },
              }}
              whileHover={phase === 'pick' ? { scale: 1.15 } : {}}
              onClick={() => choose(ball)}
            >
              <span className="eyes">{phase === 'shuffle' ? '😵‍💫' : golden ? '😆' : '🙂'}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
