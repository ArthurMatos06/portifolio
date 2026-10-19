// Preview estilizado do projeto: imagem real ou mock gerado
// por gradiente (determinístico a partir do slug)
const PALETTES: Array<[string, string]> = [
  ['#22d3ee', '#0e7490'],
  ['#8b5cf6', '#5b21b6'],
  ['#38bdf8', '#1d4ed8'],
]

function hash(str: string) {
  let h = 0
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0
  return Math.abs(h)
}

type ProjectPreviewProps = {
  title: string
  slug: string
  preview?: string
  alt?: string
}

export function ProjectPreview({
  title,
  slug,
  preview = '',
  alt = '',
}: ProjectPreviewProps) {
  if (preview) {
    return (
      <img
        src={preview}
        alt={alt || title}
        loading="lazy"
        decoding="async"
        className="h-44 w-full border-b border-white/10 object-cover"
      />
    )
  }

  const [c1, c2] = PALETTES[hash(slug) % PALETTES.length]

  return (
    <div className="relative h-44 overflow-hidden border-b border-white/10">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/3 px-4 py-2.5">
        <span className="size-2 rounded-full bg-red-400/60" />
        <span className="size-2 rounded-full bg-yellow-400/60" />
        <span className="size-2 rounded-full bg-green-400/60" />
        <span className="font-mono ml-3 text-[10px] text-muted-foreground/70">
          localhost — preview
        </span>
      </div>
      <div
        className="relative grid h-[calc(100%-40px)] place-items-center"
        style={{
          background: `linear-gradient(135deg, ${c1}21, ${c2}45 55%, rgba(5,5,5,0.2))`,
        }}
      >
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="relative px-6 text-center">
          <p className="font-display text-xl font-bold text-white/90 md:text-2xl">
            {title}
          </p>
          <p className="font-mono mt-2 text-[10px] tracking-[0.3em] text-white/50 uppercase">
            [ preview ]
          </p>
        </div>
      </div>
    </div>
  )
}
