import { useState, type SubmitEvent } from 'react'
import { Mail, Send } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'
import emailjs from '@emailjs/browser'

import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { profile } from '@/data/profile'

// Credenciais do EmailJS — vêm do .env na raiz do projeto
// (VITE_EMAILJS_SERVICE_ID / VITE_EMAILJS_TEMPLATE_ID / VITE_EMAILJS_PUBLIC_KEY)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  // Envia o formulário via EmailJS — o sendForm lê os campos (name) direto do <form>
  function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, e.currentTarget, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      .then(() => {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      })
      .catch(() => setStatus('error'))
  }

  return (
    <section id="contato" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="04"
        label="Contato"
        title="Vamos construir algo incrível?"
        description="Fale comigo para projetos, oportunidades ou só para trocar uma ideia sobre código e design."
      />

      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <p className="font-mono flex items-center gap-2 text-xs tracking-[0.25em] text-muted-foreground uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Se você tem um projeto em mente, quer montar um time ou precisa de
              alguém obcecado por detalhes no seu produto — minha caixa de
              entrada está sempre aberta.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="glow" size="lg">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="size-4" aria-hidden="true" />
                  Enviar e-mail
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <SiGithub className="size-4 text-primary" aria-hidden="true" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <FaLinkedin className="size-4 text-primary" aria-hidden="true" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="font-mono mt-8 text-[11px] tracking-[0.2em] text-muted-foreground/70 uppercase">
              // resposta em até 24h
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <Card className="backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={onSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-name">Nome</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      required
                      placeholder="Seu nome"
                      value={form.name}
                      onChange={
                        (e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-email">E-mail</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="seu@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-message">Mensagem</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Conte sobre o seu projeto..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <Button
                  type="submit"
                  variant="glow"
                  size="lg"
                  className="w-full"
                  disabled={status === 'sending'}
                >
                  <Send className="size-4" aria-hidden="true" />
                  {status === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
                </Button>

                {status === 'sent' && (
                  <p className="font-mono text-center text-[10px] tracking-[0.2em] text-emerald-400 uppercase">
                    ✓ mensagem enviada! respondo em até 24h
                  </p>
                )}
                {status === 'error' && (
                  <p className="font-mono text-center text-[10px] tracking-[0.2em] text-red-400 uppercase">
                    não consegui enviar — tente novamente
                  </p>
                )}

                <p className="font-mono text-center text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase">
                  sem back-end — enviado direto para minha caixa de entrada
                </p>
              </form>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
