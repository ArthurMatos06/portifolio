import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'

import { cn } from '@/lib/utils'

type TiltCardProps = {
  children: ReactNode
  className?: string
  spotColor?: string
  maxTilt?: number
}

// Inclinação 3D (tilt) + spotlight que segue o mouse — só desktop
export function TiltCard({
  children,
  className,
  spotColor = 'rgba(34, 211, 238, 0.12)',
  maxTilt = 7,
}: TiltCardProps) {
  const reduced = useReducedMotion()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 160,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 160,
    damping: 20,
  })

  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

  if (reduced || !fine) return <div className={className}>{children}</div>

  function onMouseMove(e: ReactMouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  function onMouseLeave() {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn('group relative', className)}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.015 }}
      transition={{ scale: { duration: 0.25 } }}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage:
            'radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), var(--spot, transparent) 0%, transparent 65%)',
          ['--spot' as string]: spotColor,
        }}
      />
    </motion.div>
  )
}
