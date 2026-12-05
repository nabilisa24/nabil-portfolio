import type { Quality } from '../data/content'
import { ImageFrame } from './ImageFrame'
import { ValueText } from './ValueText'

export function QualityCard({ item }: { item: Quality }) {
  return (
    <article className="glass flex flex-col overflow-hidden rounded-tr-[3rem]">
      {item.image && (
        <ImageFrame
          image={item.image}
          tone="cream"
          showCaption={false}
          className="aspect-[4/3] border-b border-forest/10"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        {item.no && (
          <p className="font-serif text-3xl leading-none text-forest/60">
            {item.no}
          </p>
        )}
        {item.meta && (
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-brown">
            {item.meta}
          </p>
        )}
        <h3 className="mt-3 font-serif text-2xl leading-tight text-forest">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-ink/75">
          <ValueText value={item.example} />
        </p>
      </div>
    </article>
  )
}
