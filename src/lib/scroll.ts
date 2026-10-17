import type Lenis from 'lenis'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

// Scroll suave para âncoras — usa Lenis quando disponível
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -72, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
