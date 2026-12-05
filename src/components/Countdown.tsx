import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { sfx } from '../lib/sound'
import { useLang } from '../lib/i18n'

/** Big 3-2-1-GO overlay. */
export default function Countdown({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(3)
  const { t } = useLang()
  useEffect(() => {
    if (n === 0) sfx.go()
    else sfx.tick()
    const id = setTimeout(() => (n === 0 ? onDone() : setN(n - 1)), n === 0 ? 600 : 750)
    return () => clearTimeout(id)
  }, [n, onDone])
  return (
    <div className="overlay countdown">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={n}
          className="count-num"
          initial={{ scale: 0, rotate: -90, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 2.5, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          {n === 0 ? t('go') : n}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
