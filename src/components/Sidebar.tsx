import { useState } from 'react'
import { nav, site, ui, type SectionId } from '../data/content'
import { Leaf } from './Leaf'

interface SidebarProps {
  activeId: SectionId
  progress: number
}

function ReadingProgress({
  activeIndex,
  progress,
}: {
  activeIndex: number
  progress: number
}) {
  const percent = Math.round(progress * 100)

  return (
    <div>
      <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-brown">
        {ui.readingProgress}
      </p>
      <p className="mt-3 font-sans text-xl font-semibold tabular-nums tracking-[0.08em] text-forest">
        {String(activeIndex + 1).padStart(2, '0')}{' '}
        <span className="text-sm font-normal tracking-normal text-forest/80">
          / 07
        </span>
      </p>
      <div
        className="mt-4 h-[3px] w-full bg-tan"
        role="progressbar"
        aria-label={ui.readingProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="h-full bg-forest" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export function Sidebar({ activeId, progress }: SidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeIndex = Math.max(
    0,
    nav.findIndex((item) => item.id === activeId),
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="glass fixed inset-y-0 left-0 z-40 hidden w-[290px] flex-col overflow-y-auto px-8 py-10 md:flex">
        <a href="#home" className="flex items-start gap-3">
          <Leaf className="mt-1 h-9 w-9 shrink-0 text-forest" />
          <span className="font-serif text-[21px] italic leading-[1.1] text-forest">
            {site.brand}
          </span>
        </a>

        <nav aria-label={ui.chapters} className="mt-14 flex flex-col">
          <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.28em] text-brown">
            {ui.contents}
          </p>
          {nav.map((item) => {
            const active = item.id === activeId
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                className={`flex items-center gap-3 border px-3.5 py-2.5 text-[13px] leading-5 transition-colors ${
                  active
                    ? 'border-forest/20 bg-cream text-forest'
                    : 'border-transparent text-ink/80 hover:border-forest/10 hover:bg-cream/50 hover:text-forest'
                }`}
              >
                <span className="text-[9px] font-semibold tabular-nums tracking-[0.14em] text-brown">
                  {item.num}
                </span>
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`ml-auto h-1.5 w-1.5 rounded-full ${
                    active ? 'bg-forest' : 'bg-transparent'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="mt-auto pt-12">
          <div className="border-t border-forest/15 pt-6">
            <ReadingProgress
              activeIndex={activeIndex}
              progress={progress}
            />
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="glass fixed inset-x-0 top-0 z-40 md:hidden">
        <div className="flex h-16 items-center justify-between gap-4 px-5">
          <a href="#home" className="flex items-center gap-2.5">
            <Leaf className="h-7 w-7 text-forest" />
            <span className="font-serif text-lg italic leading-none text-forest">
              {site.brand}
            </span>
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex shrink-0 items-center gap-2 border border-forest/25 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-forest"
          >
            {menuOpen ? ui.close : ui.menu}
            <span aria-hidden="true" className="relative h-3 w-4">
              <span className="absolute left-0 top-0.5 h-px w-4 bg-forest" />
              <span className="absolute bottom-0.5 left-0 h-px w-4 bg-forest" />
            </span>
          </button>
        </div>

        <div
          id="mobile-menu"
          hidden={!menuOpen}
          className="border-t border-forest/10 px-5 pb-6 pt-3"
        >
          <nav aria-label={ui.chapters}>
            {nav.map((item) => {
              const active = item.id === activeId
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'location' : undefined}
                  className={`flex items-center gap-3 border-b border-forest/10 py-3 text-sm ${
                    active ? 'font-semibold text-forest' : 'text-ink/80'
                  }`}
                >
                  <span className="text-[9px] font-semibold tabular-nums tracking-[0.14em] text-brown">
                    {item.num}
                  </span>
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-forest"
                    />
                  )}
                </a>
              )
            })}
          </nav>
          <div className="mt-6">
            <ReadingProgress
              activeIndex={activeIndex}
              progress={progress}
            />
          </div>
        </div>
      </header>
    </>
  )
}
