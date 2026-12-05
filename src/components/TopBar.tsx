import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { isMuted, setMuted, sfx } from '../lib/sound'
import { isMusicOn, setMusicOn } from '../lib/music'
import { useLang } from '../lib/i18n'

export default function TopBar({ title, onBack, right }: { title?: string; onBack?: () => void; right?: ReactNode }) {
  const [m, setM] = useState(isMuted())
  const [music, setMusic] = useState(isMusicOn())
  const { lang, setLang, t } = useLang()
  return (
    <div className="topbar">
      {onBack ? (
        <motion.button
          className="icon-btn"
          whileHover={{ scale: 1.1, rotate: -8 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            sfx.tap()
            onBack()
          }}
          aria-label={t('back')}
        >
          ⬅️
        </motion.button>
      ) : (
        <span className="icon-btn ghost" />
      )}
      <motion.h2 className="topbar-title" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} key={title}>
        {title}
      </motion.h2>
      <div className="topbar-right">
        {right}
        <motion.button className="icon-btn lang-btn" whileTap={{ scale: 0.85 }} onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label="Language">
          {t('langBtn')}
        </motion.button>
        <motion.button
          className="icon-btn"
          whileTap={{ scale: 0.85 }}
          onClick={() => {
            setMusicOn(!music)
            setMusic(!music)
          }}
          aria-label="Music"
        >
          {music ? '🎵' : '🎶'}
          {!music && <span className="strike" />}
        </motion.button>
        <motion.button
          className="icon-btn"
          whileTap={{ scale: 0.85 }}
          onClick={() => {
            setMuted(!m)
            setM(!m)
          }}
          aria-label="Sound"
        >
          {m ? '🔇' : '🔊'}
        </motion.button>
      </div>
    </div>
  )
}
