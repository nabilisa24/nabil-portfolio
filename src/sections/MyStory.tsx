import { Chapter } from '../components/Chapter'
import { ChapterHeader } from '../components/ChapterHeader'
import { ImageFrame } from '../components/ImageFrame'
import { ValueText } from '../components/ValueText'
import { story } from '../data/content'

export function MyStory() {
  return (
    <Chapter id="story" tone="cream">
      <ChapterHeader
        label={story.label}
        title={story.title}
        titleId="story-title"
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <ImageFrame
          image={story.photo}
          tone="tan"
          className="aspect-[4/5] w-full max-w-[360px] border border-forest/15"
        />

        <div>
          <p className="text-base leading-8 text-ink/80">{story.intro}</p>

          <dl className="mt-8 grid gap-4 lg:grid-cols-2">
            {story.details.map((detail, index) => (
              <div
                key={detail.label}
                className={`glass p-5 ${
                  index === story.details.length - 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <dt className="text-[9px] font-semibold uppercase tracking-[0.22em] text-brown">
                  {detail.label}
                </dt>
                <dd className="mt-2 text-sm leading-6 text-ink">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="underline decoration-forest/25 underline-offset-4 hover:decoration-forest"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <ValueText value={detail.value} />
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Chapter>
  )
}
