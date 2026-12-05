import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import TopBar from '../components/TopBar'
import Stars from '../components/Stars'
import Button from '../components/Button'
import { burst } from '../components/confetti'
import { LEVELS } from '../levels'
import { load, resetAll } from '../lib/storage'
import { sfx } from '../lib/sound'
import { rankFor } from '../iq/ranks'
import { useLang } from '../lib/i18n'

export default function Trophies({ onBack }: { onBack: () => void }) {
  const [d, setD] = useState(load)
  const { t, tx } = useLang()
  const focusStars = Object.values(d.focus).reduce((a, r) => a + r.stars, 0)
  const total = focusStars + (d.iq?.stars ?? 0)
  const trophy = total >= LEVELS.length * 3 * 0.8 ? '🏆' : total >= 10 ? '🥈' : total >= 1 ? '🥉' : '🎁'

  useEffect(() => {
    if (total > 0) {
      const id = setTimeout(() => {
        burst(total >= 10 ? 2 : 1)
        sfx.win()
      }, 500)
      return () => clearTimeout(id)
    }
  }, [total])

  return (
    <div className="screen trophies">
      <TopBar title={`${d.name || t('my')} ${t('trophyTitle')}`} onBack={onBack} />
      <motion.div className="trophy-hero" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 10 }}>
        <motion.span className="trophy-big" animate={{ y: [0, -14, 0], rotate: [0, -5, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          {trophy}
        </motion.span>
        <div className="trophy-total">
          <b>{total}</b> {t('starsCollected')}
        </div>
      </motion.div>

      <div className="trophy-grid">
        {LEVELS.map((l, i) => {
          const r = d.focus[l.id]
          return (
            <motion.div key={l.id} className="trophy-card" style={{ borderColor: l.color }} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.08 }}>
              <span className="tc-emoji">{l.emoji}</span>
              <span className="tc-title">
                L{l.id} · {tx(l.title)}
              </span>
              <Stars count={r?.stars ?? 0} size={20} />
              <span className="tc-score">{r ? `${t('best')} ${r.best}/${r.max} · ${t('last')} ${r.last} · ${r.plays} ${t('plays')}` : t('notPlayed')}</span>
            </motion.div>
          )
        })}
        <motion.div className="trophy-card iq" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.75 }}>
          <span className="tc-emoji">{d.iq ? rankFor(d.iq.best, d.iq.max).e : '🧠'}</span>
          <span className="tc-title">{t('mindQuest')} {d.iq ? `· ${tx(rankFor(d.iq.best, d.iq.max).title)}` : ''}</span>
          <Stars count={d.iq?.stars ?? 0} size={20} />
          <span className="tc-score">{d.iq ? `${t('best')} ${d.iq.best}/${d.iq.max} · ${t('last')} ${d.iq.last} · ${d.iq.plays} ${t('plays')}` : t('notPlayed')}</span>
        </motion.div>
      </div>

      {d.history.length > 0 && (
        <div className="history card">
          <h3>{t('recent')}</h3>
          <ul>
            {d.history.slice(0, 8).map((h, i) => (
              <li key={i}>
                <span>{h.kind === 'iq' ? `🧠 ${t('mindQuest')}` : `🎯 ${t('level')} ${h.level}`}</span>
                <b>
                  {h.score}/{h.max}
                </b>
                <small>{new Date(h.at).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Button
        color="yellow"
        onClick={() => {
          if (confirm(t('resetAsk'))) {
            resetAll()
            setD(load())
          }
        }}
      >
        {t('reset')}
      </Button>
      <p className="small">{t('savedLocal')}</p>
    </div>
  )
}
