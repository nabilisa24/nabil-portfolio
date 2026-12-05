import { useId, useState, type ReactNode } from 'react'

interface AccordionProps {
  title: string
  meta?: string
  children: ReactNode
  defaultOpen?: boolean
  surface?: 'plain' | 'glass'
}

export function Accordion({
  title,
  meta,
  children,
  defaultOpen = false,
  surface = 'plain',
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const panelId = `${id}-panel`
  const buttonId = `${id}-button`

  return (
    <div className={surface === 'glass' ? 'glass px-5' : 'border-t border-forest/15'}>
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full items-center justify-between gap-6 py-5 text-left"
        >
          <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-serif text-xl leading-tight text-forest transition-colors group-hover:text-forest/70 sm:text-2xl">
              {title}
            </span>
            {meta && (
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-brown">
                {meta}
              </span>
            )}
          </span>
          <span
            aria-hidden="true"
            className="relative h-4 w-4 shrink-0 text-forest"
          >
            <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
            <span
              className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-300 ${
                open ? 'scale-y-0' : ''
              }`}
            />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pr-8 text-sm leading-7 text-ink/80">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
