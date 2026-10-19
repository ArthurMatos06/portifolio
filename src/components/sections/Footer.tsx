import { FaLinkedin } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'

import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 md:flex-row md:px-8">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name} — todos os direitos reservados
        </p>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <SiGithub className="size-4" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <FaLinkedin className="size-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Enviar e-mail"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="font-mono text-xs">arthurmatospessoal01@gmail.com</span>
          </a>
        </div>

        <p className="font-mono hidden text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase md:block">
          construído com react + tailwind + shadcn/ui
        </p>
      </div>
    </footer>
  )
}
