import { useEffect, useRef } from 'react'

const RADIUS = 620 // px — raio do halo

// Spotlight global que acompanha o cursor (desktop).
// Desempenho: o halo é um elemento de tamanho fixo movido apenas com `transform`
// (tratado pelo compositor). Assim o mouse não repinta uma camada de tela inteira
// nem invalida os estilos do documento, e não há re-render do React.
// Sem mouse (touch, reduced-motion) ele fica parado na posição inicial, como antes.
export function Spotlight() {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = glow.current
    if (!fine || reduced || !el) return

    let frame = 0
    let x = 0
    let y = 0

    const onMouseMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        el.style.transform = `translate3d(${x - RADIUS}px, ${y - RADIUS}px, 0)`
      })
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div
        ref={glow}
        className="absolute top-0 left-0 will-change-transform"
        style={{
          width: RADIUS * 2,
          height: RADIUS * 2,
          // Posição inicial: 50% da largura / 35% da altura da viewport
          transform: `translate3d(calc(50vw - ${RADIUS}px), calc(35dvh - ${RADIUS}px), 0)`,
          background: `radial-gradient(${RADIUS}px circle at center, rgba(34,211,238,0.1), transparent 65%)`,
        }}
      />
    </div>
  )
}
