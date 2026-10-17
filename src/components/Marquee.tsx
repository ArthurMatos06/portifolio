import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type MarqueeProps = {
  children: ReactNode
  reverse?: boolean
  speed?: number
  className?: string
}

// Marquee infinito — duplica o conteúdo para um loop sem costura
export function Marquee({
  children,
  reverse = false,
  speed = 36,
  className,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        'group overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]',
        className
      )}
    >
      <div
        className={cn(
          'flex w-max items-center gap-3 group-hover:[animation-play-state:paused]',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        )}
        style={{ animationDuration: `${speed}s` }}
      >
        <MarqueeChunk>{children}</MarqueeChunk>
        <MarqueeChunk>{children}</MarqueeChunk>
      </div>
    </div>
  )
}

function MarqueeChunk({ children }: { children: ReactNode }) {
  return <div className="flex shrink-0 items-center gap-3">{children}</div>
}
