// Fundo fixo: grid com máscara radial + orbs de luz + vignette + noise
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid mask-fade absolute inset-0" />
      <div className="orb animate-drift-1 -top-40 left-[8%] size-[480px] bg-cyan-500/25" />
      <div className="orb animate-drift-2 top-[28%] -right-44 size-[540px] bg-violet-600/25" />
      <div className="orb animate-drift-3 -bottom-32 left-[28%] size-[440px] bg-sky-500/15" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(5,5,5,0)_0%,rgba(5,5,5,0.55)_100%)]" />
      <div className="noise absolute inset-0 opacity-[0.04]" />
    </div>
  )
}
