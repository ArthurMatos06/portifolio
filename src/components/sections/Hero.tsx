import type { MouseEvent as ReactMouseEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowRight, ChevronDown, Mail } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Typewriter } from '@/components/Typewriter'
import { profile } from '@/data/profile'
import { EASE } from '@/lib/anim'
import { scrollToId } from '@/lib/scroll'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE },
  },
}

export function Hero() {
  const reduced = useReducedMotion()

  // Spotlight que acompanha o cursor — apenas desktop sem reduced-motion
  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  const showSpotlight = fine && !reduced
  const mx = useMotionValue(-800)
  const my = useMotionValue(-800)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${sx}px ${sy}px, rgba(34,211,238,0.1), transparent 65%)`

  function onMove(e: ReactMouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - rect.left)
    my.set(e.clientY - rect.top)
  }

  return (
    <motion.section
      id="inicio"
      onMouseMove={showSpotlight ? onMove : undefined}
      variants={container}
      initial={reduced ? false : 'hidden'}
      animate="show"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-14 text-center md:px-8 md:pb-20"
    >
      {showSpotlight && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
      )}

      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <motion.div variants={item}>
          <Badge
            variant="outline"
            className="max-w-full gap-2 rounded-full border-primary/30 bg-primary/5 py-1.5 px-3 font-mono text-[10px] tracking-[0.14em] text-primary uppercase whitespace-normal shadow-[0_0_24px_rgba(34,211,238,0.15)] sm:px-4 sm:text-[11px] sm:tracking-[0.2em]"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </Badge>
        </motion.div>

        <motion.p
          variants={item}
          className="font-mono mt-10 text-xs tracking-[0.35em] text-muted-foreground uppercase md:text-sm"
        >
          // olá, eu sou
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display mt-3 text-5xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="text-gradient">{profile.firstName} {profile.lastName}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="font-mono mt-6 flex min-h-8 items-center text-sm text-muted-foreground sm:text-base md:text-xl"
        >
          <span aria-hidden className="mr-2 font-bold text-primary">&gt;</span>
          <Typewriter roles={profile.roles} />
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {profile.headline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <Button
            variant="glow"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => scrollToId('projetos')}
          >
            Ver projetos
            <ArrowRight className="transition-transform" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => scrollToId('contato')}
          >
            <Mail className="size-4 text-primary" aria-hidden="true" />
            Falar comigo
          </Button>
        </motion.div>

        <motion.p
          variants={item}
          className="font-mono mt-10 max-w-full px-2 text-[9px] tracking-[0.14em] text-muted-foreground/70 uppercase break-words sm:text-[10px] sm:tracking-[0.3em]"
        >
          {profile.status}
        </motion.p>
      </div>

      {/* Indicador de scroll — apenas desktop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-hidden
      >
        <span className="font-mono text-[9px] tracking-[0.4em] text-muted-foreground/60 uppercase">
          scroll
        </span>
        <ChevronDown className="animate-float-y size-4 text-primary/80" />
      </motion.div>
    </motion.section>
  )
}
