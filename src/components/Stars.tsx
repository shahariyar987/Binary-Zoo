import { motion } from 'framer-motion'

export default function Stars({ count, max = 3, size = 28, animate = false }: { count: number; max?: number; size?: number; animate?: boolean }) {
  return (
    <div className="stars" style={{ fontSize: size }}>
      {Array.from({ length: max }, (_, i) => (
        <motion.span
          key={i}
          className={i < count ? 'star on' : 'star off'}
          initial={animate ? { scale: 0, rotate: -180 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: animate ? 0.4 + i * 0.35 : 0, type: 'spring', stiffness: 260, damping: 12 }}
        >
          ★
        </motion.span>
      ))}
    </div>
  )
}
