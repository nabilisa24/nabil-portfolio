interface ChapterHeaderProps {
  label: string
  title?: string
  intro?: string
  titleId?: string
  inverted?: boolean
  className?: string
}

export function ChapterHeader({
  label,
  title,
  intro,
  titleId,
  inverted = false,
  className = '',
}: ChapterHeaderProps) {
  return (
    <header className={className}>
      <p
        className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] ${
          inverted ? 'text-paper/70' : 'text-brown'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-8 ${inverted ? 'bg-paper/50' : 'bg-brown/60'}`}
        />
        {label}
      </p>
      {title && (
        <h2
          id={titleId}
          className={`mt-5 font-serif text-4xl leading-[1.02] sm:text-5xl ${
            inverted ? 'text-paper' : 'text-forest'
          }`}
        >
          {title}
        </h2>
      )}
      {intro && (
        <p
          className={`mt-6 max-w-2xl text-sm leading-7 ${
            inverted ? 'text-paper/75' : 'text-ink/75'
          }`}
        >
          {intro}
        </p>
      )}
    </header>
  )
}
