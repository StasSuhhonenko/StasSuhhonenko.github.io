import type { Project } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { Collapsible } from './Collapsible.tsx'
import { ProjectLinks } from './ProjectLinks.tsx'
import { Section } from './Section.tsx'
import { TagList } from './TagList.tsx'

/** Phones: a project block becomes a row under a hairline (the panel itself is flattened in CSS). */
const PHONE_ROW = 'max-sm:flex-none max-sm:border-t max-sm:border-rule max-sm:px-0'

type ProjectsProps = {
  featured: Project[]
  course: Project[]
}

export function Projects({ featured, course }: ProjectsProps) {
  const { labels } = useLanguage()
  const [wide, half, side, ...more] = featured

  return (
    <Section id="projects" ruledOnPhone>
      {wide && (
        <article
          className={`glass flex break-inside-avoid flex-wrap gap-7 p-6 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-3.5 max-sm:py-[18px] print:gap-2.5 ${PHONE_ROW}`}
        >
          <Screenshot
            project={wide}
            className="flex-[1_1_520px] self-start max-sm:flex-none max-sm:self-stretch"
            eager
          />
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5 p-2 max-sm:flex-none max-sm:p-0 print:gap-2.5 print:p-0">
            <ProjectBody project={wide} titleSize="text-[32px]/[1.15]" />
          </div>
        </article>
      )}

      {(half || side) && (
        <div className="flex flex-wrap gap-6 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-0 print:gap-4">
          {half && (
            <article
              className={`glass flex min-w-0 flex-[1_1_520px] break-inside-avoid flex-col gap-3.5 p-6 max-sm:py-[18px] print:gap-2.5 ${PHONE_ROW}`}
            >
              <Screenshot project={half} />
              <ProjectBody project={half} titleSize="text-[28px]/[1.15]" />
            </article>
          )}
          {side && <SideCard project={side} />}
        </div>
      )}

      {more.map((project) => (
        <SideCard key={project.name} project={project} />
      ))}

      {course.length > 0 && (
        <>
          <h3 className="font-display text-brand pt-3 text-base font-semibold tracking-[.14em] uppercase max-sm:sr-only print:pt-1">
            {labels.courseProjects}
          </h3>
          <Collapsible
            showLabel={labels.showCourseProjects(course.length)}
            hideLabel={labels.hideCourseProjects}
            className="flex flex-wrap gap-5 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-0 print:gap-4"
          >
            {course.map((project) => (
              <article
                key={project.name}
                className={`glass flex flex-[1_1_320px] break-inside-avoid flex-col gap-3 p-6 max-sm:gap-2 max-sm:py-[13px] print:gap-1.5 ${PHONE_ROW}`}
              >
                <h4 className="font-display text-heading text-xl font-semibold max-sm:text-[17px] print:text-base">
                  {project.name}
                </h4>
                <p className="text-[15px] print:text-sm">{project.tagline}</p>
                <TagList tags={project.tags} compact />
                <ProjectLinks project={project} className="mt-auto" />
              </article>
            ))}
          </Collapsible>
        </>
      )}
    </Section>
  )
}

function SideCard({ project }: { project: Project }) {
  return (
    <article
      className={`glass flex min-w-0 flex-[1_1_360px] break-inside-avoid flex-col gap-3.5 p-8 max-sm:py-[18px] print:gap-2.5 ${PHONE_ROW}`}
    >
      {!project.pipeline && <Screenshot project={project} />}
      <ProjectBody project={project} titleSize="text-[28px]/[1.15]" />
    </article>
  )
}

function Screenshot({
  project,
  className = '',
  eager = false,
}: {
  project: Project
  className?: string
  eager?: boolean
}) {
  const { labels } = useLanguage()
  if (!project.image) return null

  return (
    <div className={`core min-w-0 p-2.5 max-sm:p-[5px] print:hidden ${className}`}>
      <img
        src={project.image}
        alt={labels.screenshotOf(project.name)}
        width={1280}
        height={720}
        loading={eager ? undefined : 'lazy'}
        className="block aspect-video w-full rounded-[14px_4px_14px_4px] object-cover max-sm:rounded-[10px_3px_10px_3px]"
      />
    </div>
  )
}

/** Phones hide the description, credit and pipeline visually (handoff D9); screen readers still get them. */
function ProjectBody({ project, titleSize }: { project: Project; titleSize: string }) {
  const { labels } = useLanguage()
  const { pipeline } = project

  return (
    <>
      <h3
        className={`font-display text-heading font-bold ${titleSize} max-sm:text-[21px]/[1.2] print:text-xl/tight`}
      >
        {project.name}
      </h3>
      <p className="text-amber font-semibold max-sm:text-[15px]">{project.tagline}</p>
      {project.description && <p className="max-sm:sr-only">{project.description}</p>}
      {project.credit && <p className="text-muted text-sm max-sm:sr-only">{project.credit}</p>}
      {pipeline && (
        <ol
          aria-label={labels.pipeline}
          className="font-display flex flex-col gap-2 text-sm font-medium tracking-[.08em] uppercase max-sm:sr-only print:hidden"
        >
          {pipeline.map((step, index) => (
            <li
              key={step}
              className={`core px-4 py-2.5 ${index === pipeline.length - 1 ? 'text-amber' : ''}`}
            >
              {step}
            </li>
          ))}
        </ol>
      )}
      <TagList tags={project.tags} compact />
      <ProjectLinks project={project} className="mt-auto pt-1.5 print:pt-0" />
    </>
  )
}
