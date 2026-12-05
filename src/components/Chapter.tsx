import type { ReactNode } from 'react'

interface ChapterProps {
  id: string
  tone?: 'paper' | 'cream' | 'forest'
  className?: string
  children: ReactNode
}

const tones = {
  paper: 'bg-paper border-forest/10',
  cream: 'bg-cream border-forest/10',
  forest: 'bg-forest border-paper/15 text-paper',
}

export function Chapter({
  id,
  tone = 'paper',
  className = '',
  children,
}: ChapterProps) {
  const onForest = tone === 'forest'

  return (
    <section
      id={id}
      className={`relative scroll-mt-16 border-b px-5 py-16 sm:px-8 sm:py-20 md:scroll-mt-0 md:px-12 md:py-24 lg:px-20 ${tones[tone]} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute -left-28 top-16 h-72 w-72 rounded-full blur-3xl ${
            onForest ? 'bg-sage/20' : 'bg-sage/40'
          }`}
        />
        <div
          className={`absolute -right-24 bottom-4 h-80 w-80 rounded-full blur-3xl ${
            onForest ? 'bg-tan/20' : 'bg-tan/50'
          }`}
        />
        <div
          className={`absolute left-1/3 top-1/3 h-64 w-64 rounded-full blur-3xl ${
            onForest ? 'bg-sage/10' : 'bg-sage/25'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[920px]">
        {children}
      </div>
    </section>
  )
}
