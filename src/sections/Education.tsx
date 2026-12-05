import { Accordion } from '../components/Accordion'
import { Chapter } from '../components/Chapter'
import { ChapterHeader } from '../components/ChapterHeader'
import { education } from '../data/content'

export function Education() {
  return (
    <Chapter id="education" tone="paper">
      <ChapterHeader
        label={education.label}
        title={education.title}
        intro={education.intro}
        titleId="education-title"
      />

      <div className="mt-10 space-y-3">
        {education.milestones.map((milestone) => (
          <Accordion
            key={milestone.title}
            title={milestone.title}
            meta={milestone.meta}
            surface="glass"
          >
            <ul className="space-y-1.5">
              {milestone.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-forest/40" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </Accordion>
        ))}
      </div>

      <h3 className="mt-14 flex items-center gap-4 font-serif text-2xl text-forest">
        {education.highlights.title}
        <span aria-hidden="true" className="h-px flex-1 bg-forest/15" />
      </h3>
      <div className="mt-4 space-y-3">
        {education.highlights.items.map((highlight) => (
          <Accordion key={highlight.title} title={highlight.title} surface="glass">
            <ul className="space-y-1.5">
              {highlight.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-forest/40" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </Accordion>
        ))}
      </div>
    </Chapter>
  )
}
