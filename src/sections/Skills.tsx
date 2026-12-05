import { Accordion } from '../components/Accordion'
import { Chapter } from '../components/Chapter'
import { ChapterHeader } from '../components/ChapterHeader'
import { ValueText } from '../components/ValueText'
import { skills } from '../data/content'

export function Skills() {
  return (
    <Chapter id="skills" tone="cream">
      <ChapterHeader
        label={skills.label}
        title={skills.title}
        intro={skills.intro}
        titleId="skills-title"
      />

      <div className="mt-10">
        {skills.groups.map((group) => (
          <div
            key={group.title}
            className="glass mt-6 p-5 first:mt-0 sm:p-7"
          >
            <h3 className="flex items-center gap-4 border-b border-forest/25 pb-3 font-serif text-2xl text-forest">
              {group.title}
              <span aria-hidden="true" className="h-px flex-1 bg-forest/15" />
            </h3>
            <div>
              {group.items.map((skill) => (
                <Accordion key={skill.name} title={skill.name}>
                  <p className="break-words text-ink/90">
                    <ValueText value={skill.detail} />
                  </p>
                </Accordion>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Chapter>
  )
}
