import { ui, type Project } from '../data/content'
import { Accordion } from './Accordion'
import { ImageFrame } from './ImageFrame'
import { ValueText } from './ValueText'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass flex flex-col overflow-hidden">
      <ImageFrame
        image={project.image}
        tone={project.tone}
        showCaption={false}
        className="aspect-[16/10] border-b border-forest/10"
      />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-brown">
          {project.no} · {project.type}
        </p>
        <h3 className="mt-3 font-serif text-3xl leading-none text-forest">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-ink/75">{project.summary}</p>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 self-start text-[10px] font-semibold uppercase tracking-[0.2em] text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-forest"
          >
            {ui.viewRepo}
            <span aria-hidden="true">↗</span>
          </a>
        )}

        <div className="pt-7">
          <Accordion title={ui.caseStudy}>
            <dl className="space-y-4">
              {project.fields.map((field) => (
                <div key={field.label} className="grid gap-1">
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-brown">
                    {field.label}
                  </dt>
                  <dd>
                    {Array.isArray(field.value) ? (
                      <ul className="space-y-1.5">
                        {field.value.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ) : (
                      <ValueText value={field.value} />
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {project.note && (
              <p className="mt-5 border-l border-forest/20 pl-3 text-[11px] italic leading-5 text-ink/75">
                {project.note}
              </p>
            )}
          </Accordion>
        </div>
      </div>
    </article>
  )
}
