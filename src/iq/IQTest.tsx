import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TopBar from '../components/TopBar'
import Button from '../components/Button'
import TimerBar from '../components/TimerBar'
import Stars from '../components/Stars'
import { burst } from '../components/confetti'
import { QUESTIONS } from './questions'
import { rankFor } from './ranks'
import { useLang } from '../lib/i18n'
import { sample, shuffle, starsFor } from '../lib/utils'
import { sfx } from '../lib/sound'
import { recordIQ } from '../lib/storage'

const Q_TIME = 20
const Q_COUNT = 17 // each play draws 17 questions at random from the full pool


type Phase = 'intro' | 'question' | 'feedback' | 'result'

export default function IQTest({ onExit }: { onExit: () => void }) {
  const { t, tx, lang } = useLang()
  const [run, setRun] = useState(0)
  const order = useMemo(
    () => sample(QUESTIONS, Q_COUNT).map((q) => ({ ...q, opts: shuffle(q.options.map((o, i) => ({ o, ok: i === q.answer }))) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [run],
  )
  const [phase, setPhase] = useState<Phase>('intro')
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [left, setLeft] = useState(Q_TIME)
  const [best, setBest] = useState(false)
  const q = order[i]

  useEffect(() => {
    if (phase !== 'question') return
    const start = Date.now()
    setLeft(Q_TIME)
    const id = setInterval(() => {
      const l = Q_TIME - (Date.now() - start) / 1000
      setLeft(Math.max(0, l))
      if (l <= 0) {
        clearInterval(id)
        sfx.bad()
        setChosen(-1)
        setPhase('feedback')
      }
    }, 100)
    return () => clearInterval(id)
  }, [phase, i])

  const answer = (k: number) => {
    if (phase !== 'question') return
    setChosen(k)
    if (q.opts[k].ok) {
      setScore((s) => s + 1)
      sfx.good()
    } else sfx.bad()
    setPhase('feedback')
  }

  const next = () => {
    if (i + 1 >= order.length) {
      const r = recordIQ(score, order.length)
      setBest(r.isBest)
      setPhase('result')
      sfx.win()
      burst(2)
    } else {
      setI(i + 1)
      setChosen(null)
      setPhase('question')
    }
  }

  const restart = () => {
    setRun((r) => r + 1)
    setI(0)
    setScore(0)
    setChosen(null)
    setPhase('question')
  }

  const correct = chosen !== null && chosen >= 0 && q.opts[chosen].ok
  const rank = rankFor(score, order.length)

  return (
    <div className="screen iq-screen">
      <TopBar title={t('iqTitle')} onBack={onExit} right={phase !== 'intro' && phase !== 'result' ? <span className="score-pill">⭐ {score}</span> : null} />

      {phase === 'intro' && (
        <motion.div className="card intro-card" initial={{ scale: 0.3, rotate: 10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }}>
          <motion.div className="intro-emoji" animate={{ rotate: [0, -10, 10, 0], y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            🦉
          </motion.div>
          <h2>{t('iqIntroTitle')}</h2>
          <ul className="howto">
            <li>{lang === 'bn' ? `${Q_COUNT}টা বুদ্ধির খেলা: প্যাটার্ন, সংখ্যা, ধাঁধা আর যুক্তি।` : `${Q_COUNT} brain teasers: patterns, numbers, riddles and logic.`}</li>
            <li>{lang === 'bn' ? `প্রতিটার জন্য ${Q_TIME} সেকেন্ড সময়।` : `You get ${Q_TIME} seconds for each one.`}</li>
            <li>{lang === 'bn' ? 'ভালো করে ভাবো, তারপর উত্তরে ট্যাপ করো!' : 'Think carefully, then tap your answer!'}</li>
          </ul>
          <Button color="purple" size="lg" onClick={() => setPhase('question')}>
            {t('iqStart')}
          </Button>
        </motion.div>
      )}

      {(phase === 'question' || phase === 'feedback') && (
        <div className="iq-body">
          <div className="iq-progress">
            {order.map((_, k) => (
              <motion.span key={k} className={`paw ${k < i ? 'done' : ''} ${k === i ? 'now' : ''}`} animate={k === i ? { scale: [1, 1.3, 1] } : {}} transition={{ repeat: Infinity, duration: 1 }}>
                🐾
              </motion.span>
            ))}
          </div>
          {phase === 'question' && <TimerBar left={left} total={Q_TIME} />}
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              className="card iq-card" data-phase={phase}
              initial={{ x: 400, rotate: 8, opacity: 0 }}
              animate={{ x: 0, rotate: 0, opacity: 1 }}
              exit={{ x: -400, rotate: -8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
            >
              <div className="iq-head">
                <motion.span className="iq-host" animate={{ y: [0, -8, 0], rotate: [0, 6, -6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
                  {q.host}
                </motion.span>
                <div className="bubble">
                  <span className="kind">
                    Q{i + 1} · {tx(q.kind)}
                  </span>
                  {tx(q.q)}
                </div>
              </div>

              {q.visual && (
                <div className="iq-visual">
                  {q.visual.map((v, k) => (
                    <motion.span
                      key={k}
                      className={`token ${v === '❓' ? 'mystery' : ''}`}
                      initial={{ scale: 0, y: 40 }}
                      animate={{ scale: 1, y: 0, rotate: v === '❓' ? [0, -10, 10, 0] : 0 }}
                      transition={{ delay: 0.15 + k * 0.12, type: 'spring', stiffness: 300, damping: 12, rotate: { repeat: Infinity, duration: 1.2 } }}
                    >
                      {v}
                    </motion.span>
                  ))}
                </div>
              )}
              {q.grid && (
                <div className="iq-grid">
                  {q.grid.flat().map((v, k) => (
                    <motion.span key={k} className={`gcell ${v === '❓' ? 'mystery' : ''}`} initial={{ scale: 0, rotate: 90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.1 + k * 0.08 }}>
                      {v}
                    </motion.span>
                  ))}
                </div>
              )}

              <div className="iq-options">
                {q.opts.map((op, k) => {
                  const state = phase === 'feedback' ? (op.ok ? 'right' : k === chosen ? 'wrong' : 'dim') : ''
                  return (
                    <motion.button
                      key={k}
                      className={`opt opt-${k} ${state}`}
                      initial={{ y: 60, opacity: 0 }}
                      animate={state === 'wrong' ? { x: [0, -10, 10, -6, 6, 0], y: 0, opacity: 1 } : state === 'right' ? { scale: [1, 1.15, 1.05], y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
                      transition={{ delay: phase === 'question' ? 0.5 + k * 0.1 : 0 }}
                      whileHover={phase === 'question' ? { scale: 1.07, rotate: k % 2 ? 2 : -2 } : {}}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => answer(k)}
                    >
                      {tx(op.o)}
                    </motion.button>
                  )
                })}
              </div>

              {phase === 'feedback' && (
                <motion.div className={`feedback ${correct ? 'ok' : 'no'}`} initial={{ scale: 0, y: 30 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
                  <b>{correct ? t('iqCorrect') : chosen === -1 ? t('iqTimeUp') : t('iqWrong')}</b> {tx(q.why)}
                  <div>
                    <Button color="green" onClick={next}>
                      {i + 1 >= order.length ? t('iqSeeResults') : t('next')}
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {phase === 'result' && (
        <motion.div className="card result-card" initial={{ y: 300, scale: 0.4 }} animate={{ y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
          <motion.div className="result-mascot huge" animate={{ y: [0, -20, 0], rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            {rank.e}
          </motion.div>
          <p className="rank-label">{t('youAre')}</p>
          <motion.h2 className="rank-title" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} transition={{ delay: 0.5 }}>
            {tx(rank.title)}!
          </motion.h2>
          <Stars count={starsFor(score, order.length)} size={54} animate />
          <p className="big-score">
            {score} <span>/ {order.length}</span>
          </p>
          {best && <div className="best-badge">{t('newBest')}</div>}
          <p className="small">{t('iqFun')}</p>
          <div className="row gap">
            <Button color="orange" onClick={restart}>
              {t('playAgain')}
            </Button>
            <Button color="blue" onClick={onExit}>
              {t('home')}
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
