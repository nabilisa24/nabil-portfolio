import { Chapter } from '../components/Chapter'
import { ChapterHeader } from '../components/ChapterHeader'
import { QualityCard } from '../components/QualityCard'
import { qualities } from '../data/content'

export function PersonalQualities() {
  return (
    <Chapter id="qualities" tone="cream">
      <ChapterHeader
        label={qualities.label}
        title={qualities.title}
        titleId="qualities-title"
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {qualities.items.map((quality) => (
          <QualityCard key={quality.no} item={quality} />
        ))}
      </div>

      <h3 className="mt-16 flex items-center gap-4 font-serif text-2xl text-forest">
        {qualities.leadership.title}
        <span aria-hidden="true" className="h-px flex-1 bg-forest/15" />
      </h3>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {qualities.leadership.items.map((item) => (
          <QualityCard key={item.title} item={item} />
        ))}
      </div>
    </Chapter>
  )
}
