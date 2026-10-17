import { Marquee } from '@/components/Marquee'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { backendSkills, frontendSkills, skillGroups, toolSkills } from '@/data/skills'
import type { Skill } from '@/data/skills'

function MarqueeRow({ skills, reverse }: { skills: Skill[]; reverse?: boolean }) {
  return (
    <Marquee reverse={reverse} speed={reverse ? 42 : 34}>
      {skills.map((s) => (
        <div
          key={s.name}
          className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          <s.icon className="text-base" aria-hidden="true" />
          {s.name}
        </div>
      ))}
    </Marquee>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          index="02"
          label="Skills"
          title="Stack & ferramentas"
          description="Tecnologias que uso no dia a dia para tirar ideias do papel — do design ao deploy."
        />
      </div>

      {/* Marquee duplo em direções opostas */}
      <div className="relative space-y-4">
        <Reveal blur={false} y={12}>
          <MarqueeRow skills={frontendSkills} />
        </Reveal>
        <Reveal blur={false} y={12} delay={0.08}>
          <MarqueeRow skills={[...backendSkills, ...toolSkills]} reverse />
        </Reveal>
      </div>

      {/* Grupos em cards */}
      <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-4 md:grid-cols-3 md:px-8">
        {skillGroups.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.08}>
            <Card className="h-full backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-mono text-[11px] font-medium tracking-[0.25em] text-primary uppercase">
                  {'//'} {group.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 pb-6">
                {group.skills.map((s) => (
                  <Badge
                    key={s.name}
                    variant="secondary"
                    className="gap-1.5 px-3 py-1.5 font-normal text-foreground/90"
                  >
                    <s.icon className="text-primary/80" aria-hidden="true" />
                    {s.name}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
