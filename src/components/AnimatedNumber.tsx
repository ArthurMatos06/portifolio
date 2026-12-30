import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

import { EASE } from '@/lib/anim'

type AnimatedNumberProps = {
  value: number
  prefix?: string
  suffix?: string
  className?: string
}

function formatNumber(n: number, prefix: string, suffix: string) {
  return `${prefix}${n.toLocaleString('pt-BR')}${suffix}`
}

// Contador animado — dispara quando entra na tela
export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  className,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduced) {
      ref.current.textContent = formatNumber(value, prefix, suffix)
      return
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = formatNumber(Math.round(v), prefix, suffix)
      },
    })
    return () => controls.stop()
  }, [inView, value, prefix, suffix, reduced])

  return (
    <span ref={ref} className={className}>
      {formatNumber(0, prefix, suffix)}
    </span>
  )
}
