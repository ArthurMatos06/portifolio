import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

import { EASE } from '@/lib/anim'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

// Revelação ao rolar: fade + slide, executada uma única vez.
// Performance: anima apenas opacity e transform (composição por GPU),
// sem filter/blur que força repaint a cada frame.
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: RevealProps) {
  const reduced = useReducedMotion()

  if (reduced) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
