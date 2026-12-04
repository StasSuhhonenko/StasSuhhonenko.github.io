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

      <h3 className="text-heading mt-10 font-semibold">{labels.courseProjects}</h3>
      <ul className="divide-divider mt-2 divide-y">
        {course.map((project) => (
          <li key={project.name} className="break-inside-avoid py-4 last:pb-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h4 className="text-strong font-semibold">{project.name}</h4>
                <p className="text-prose mt-1 text-sm/6">{project.tagline}</p>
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
 *
 * `break-inside-avoid` keeps a card on one printed page instead of splitting
 * it across two. The screenshot is left out in print to save space.
 */
function FeaturedCard({ project }: { project: Project }) {
  const { labels } = useLanguage()

  return (
    <article className="bg-inset ring-line border-line break-inside-avoid overflow-hidden rounded-xl ring-1 print:border print:ring-0">
      {project.image && (
        <img
          src={project.image}
          alt={labels.screenshotOf(project.name)}
          loading="lazy"
          className="border-line aspect-video w-full border-b object-cover print:hidden"
        />
      )}
      <div className="p-5 sm:p-6 print:p-4">
        <h4 className="text-heading text-lg font-semibold">{project.name}</h4>
        <p className="text-strong mt-1 font-medium">{project.tagline}</p>
        {project.description && (
          <p className="text-prose mt-3 text-base/7">{project.description}</p>
        )}
        {project.credit && <p className="text-muted mt-3 text-sm italic">{project.credit}</p>}
        <TagList tags={project.tags} className="mt-4" />
        <ProjectLinks project={project} className="mt-5" />
      </div>
    </article>
  )
}
