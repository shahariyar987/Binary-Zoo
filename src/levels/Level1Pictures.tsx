import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { LevelProps } from '../components/LevelFrame'
import { PICTURES } from './pictures'
import { sample, shuffle } from '../lib/utils'
import { sfx } from '../lib/sound'
import TimerBar from '../components/TimerBar'
import { useLang } from '../lib/i18n'

const COUNT = 15
const SHOW_MS = 1000 // 15 pictures x 1s = 15 seconds of looking

type Status = 'hidden' | 'right' | 'wrong'

export default function Level1Pictures({ onDone }: LevelProps) {
  const { t, lang } = useLang()
  const nm = (p: { n: string; bn: string }) => (lang === 'bn' ? p.bn : p.n)
  const picks = useMemo(() => sample(PICTURES, COUNT), [])
  const decoys = useMemo(() => sample(PICTURES.filter((p) => !picks.includes(p)), 3), [picks])
  const gridOrder = useMemo(() => shuffle(picks.map((_, i) => i)), [picks])
  const names = useMemo(() => shuffle([...picks, ...decoys]), [picks, decoys])

  const [phase, setPhase] = useState<'show' | 'match'>('show')
  const [idx, setIdx] = useState(0)
  const [status, setStatus] = useState<Status[]>(() => picks.map(() => 'hidden'))
  const [selPic, setSelPic] = useState<number | null>(null)
  const [selName, setSelName] = useState<string | null>(null)
  const [used, setUsed] = useState<string[]>([])
  const [shake, setShake] = useState<number | null>(null)

  // Slideshow
  useEffect(() => {
    if (phase !== 'show') return
    sfx.pop()
    const id = setTimeout(() => {
      if (idx + 1 >= COUNT) {
        sfx.whoosh()
        setPhase('match')
      } else setIdx(idx + 1)
    }, SHOW_MS)
    return () => clearTimeout(id)
  }, [idx, phase])

  // Evaluate a pair once both a picture and a name are picked
  useEffect(() => {
    if (selPic === null || selName === null) return
    const ok = picks[selPic].n === selName
    setStatus((s) => s.map((v, i) => (i === selPic ? (ok ? 'right' : 'wrong') : v)))
    setUsed((u) => [...u, ok ? selName : picks[selPic].n])
    if (ok) sfx.good()
    else {
      sfx.bad()
      setShake(selPic)
      setTimeout(() => setShake(null), 500)
    }
    setSelPic(null)
    setSelName(null)
  }, [selPic, selName, picks])

  const done = status.every((s) => s !== 'hidden')
  useEffect(() => {
    if (!done) return
    const id = setTimeout(() => onDone(status.filter((s) => s === 'right').length, COUNT), 1200)
    return () => clearTimeout(id)
  }, [done, status, onDone])

  if (phase === 'show') {
    const p = picks[idx]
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
              <span className="l1-name">{nm(p)}</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="dots">
          {picks.map((_, i) => (
            <span key={i} className={`dot ${i <= idx ? 'on' : ''}`} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="l1-match">
      <p className="hint">{t('tapShadow')}</p>
      <div className="l1-grid">
        {gridOrder.map((pi, k) => {
          const st = status[pi]
          return (
            <motion.button
              key={pi}
              className={`l1-tile ${st} ${selPic === pi ? 'sel' : ''}`}
              initial={{ scale: 0, rotate: 180 }}
              animate={shake === pi ? { x: [0, -10, 10, -8, 8, 0], scale: 1, rotate: 0 } : { scale: selPic === pi ? 1.12 : 1, rotate: 0 }}
              transition={{ delay: shake === pi ? 0 : k * 0.04 }}
              whileHover={st === 'hidden' ? { scale: 1.08 } : {}}
              onClick={() => {
                if (st !== 'hidden') return
                sfx.tap()
                setSelPic(pi)
              }}
            >
              <span className={st === 'hidden' ? 'silhouette' : 'revealed'}>{picks[pi].e}</span>
              {st !== 'hidden' && <span className="tile-label">{st === 'right' ? '✅' : `❌ ${nm(picks[pi])}`}</span>}
            </motion.button>
          )
        })}
      </div>
      <div className="l1-names">
        {names.map((pic) => {
          const n = pic.n
          const isUsed = used.includes(n)
          return (
            <motion.button
              key={n}
              className={`chip ${isUsed ? 'used' : ''} ${selName === n ? 'sel' : ''}`}
              disabled={isUsed}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={{ opacity: isUsed ? 0.3 : 1 }}
              onClick={() => {
                sfx.tap()
                setSelName(n)
              }}
            >
              {nm(pic)}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
