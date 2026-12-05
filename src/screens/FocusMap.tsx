import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import TopBar from '../components/TopBar'
import Stars from '../components/Stars'
import { LEVELS } from '../levels'
import { load } from '../lib/storage'
import { useLang } from '../lib/i18n'

export default function FocusMap({ onPick, onBack }: { onPick: (id: number) => void; onBack: () => void }) {
  const d = load()
  const { t, tx } = useLang()
  return (
    <div className="screen map">
      <TopBar title={`${t('focusJungle')} 🎯`} onBack={onBack} />
      <div className="map-path">
        <svg className="map-trail" viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden>
          <path d="M50 20 C 90 80, 10 120, 50 180 S 90 280, 50 330 S 10 430, 50 480 S 90 560, 50 590" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 4" strokeLinecap="round" />
        </svg>
        {LEVELS.map((l, i) => {
          const rec = d.focus[l.id]
          return (
            <motion.button
              key={l.id}
              className={`map-node ${i % 2 ? 'right' : 'left'}`}
              style={{ '--c': l.color } as CSSProperties}
              initial={{ scale: 0, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.12, type: 'spring', stiffness: 220, damping: 13 }}
              whileHover={{ scale: 1.08, rotate: i % 2 ? 3 : -3 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => onPick(l.id)}
            >
              <motion.span className="node-emoji" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}>
                {l.emoji}
              </motion.span>
              <span className="node-text">
                <span className="node-lv">{t('level')} {l.id}</span>
                <span className="node-title">{tx(l.title)}</span>
                <Stars count={rec?.stars ?? 0} size={18} />
                {rec && (
                  <span className="node-best">
                    {t('best')} {rec.best}/{rec.max}
                  </span>
                )}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
