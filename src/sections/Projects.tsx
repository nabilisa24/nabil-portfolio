import { Chapter } from '../components/Chapter'
import { ChapterHeader } from '../components/ChapterHeader'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/content'

export function Projects() {
  return (
    <Chapter id="projects" tone="paper">
      <ChapterHeader
        label={projects.label}
        title={projects.title}
        intro={projects.intro}
        titleId="projects-title"
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {projects.caseStudies.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Chapter>
  )
}
