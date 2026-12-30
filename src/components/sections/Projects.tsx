import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SiGithub } from 'react-icons/si'

import { ProjectPreview } from '@/components/ProjectPreview'
import { SectionHeading } from '@/components/SectionHeading'
import { TiltCard } from '@/components/TiltCard'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { projectCategories, projects } from '@/data/projects'
import { EASE } from '@/lib/anim'
import { cn } from '@/lib/utils'

export function Projects() {
  const [filter, setFilter] = useState('Todos')
  const visible = filter === 'Todos' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section
      id="projetos"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:px-8 md:py-32"
    >
      <SectionHeading
        index="03"
        label="Projetos"
        title="Coisas que já construí"
        description="Uma seleção de projetos reais e estudos — clique e explore o código."
      />

      {/* Filtro por categoria */}
      <div
        role="tablist"
        aria-label="Filtrar projetos por categoria"
        className="mb-10 flex flex-wrap gap-2"
      >
        {projectCategories.map((cat) => {
          const active = filter === cat
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat)}
              className={cn(
                'relative rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors',
                active
                  ? 'border-primary/50 text-primary'
                  : 'border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground'
              )}
            >
              {active && (
                <motion.span
                  layoutId="project-filter"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-primary/10 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.4)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          )
        })}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.article
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
              className="h-full"
            >
              <TiltCard className="h-full">
                <Card className="group/card flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-primary/30">
                  <ProjectPreview
                    title={p.title}
                    slug={p.slug}
                    preview={p.preview}
                    alt={`Preview do projeto ${p.title}`}
                  />

                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                        {p.category}
                      </p>
                      <span className="text-muted-foreground/60 transition-colors group-hover/card:text-primary">
                        <SiGithub className="size-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {p.title}
                    </h3>

                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/3 px-2 py-1 font-mono text-[10px] text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex gap-3">
                      {p.demo && (
                        <Button asChild size="sm" variant="glow" className="flex-1">
                          <a href={p.demo} target="_blank" rel="noreferrer">
                            Demo
                            <ExternalLink aria-hidden="true" />
                          </a>
                        </Button>
                      )}
                      <Button asChild size="sm" variant="outline" className="flex-1">
                        <a
                          href={p.repo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Ver código do projeto ${p.title}`}
                        >
                          <SiGithub className="size-4" aria-hidden="true" />
                          Código
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              </TiltCard>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
