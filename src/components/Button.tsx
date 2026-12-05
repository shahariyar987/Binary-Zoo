import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { sfx } from '../lib/sound'

type Props = {
  children: ReactNode
  onClick?: () => void
  color?: 'pink' | 'blue' | 'green' | 'orange' | 'purple' | 'yellow'
  size?: 'md' | 'lg'
  disabled?: boolean
  className?: string
}

export default function Button({ children, onClick, color = 'pink', size = 'md', disabled, className = '' }: Props) {
  return (
    <motion.button
      className={`btn btn-${color} btn-${size} ${className}`}
      whileHover={{ scale: disabled ? 1 : 1.07, rotate: disabled ? 0 : -1.5 }}
      whileTap={{ scale: 0.92 }}
      disabled={disabled}
      onClick={() => {
        sfx.pop()
        onClick?.()
      }}
    >
      {children}
    </motion.button>
  )
}
