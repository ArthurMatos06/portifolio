import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'

// Scroll suave (Lenis) — desativado com prefers-reduced-motion
export function LenisProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
    window.__lenis = lenis

    let frameId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }
    frameId = requestAnimationFrame(raf)

    // Pausa o loop quando a aba fica oculta — economiza CPU em background
    const onVisibility = () => {
      if (document.hidden && frameId) {
        cancelAnimationFrame(frameId)
        frameId = 0
      } else if (!document.hidden && !frameId) {
        frameId = requestAnimationFrame(raf)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      cancelAnimationFrame(frameId)
      window.__lenis = undefined
      lenis.destroy()
    }
  }, [reducedMotion])

  return <>{children}</>
}
