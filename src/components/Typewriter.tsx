import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// Efeito de digitação alternando entre funções
export function Typewriter({ roles }: { roles: string[] }) {
  const reduced = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return

    const current = roles[roleIndex % roles.length]
    let timer: number

    if (!deleting && text === current) {
      timer = window.setTimeout(() => setDeleting(true), 1900)
    } else if (deleting && text === '') {
      timer = window.setTimeout(() => {
        setDeleting(false)
        setRoleIndex((i) => (i + 1) % roles.length)
      }, 350)
    } else {
      timer = window.setTimeout(
        () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? 38 : 85
      )
    }
    return () => clearTimeout(timer)
  }, [text, deleting, roleIndex, roles, reduced])

  if (reduced) return <span>{roles[0]}</span>

  return (
    <span>
      <span aria-live="polite">{text}</span>
      <span
        aria-hidden
        className="animate-caret ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.15em] bg-primary"
      />
    </span>
  )
}
