import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

import { EASE } from '@/lib/anim'

type AnimatedNumberProps = {
  value: number
  prefix?: string
  suffix?: string
  className?: string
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

  const format = (n: number) => `${prefix}${n.toLocaleString('pt-BR')}${suffix}`

  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduced) {
      ref.current.textContent = format(value)
      return
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = format(Math.round(v))
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduced])

  return (
    <span ref={ref} className={className}>
      {format(0)}
    </span>
  )
}
