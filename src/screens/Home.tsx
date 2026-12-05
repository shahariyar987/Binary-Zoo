import { motion } from 'framer-motion'
import TopBar from '../components/TopBar'
import { load } from '../lib/storage'
import { LEVELS } from '../levels'
import { useLang } from '../lib/i18n'

export default function Home({ onFocus, onIQ, onTrophies, onBack }: { onFocus: () => void; onIQ: () => void; onTrophies: () => void; onBack: () => void }) {
  const d = load()
  const { t } = useLang()
  const QN = 17
  const focusStars = Object.values(d.focus).reduce((a, r) => a + r.stars, 0)
  const cards = [
    {
      key: 'focus',
      title: t('focusJungle'),
      sub: t('focusSub', { n: LEVELS.length }),
      emoji: '🎯',
      critters: ['🐰', '🐦', '🟡'],
      cls: 'home-card focus',
      badge: `★ ${focusStars}/${LEVELS.length * 3}`,
      onClick: onFocus,
    },
    {
      key: 'iq',
      title: t('mindQuest'),
      sub: `${QN} ${t('mindSub')}`,
      emoji: '🧠',
      critters: ['🦉', '🧩', '💡'],
      cls: 'home-card iq',
      badge: d.iq ? `${t('best')} ${d.iq.best}/${d.iq.max}` : t('newTag'),
      onClick: onIQ,
    },
  ]
  return (
    <div className="screen home">
      <TopBar title={d.name ? `${t('hi')} ${d.name}! 👋` : t('pickGame')} onBack={onBack} right={<motion.button className="icon-btn" whileHover={{ scale: 1.15, rotate: 10 }} onClick={onTrophies} aria-label="Trophies">🏆</motion.button>} />
      <motion.p className="home-q" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        {t('whatPlay')}
      </motion.p>
      <div className="home-cards">
        {cards.map((c, i) => (
          <motion.button
            key={c.key}
            className={c.cls}
            initial={{ y: 200, rotate: i ? 15 : -15, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.15 + i * 0.2, type: 'spring', stiffness: 140, damping: 12 }}
            whileHover={{ scale: 1.05, rotate: i ? 2 : -2, y: -8 }}
            whileTap={{ scale: 0.95 }}
            onClick={c.onClick}
          >
            <span className="hc-badge">{c.badge}</span>
            <motion.span className="hc-emoji" animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.5 }}>
              {c.emoji}
            </motion.span>
            <span className="hc-title">{c.title}</span>
            <span className="hc-sub">{c.sub}</span>
            <span className="hc-critters">
              {c.critters.map((cr, k) => (
                <motion.span key={k} animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 0.9, delay: k * 0.2 }}>
                  {cr}
                </motion.span>
              ))}
            </span>
            <span className="hc-play">{t('play')}</span>
          </motion.button>
        ))}
      </div>
      <motion.button className="trophy-link" onClick={onTrophies} whileHover={{ scale: 1.06 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        {t('trophyRoom')}
      </motion.button>
    </div>
  )
}
