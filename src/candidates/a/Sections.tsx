import type { Project } from '../../data/types.ts'
import { formatPeriod, formatYearMonth } from '../../lib/dates.ts'
import { Collapsible } from './Collapsible.tsx'
import { ProjectLinks } from './ProjectLinks.tsx'
import { Section } from './Section.tsx'
import { useStarfield } from './useStarfield.ts'

export function About() {
  const { resume } = useStarfield()
  const [lead, ...rest] = resume.about

  return (
    <Section id="about">
      <div className="glass flex flex-col gap-[18px] px-10 py-9">
        <p className="text-heading text-[22px]/[1.5] font-medium">{lead}</p>
        <div className="flex flex-wrap gap-x-10 gap-y-[18px]">
          {rest.map((paragraph) => (
            <p key={paragraph} className="flex-[1_1_420px]">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}

const SKILL_BASIS = [520, 260, 260, 620, 360]

export function Skills() {
  const { resume } = useStarfield()

  return (
    <Section id="skills">
      <div className="flex flex-wrap gap-5">
        {resume.skills.map((group, index) => (
          <div
            key={group.name}
            className="glass flex flex-col gap-4 p-7"
            style={{ flex: `1 1 ${SKILL_BASIS[index] ?? 260}px` }}
          >
            <h3 className="font-display text-brand text-base font-semibold tracking-[.1em] uppercase">
              {group.name}
            </h3>
            <Chips tags={group.skills} />
          </div>
        ))}
      </div>
    </Section>
  )
}

function Chips({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="chip">
          {tag}
        </li>
      ))}
    </ul>
  )
}

export function Projects() {
  const { resume, labels, sf } = useStarfield()
  const [wide, half, side, ...more] = resume.projects.featured
  const { course } = resume.projects

  return (
    <Section id="projects">
      {wide && (
        <article className="glass flex flex-wrap gap-7 p-6">
          <Screenshot project={wide} className="flex-[1_1_520px] self-start" eager />
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5 p-2">
            <ProjectBody project={wide} titleSize="text-[32px]/[1.15]" />
          </div>
        </article>
      )}

      {(half || side) && (
        <div className="flex flex-wrap gap-6">
          {half && (
            <article className="glass flex min-w-0 flex-[1_1_520px] flex-col gap-3.5 p-6">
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
          <h3 className="font-display text-brand pt-3 text-base font-semibold tracking-[.14em] uppercase">
            {labels.courseProjects}
          </h3>
          <Collapsible
            showLabel={sf.showCourseProjects(course.length)}
            hideLabel={sf.hideCourseProjects}
            className="flex flex-wrap gap-5"
          >
            {course.map((project) => (
              <article
                key={project.name}
                className="glass flex flex-[1_1_320px] flex-col gap-3 p-6"
              >
                <h4 className="font-display text-heading text-xl font-semibold">{project.name}</h4>
                <p className="text-[15px]">{project.tagline}</p>
                <Chips tags={project.tags} />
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
  const { extra } = useStarfield()
  const showPipeline = project.codeUrl === extra.pipeline.codeUrl

  return (
    <article className="glass flex min-w-0 flex-[1_1_360px] flex-col gap-3.5 p-8">
      {!showPipeline && <Screenshot project={project} />}
      <ProjectBody
        project={project}
        titleSize="text-[28px]/[1.15]"
        pipeline={showPipeline ? extra.pipeline.steps : undefined}
      />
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
  const { labels } = useStarfield()
  if (!project.image) return null

  return (
    <div className={`core min-w-0 p-2.5 ${className}`}>
      <img
        src={project.image}
        alt={labels.screenshotOf(project.name)}
        width={1280}
        height={720}
        loading={eager ? undefined : 'lazy'}
        className="block aspect-video w-full rounded-[14px_4px_14px_4px] object-cover"
      />
    </div>
  )
}

function ProjectBody({
  project,
  titleSize,
  pipeline,
}: {
  project: Project
  titleSize: string
  pipeline?: string[]
}) {
  const { sf } = useStarfield()

  return (
    <>
      <h3 className={`font-display text-heading font-bold max-sm:text-2xl ${titleSize}`}>
        {project.name}
      </h3>
      <p className="text-amber font-semibold">{project.tagline}</p>
      {project.description && <p>{project.description}</p>}
      {project.credit && <p className="text-muted text-sm">{project.credit}</p>}
      {pipeline && (
        <ol
          aria-label={sf.pipeline}
          className="font-display flex flex-col gap-2 text-sm font-medium tracking-[.08em] uppercase"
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
      <Chips tags={project.tags} />
      <ProjectLinks project={project} className="mt-auto pt-1.5" />
    </>
  )
}

const BULLETS = ['bg-cyan-fill', 'bg-violet-fill'] as const

export function Experience() {
  const { lang, labels, resume } = useStarfield()

  return (
    <Section id="experience">
      {resume.experience.map((job, index) => (
        <article
          key={`${job.company}-${job.period.start}`}
          className="glass flex flex-wrap gap-x-10 gap-y-5 px-10 py-9"
        >
          <div className="flex-[1_1_240px]">
            <p className="font-display text-amber text-sm font-semibold tracking-[.08em] uppercase">
              {formatPeriod(job.period, lang, labels.present)}
            </p>
            <h3 className="font-display text-heading pt-2 text-2xl/[1.25] font-semibold">
              {job.position}
            </h3>
            <p className="text-brand font-semibold">{job.company}</p>
          </div>
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5">
            <p className="text-heading font-semibold">{job.summary}</p>
            <ul className="flex flex-col gap-2.5">
              {job.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className={`mt-2.5 h-1.5 w-[18px] flex-none rounded-[6px_0_6px_0] ${BULLETS[index % 2]}`}
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </Section>
  )
}

export function Education() {
  const { lang, labels, resume, sf } = useStarfield()
  const { courses } = resume

  return (
    <Section id="education">
      <div className="flex flex-wrap gap-6">
        <div className="glass flex flex-[1_1_420px] flex-col gap-[22px] p-8">
          {resume.education.map((entry) => (
            <div key={`${entry.degree}-${entry.period.start}`}>
              <p className="font-display text-amber text-[13px] font-semibold tracking-[.08em] uppercase">
                {formatPeriod(entry.period, lang, labels.present)}
              </p>
              <h3 className="font-display text-heading pt-1.5 text-xl/[1.3] font-semibold">
                {entry.degree}, {entry.field}
              </h3>
              <p>{entry.school}</p>
            </div>
          ))}
        </div>

        {courses.length > 0 && (
          <div className="glass flex flex-[1_1_520px] flex-col gap-3 p-8">
            <h3 className="font-display text-brand text-base font-semibold tracking-[.1em] uppercase">
              {sf.coursesOnUdemy}
            </h3>
            <Collapsible
              showLabel={sf.showCourses(courses.length)}
              hideLabel={sf.hideCourses}
              className="flex flex-col gap-2.5"
              as="ul"
            >
              {courses.map((course) => (
                <li
                  key={course.name}
                  className="core flex justify-between gap-4 px-4 py-3 max-sm:flex-col max-sm:gap-0.5"
                >
                  <span>{course.name}</span>
                  <span className="text-muted flex-none">
                    {formatYearMonth(course.completed, lang)}
                  </span>
                </li>
              ))}
            </Collapsible>
          </div>
        )}
      </div>
    </Section>
  )
}
