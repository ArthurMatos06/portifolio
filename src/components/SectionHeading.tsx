import { Reveal } from '@/components/Reveal'

type SectionHeadingProps = {
  index: string
  label: string
  title: string
  description?: string
}

// Cabeçalho de seção com HUD mono: // 01 — SOBRE
export function SectionHeading({
  index,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase md:text-xs">
          <span className="text-muted-foreground">//</span> {index} — {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <div className="hud-line mt-6 w-24" />
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
