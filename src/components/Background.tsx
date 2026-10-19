// Fundo fixo: grid com máscara radial + orbs de luz + vignette + noise
// Performance: orbs usam gradiente radial (em vez de filter: blur), que é
// muito mais barato para a GPU compor a cada frame da animação.
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid mask-fade absolute inset-0" />
      <div
        className="orb animate-drift-1 -top-40 left-[8%] size-[480px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 60%)',
        }}
      />
      <div
        className="orb animate-drift-2 top-[28%] -right-44 size-[540px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.32) 0%, transparent 60%)',
        }}
      />
      <div
        className="orb animate-drift-3 -bottom-32 left-[28%] size-[440px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 60%)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(5,5,5,0)_0%,rgba(5,5,5,0.55)_100%)]" />
      <div className="noise absolute inset-0 opacity-4" />
    </div>
  )
}
