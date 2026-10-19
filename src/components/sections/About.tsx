import { AnimatedNumber } from '@/components/AnimatedNumber'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { profile } from '@/data/profile'

const initials = (profile.firstName[0] + profile.lastName[0]).toUpperCase()

export function About() {
  return (
    <section
      id="sobre"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:px-8 md:py-32"
    >
      <SectionHeading index="01" label="Sobre" title="Quem sou eu" />

      <div className="grid items-center gap-14 md:grid-cols-[1fr_auto] md:gap-20">
        <div>
          {profile.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground [&:not(:first-child)]:mt-4">
                {paragraph}
              </p>
            </Reveal>
          ))}

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {profile.highlights.map((h, i) => (
              <Reveal key={h.label} delay={0.1 + i * 0.08}>
                <div className="relative">
                  <p className="font-display text-4xl font-bold text-foreground md:text-5xl">
                    <AnimatedNumber value={h.value} suffix={h.suffix} />
                  </p>
                  <p className="font-mono mt-2 max-w-[10rem] text-[10px] leading-snug tracking-[0.18em] text-muted-foreground uppercase">
                    {h.label}
                  </p>
                  <span className="absolute -inset-x-2 -bottom-3 h-px bg-gradient-to-r from-primary/40 via-accent/30 to-transparent opacity-40" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Avatar com moldura neon */}
        <Reveal delay={0.15} className="justify-self-center md:justify-self-end">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-primary/40 via-transparent to-accent/40 opacity-70 blur-lg"
            />
            <div className="bg-card relative aspect-[4/5] w-60 overflow-hidden rounded-3xl border border-white/15 p-8 shadow-2xl md:w-72">
              {/* ticks de canto */}
              <span aria-hidden className="absolute top-3 left-3 size-4 border-t-2 border-l-2 border-primary/70" />
              <span aria-hidden className="absolute top-3 right-3 size-4 border-t-2 border-r-2 border-primary/70" />
              <span aria-hidden className="absolute bottom-3 left-3 size-4 border-b-2 border-l-2 border-primary/70" />
              <span aria-hidden className="absolute right-3 bottom-3 size-4 border-r-2 border-b-2 border-primary/70" />

              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-2xl object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4">
                  <span className="text-gradient font-display text-8xl font-bold">
                    {initials}
                  </span>
                  <span className="font-mono max-w-[10rem] text-center text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                    avatar.placeholder — adicione em profile.avatar
                  </span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
