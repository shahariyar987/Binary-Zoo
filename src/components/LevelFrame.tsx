import { useCallback, useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TopBar from './TopBar'
import Button from './Button'
import Countdown from './Countdown'
import Stars from './Stars'
import { burst } from './confetti'
import { sfx } from '../lib/sound'
import { recordFocus } from '../lib/storage'
import { useLang, type LText } from '../lib/i18n'

export type LevelProps = { onDone: (score: number, max: number) => void }

export type LevelMeta = {
  id: number
  title: LText
  emoji: string
  color: string
  howTo: LText[]
  Component: ComponentType<LevelProps>
}

type Phase = 'intro' | 'countdown' | 'play' | 'result'

export default function LevelFrame({
  meta,
  onExit,
  onNext,
}: {
  meta: LevelMeta
  onExit: () => void
  onNext?: () => void
}) {
  const { t, tx } = useLang()
  const [phase, setPhase] = useState<Phase>('intro')
  const [playKey, setPlayKey] = useState(0)
  const [result, setResult] = useState<{ score: number; max: number; stars: number; isBest: boolean } | null>(null)

  const startPlay = useCallback(() => setPhase('play'), [])

  const handleDone = useCallback(
    (score: number, max: number) => {
      const r = recordFocus(meta.id, score, max)
      setResult({ score, max, ...r })
      setPhase('result')
      if (r.stars >= 2) {
        sfx.win()
        burst(r.stars === 3 ? 2 : 1)
      } else sfx.whoosh()
    },
    [meta.id],
  )

  const L = meta.Component
  return (
    <div className="screen level-screen">
      <TopBar title={`${t('level')} ${meta.id}: ${tx(meta.title)}`} onBack={onExit} />
      <div className="level-stage">
        {phase === 'play' && <L key={playKey} onDone={handleDone} />}
      </div>

      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="card intro-card"
              style={{ borderColor: meta.color }}
              initial={{ scale: 0.3, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.3, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 14 }}
            >
              <motion.div
                className="intro-emoji"
                animate={{ y: [0, -14, 0], rotate: [0, -8, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
              >
                {meta.emoji}
              </motion.div>
              <h2 style={{ color: meta.color }}>
                {t('level')} {meta.id}: {tx(meta.title)}
              </h2>
              <ul className="howto">
                {meta.howTo.map((h, i) => (
                  <motion.li key={i} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.15 }}>
                    {tx(h)}
                  </motion.li>
                ))}
              </ul>
              <Button color="green" size="lg" onClick={() => setPhase('countdown')}>
                {t('ready')}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === 'countdown' && <Countdown onDone={startPlay} />}

      <AnimatePresence>
        {phase === 'result' && result && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="card result-card"
              initial={{ y: 300, scale: 0.5 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 180, damping: 15 }}
            >
              <motion.div className="result-mascot" animate={{ rotate: [0, -12, 12, 0], scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.4 }}>
                {['😢', '🙂', '😄', '🤩'][result.stars]}
              </motion.div>
              <h2>{t(('praise' + result.stars) as 'praise0')}</h2>
              <Stars count={result.stars} size={54} animate />
              <p className="big-score">
                {result.score} <span>/ {result.max}</span>
              </p>
              {result.isBest && (
                <motion.div className="best-badge" initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} transition={{ delay: 1.6 }}>
                  {t('newBest')}
                </motion.div>
              )}
              <div className="row gap">
                <Button
                  color="orange"
                  onClick={() => {
                    setResult(null)
                    setPlayKey((k) => k + 1)
                    setPhase('countdown')
                  }}
                >
                  {t('again')}
                </Button>
                <Button color="blue" onClick={onExit}>
                  {t('map')}
                </Button>
                {onNext && (
                  <Button color="green" onClick={onNext}>
                    {t('next')}
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
