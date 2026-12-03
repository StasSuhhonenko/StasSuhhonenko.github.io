import type { Project } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { ProjectLinks } from './ProjectLinks.tsx'
import { Section } from './Section.tsx'
import { TagList } from './TagList.tsx'

type ProjectsProps = {
  featured: Project[]
  course: Project[]
}

/** Featured projects as large cards, then course projects as a compact list. */
export function Projects({ featured, course }: ProjectsProps) {
  const { labels } = useLanguage()

  return (
    <Section id="projects" title={labels.sections.projects}>
      <div className="space-y-6">
        {featured.map((project) => (
          <FeaturedCard key={project.name} project={project} />
        ))}
      </div>

      <h3 className="mt-10 font-semibold text-slate-900">{labels.courseProjects}</h3>
      <ul className="mt-2 divide-y divide-slate-100">
        {course.map((project) => (
          <li key={project.name} className="py-4 last:pb-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h4 className="font-semibold text-slate-800">{project.name}</h4>
                <p className="mt-1 text-sm/6 text-slate-600">{project.tagline}</p>
              </div>
              <ProjectLinks project={project} />
            </div>
            <TagList tags={project.tags} className="mt-3" />
          </li>
        ))}
      </ul>
    </Section>
  )
}

/**
 * A large card. The screenshot is optional: without one the card starts with
 * the title, so it looks finished before the screenshots exist.
 */
function FeaturedCard({ project }: { project: Project }) {
  const { labels } = useLanguage()

  return (
    <article className="overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200">
      {project.image && (
        <img
          src={project.image}
          alt={labels.screenshotOf(project.name)}
          loading="lazy"
          className="aspect-video w-full border-b border-slate-200 object-cover"
        />
      )}
      <div className="p-5 sm:p-6">
        <h4 className="text-lg font-semibold text-slate-900">{project.name}</h4>
        <p className="mt-1 font-medium text-slate-800">{project.tagline}</p>
        {project.description && (
          <p className="mt-3 text-base/7 text-slate-600">{project.description}</p>
        )}
        {project.credit && <p className="mt-3 text-sm text-slate-500 italic">{project.credit}</p>}
        <TagList tags={project.tags} className="mt-4" />
        <ProjectLinks project={project} className="mt-5" />
      </div>
    </article>
  )
}
