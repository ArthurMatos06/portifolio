import { useEffect, useRef } from 'react'

// Spotlight global de página inteira que acompanha o cursor (desktop).
// Alto desempenho: a posição é gravada em variáveis CSS via requestAnimationFrame,
// sem re-render do React e sem computar gradiente a cada frame em JS.
export function Spotlight() {
  const raf = useRef(0)
  const skip = useRef(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const root = document.documentElement

    function update(e: MouseEvent) {
      if (skip.current) return
      skip.current = true
      raf.current = requestAnimationFrame(() => {
        root.style.setProperty('--spotlight-x', `${e.clientX}px`)
        root.style.setProperty('--spotlight-y', `${e.clientY}px`)
        skip.current = false
      })
    }

    window.addEventListener('mousemove', update, { passive: true })

    return () => {
      window.removeEventListener('mousemove', update)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{
        background:
          'radial-gradient(620px circle at var(--spotlight-x, 50%) var(--spotlight-y, 35%), rgba(34,211,238,0.1), transparent 65%)',
        willChange: 'background',
      }}
    />
  )
}
