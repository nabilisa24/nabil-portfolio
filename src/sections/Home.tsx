import { Chapter } from '../components/Chapter'
import { ChapterHeader } from '../components/ChapterHeader'
import { ImageFrame } from '../components/ImageFrame'
import { Leaf } from '../components/Leaf'
import { site } from '../data/content'

export function Home() {
  return (
    <Chapter id="home" tone="paper" className="paper-texture overflow-hidden">
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest/15 pb-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-brown">
            {site.volume}
          </p>
          <p className="font-serif text-sm italic text-forest/70">{site.note}</p>
        </div>

        <div className="mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <ChapterHeader label={site.homeLabel} className="mb-8" />

            <h1 className="font-serif text-[3.6rem] leading-[0.9] tracking-[-0.01em] text-forest sm:text-7xl lg:text-[5.6rem]">
              {site.name.first}
              <em className="block font-light italic text-forest/85">
                {site.name.last}
              </em>
            </h1>

            <p className="mt-7 text-[10px] font-semibold tracking-[0.3em] text-brown">
              {site.subtitle}
            </p>

            <blockquote className="mt-8 border-l border-forest/25 pl-5 font-serif text-2xl italic leading-snug text-forest/85 sm:text-[28px]">
              “{site.quote}”
            </blockquote>

            <p className="mt-6 max-w-md text-sm leading-7 text-ink/75">
              {site.intro}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#story" className="btn btn-primary">
                {site.ctaPrimary}
              </a>
              <a
                href={site.cv}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                {site.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[340px] lg:mx-0">
            <Leaf className="pointer-events-none absolute -right-16 -top-14 h-48 w-48 text-forest/10" />
            <ImageFrame
              image={site.portrait}
              tone="tan"
              arch
              className="aspect-[4/5] border border-forest/15"
            />
          </div>
        </div>
      </div>
    </Chapter>
  )
}
