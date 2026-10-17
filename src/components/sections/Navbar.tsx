import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { profile } from '@/data/profile'
import { EASE } from '@/lib/anim'
import { scrollToId } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const links = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'skills', label: 'Skills' },
  { id: 'contato', label: 'Contato' },
]

function SocialButton({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
        >
          {children}
        </a>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  const go = (id: string) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), 80)
  }

  return (
    <motion.header
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <button
          type="button"
          onClick={() => scrollToId('inicio')}
          aria-label="Voltar ao início"
          className="font-mono text-sm tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <span className="text-primary">&lt;</span>
          {profile.tag.slice(1, -1)}
          <span className="text-primary"> /&gt;</span>
        </button>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 md:flex"
        >
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => go(link.id)}
              className={cn(
                'rounded-md px-3 py-2 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase transition-colors',
                'hover:bg-white/5 hover:text-foreground'
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialButton href={profile.github} label="GitHub">
            <SiGithub className="size-4" aria-hidden="true" />
          </SocialButton>
          <SocialButton href={profile.linkedin} label="LinkedIn">
            <FaLinkedin className="size-4" aria-hidden="true" />
          </SocialButton>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/95 backdrop-blur-xl">
              <SheetHeader>
                <SheetTitle className="font-mono text-sm">
                  <span className="text-primary">&lt;</span>
                  {profile.tag.slice(1, -1)}
                  <span className="text-primary"> /&gt;</span>
                </SheetTitle>
              </SheetHeader>

              <nav aria-label="Menu mobile" className="flex flex-col gap-1 p-4">
                {links.map((link, i) => (
                  <SheetClose asChild key={link.id}>
                    <button
                      type="button"
                      onClick={() => go(link.id)}
                      className="group flex items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-white/5"
                    >
                      <span className="font-mono text-[10px] text-primary">
                        0{i + 1}
                      </span>
                      <span className="font-display text-lg text-foreground transition-colors group-hover:text-primary">
                        {link.label}
                      </span>
                    </button>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto border-t border-white/5 p-4">
                <p className="font-mono mb-4 flex max-w-full items-center gap-2 text-[9px] leading-relaxed tracking-[0.12em] text-muted-foreground uppercase break-words sm:text-[10px] sm:tracking-[0.25em]">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  {profile.status}
                </p>
                <div className="flex items-center gap-3">
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <a href={profile.github} target="_blank" rel="noreferrer">
                      <SiGithub className="size-4" aria-hidden="true" /> GitHub
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      <FaLinkedin className="size-4" aria-hidden="true" /> LinkedIn
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}
