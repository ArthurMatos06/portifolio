import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

import { EASE } from '@/lib/anim'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  blur?: boolean
}

// Revelação ao rolar: fade + slide + blur, executada uma única vez
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  blur = true,
}: RevealProps) {
  const reduced = useReducedMotion()

  if (reduced) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: blur ? 'blur(8px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
