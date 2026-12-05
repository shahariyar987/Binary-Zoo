import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import { load, setName } from '../lib/storage'
import { sfx } from '../lib/sound'
import { isMusicOn, setMusicOn } from '../lib/music'
import { useLang } from '../lib/i18n'

const PARADE = ['🐘', '🦒', '🐼', '🦁', '🐵', '🐧', '🦊', '🐢', '🐰', '🐸']
const TITLE = { en: 'Brainy Zoo', bn: 'ব্রেইনি জু' }

export default function Landing({ onStart }: { onStart: () => void }) {
  const [name, setN] = useState(load().name)
  const { t, tx, lang, setLang } = useLang()
  const [music, setMusic] = useState(isMusicOn())
  return (
    <div className="screen landing">
      <button className="landing-lang" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}>
        🌐 {t('langBtn')}
      </button>
      <button
        className="landing-music"
        aria-label="Music"
        onClick={() => {
          setMusicOn(!music)
          setMusic(!music)
        }}
      >
        {music ? '🎵' : '🔇'}
      </button>
      <motion.div className="logo-wrap" initial={{ y: -200 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 10 }}>
        <h1 className="logo">
          {(lang === 'bn' ? tx(TITLE).split(' ') : tx(TITLE).split('')).map((ch, i) => (
            <motion.span
              key={i}
              className={`logo-ch c${i % 6}`}
              animate={{ y: [0, -18, 0], rotate: [0, i % 2 ? 6 : -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.1 }}
            >
              {ch === ' ' ? '\u00a0' : ch}{lang === 'bn' ? '\u00a0' : ''}
            </motion.span>
          ))}
        </h1>
        <motion.p className="tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          {t('tagline')}
        </motion.p>
      </motion.div>

      <div className="mascot-row">
        <motion.div
          className="mascot"
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: [0, -8, 8, 0] }}
          transition={{ scale: { delay: 0.5, type: 'spring' }, rotate: { repeat: Infinity, duration: 2.2 } }}
          onClick={() => sfx.pop()}
        >
          🦉
          <motion.span className="wave" animate={{ rotate: [0, 30, -10, 30, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
            👋
          </motion.span>
        </motion.div>
        <motion.div className="speech" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.1, type: 'spring' }}>
          {t('owlSays').split('\n').map((l, i) => (
            <span key={i}>
              {l}
              <br />
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div className="name-box" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.3 }}>
        <label htmlFor="pname">{t('askName')}</label>
        <input
          id="pname"
          value={name}
          maxLength={20}
          placeholder={t('namePh')}
          onChange={(e) => setN(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setName(name.trim())
              onStart()
            }
          }}
        />
      </motion.div>

      <motion.div initial={{ scale: 0 }} animate={{ scale: [1, 1.08, 1] }} transition={{ scale: { repeat: Infinity, duration: 1.2, delay: 1.5 } }}>
        <Button
          color="pink"
          size="lg"
          onClick={() => {
            setName(name.trim())
            onStart()
          }}
        >
          {t('letsPlay')}
        </Button>
      </motion.div>

      <div className="parade" aria-hidden>
        {PARADE.map((a, i) => (
          <span key={i} className="parade-animal" style={{ animationDelay: `${-i * 2.2}s` }}>
            <span className="hop" style={{ animationDelay: `${i * 0.13}s` }}>
              {a}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
