import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { LevelProps } from '../components/LevelFrame'
import { PICTURES } from './pictures'
import { sample, shuffle } from '../lib/utils'
import { sfx } from '../lib/sound'
import { useLang } from '../lib/i18n'
import TimerBar from '../components/TimerBar'

const COUNT = 20
const SHOW_MS = 1000 // 20 pictures x 1 second

export default function LevelSeen({ onDone }: LevelProps) {
  const { t, lang } = useLang()
  const seen = useMemo(() => sample(PICTURES, COUNT), [])
  // One question for every picture that was shown: 1 seen picture + 3 new ones to choose from.
  const rounds = useMemo(() => {
    const unseen = PICTURES.filter((p) => !seen.includes(p))
    return shuffle(seen).map((target) => ({ target, options: shuffle([target, ...sample(unseen, 3)]) }))
  }, [seen])

  const [phase, setPhase] = useState<'show' | 'quiz'>('show')
  const [idx, setIdx] = useState(0) // slideshow index
  const [q, setQ] = useState(0) // quiz index
  const [score, setScore] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)

  useEffect(() => {
    if (phase !== 'show') return
    sfx.pop()
    const id = setTimeout(() => {
      if (idx + 1 >= COUNT) {
        sfx.whoosh()
        setPhase('quiz')
      } else setIdx(idx + 1)
    }, SHOW_MS)
    return () => clearTimeout(id)
  }, [idx, phase])

  const pick = (k: number) => {
    if (chosen !== null) return
    const ok = rounds[q].options[k] === rounds[q].target
    setChosen(k)
    const newScore = score + (ok ? 1 : 0)
    if (ok) {
      setScore(newScore)
      sfx.good()
    } else sfx.bad()
    setTimeout(() => {
      if (q + 1 >= rounds.length) onDone(newScore, rounds.length)
      else {
        setQ(q + 1)
        setChosen(null)
      }
    }, 900)
  }

  if (phase === 'show') {
    const p = seen[idx]
    return (
      <div className="l1-show">
        <TimerBar left={COUNT - idx} total={COUNT} label={`${idx + 1}/${COUNT}`} />
        <p className="hint">{t('lookCareful')}</p>
        <div className="l1-stage">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={idx}
              className="l1-card"
              initial={{ scale: 0, rotate: -30, x: 200 }}
              animate={{ scale: 1, rotate: 0, x: 0 }}
              exit={{ scale: 0.2, rotate: 30, x: -200, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <motion.span className="l1-emoji" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}>
                {p.e}
              </motion.span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="dots">
          {seen.map((_, i) => (
            <span key={i} className={`dot ${i <= idx ? 'on' : ''}`} />
          ))}
        </div>
      </div>
    )
  }

  const r = rounds[q]
  return (
    <div className="seen-quiz">
      <div className="round-info">
        {q + 1}/{rounds.length} · ⭐ {score}
      </div>
      <motion.p className="hint" key={`h${q}`} initial={{ scale: 0.7 }} animate={{ scale: 1 }}>
        {chosen === null ? t('whichSeen') : r.options[chosen] === r.target ? t('seenGood') : t('seenBad')}
      </motion.p>
      <div className="seen-opts" key={q}>
        {r.options.map((p, k) => {
          const isTarget = p === r.target
          const state = chosen === null ? '' : isTarget ? 'right' : k === chosen ? 'wrong' : 'dim'
          return (
            <motion.button
              key={p.n}
              className={`seen-opt ${state}`}
              initial={{ scale: 0, rotate: k % 2 ? 20 : -20 }}
              animate={state === 'wrong' ? { x: [0, -10, 10, -6, 6, 0], scale: 1, rotate: 0 } : state === 'right' ? { scale: [1, 1.12, 1.05], rotate: 0 } : { scale: 1, rotate: 0 }}
              transition={{ delay: chosen === null ? k * 0.07 : 0 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => pick(k)}
            >
              <span className="seen-emoji">{p.e}</span>
              {chosen !== null && <span className="seen-name">{lang === 'bn' ? p.bn : p.n}</span>}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
