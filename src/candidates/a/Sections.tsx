import type { Project } from '../../data/types.ts'
import { formatPeriod, formatYearMonth } from '../../lib/dates.ts'
import { Collapsible } from './Collapsible.tsx'
import { ProjectLinks } from './ProjectLinks.tsx'
import { Section } from './Section.tsx'
import { useStarfield } from './useStarfield.ts'

/** Phones: a project block becomes a row under a hairline (the panel itself is flattened in CSS). */
const PHONE_ROW = 'max-sm:flex-none max-sm:border-t max-sm:border-rule max-sm:px-0'

export function About() {
  const { resume } = useStarfield()
  const [lead, ...rest] = resume.about

  return (
    <Section id="about">
      <div className="glass flex flex-col gap-[18px] px-10 py-9 max-sm:gap-5 max-sm:p-0">
        <p className="text-heading text-[22px]/[1.5] font-medium max-sm:text-[20px]">{lead}</p>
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

export function Skills() {
  const { resume } = useStarfield()

  return (
    <Section id="skills">
      <div className="divide-rule flex flex-col divide-y">
        {resume.skills.map((group) => (
          <div key={group.name} className="flex flex-wrap gap-x-6 gap-y-2 py-3.5">
            <h3 className="font-display text-brand flex-[0_0_170px] pt-1 text-base font-semibold tracking-[.1em] uppercase">
              {group.name}
            </h3>
            <div className="min-w-0 flex-[1_1_360px]">
              <Chips tags={group.skills} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Chips({ tags, compact = false }: { tags: string[]; compact?: boolean }) {
  const size = compact ? 'max-sm:px-2.5 max-sm:py-[3px] max-sm:text-[12.5px]' : ''

  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className={`chip ${size}`}>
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
    <Section id="projects" ruledOnPhone>
      {wide && (
        <article
          className={`glass flex flex-wrap gap-7 p-6 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-3.5 max-sm:py-[18px] ${PHONE_ROW}`}
        >
          <Screenshot
            project={wide}
            className="flex-[1_1_520px] self-start max-sm:flex-none max-sm:self-stretch"
            eager
          />
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5 p-2 max-sm:flex-none max-sm:p-0">
            <ProjectBody project={wide} titleSize="text-[32px]/[1.15]" />
          </div>
        </article>
      )}

      {(half || side) && (
        <div className="flex flex-wrap gap-6 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-0">
          {half && (
            <article
              className={`glass flex min-w-0 flex-[1_1_520px] flex-col gap-3.5 p-6 max-sm:py-[18px] ${PHONE_ROW}`}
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
          <h3 className="font-display text-brand pt-3 text-base font-semibold tracking-[.14em] uppercase max-sm:hidden">
            {labels.courseProjects}
          </h3>
          <Collapsible
            showLabel={sf.showCourseProjects(course.length)}
            hideLabel={sf.hideCourseProjects}
            className="flex flex-wrap gap-5 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-0"
          >
            {course.map((project) => (
              <article
                key={project.name}
                className={`glass flex flex-[1_1_320px] flex-col gap-3 p-6 max-sm:gap-2 max-sm:py-[13px] ${PHONE_ROW}`}
              >
                <h4 className="font-display text-heading text-xl font-semibold max-sm:text-[17px]">
                  {project.name}
                </h4>
                <p className="text-[15px]">{project.tagline}</p>
                <Chips tags={project.tags} compact />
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
    <article
      className={`glass flex min-w-0 flex-[1_1_360px] flex-col gap-3.5 p-8 max-sm:py-[18px] ${PHONE_ROW}`}
    >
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
    <div className={`core min-w-0 p-2.5 max-sm:p-[5px] ${className}`}>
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
      <h3 className={`font-display text-heading font-bold ${titleSize} max-sm:text-[21px]/[1.2]`}>
        {project.name}
      </h3>
      <p className="text-amber font-semibold max-sm:text-[15px]">{project.tagline}</p>
      {project.description && <p className="max-sm:hidden">{project.description}</p>}
      {project.credit && <p className="text-muted text-sm max-sm:hidden">{project.credit}</p>}
      {pipeline && (
        <ol
          aria-label={sf.pipeline}
          className="font-display flex flex-col gap-2 text-sm font-medium tracking-[.08em] uppercase max-sm:hidden"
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
      <Chips tags={project.tags} compact />
      <ProjectLinks project={project} className="mt-auto pt-1.5" />
    </>
  )
}

/** Phones only: the rail and node of the experience and education timeline. */
function TimelineMarker({ node, lineBottom }: { node: string; lineBottom: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`bg-rail absolute top-1.5 left-2.5 w-0.5 sm:hidden print:hidden ${lineBottom}`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-1.5 left-0.5 size-[18px] rounded-[6px_1px_6px_1px] bg-current shadow-[0_0_0_3px_rgba(255,255,255,.8)] sm:hidden dark:shadow-[0_0_16px_currentColor] print:hidden ${node}`}
      />
    </>
  )
}

const BULLETS = ['bg-cyan-fill', 'bg-violet-fill'] as const
const JOB_NODES = ['text-cyan-fill', 'text-violet-fill'] as const
const DEGREE_NODES = ['text-violet-fill', 'text-amber-fill'] as const

export function Experience() {
  const { lang, labels, resume } = useStarfield()

  return (
    <Section id="experience">
      {resume.experience.map((job, index) => {
        const last = index === resume.experience.length - 1

        return (
          <article
            key={`${job.company}-${job.period.start}`}
            className={`glass relative flex flex-wrap gap-x-10 gap-y-5 px-10 py-9 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-2.5 max-sm:pt-0 max-sm:pr-0 max-sm:pl-9 ${last ? 'max-sm:pb-0' : 'max-sm:pb-4'}`}
          >
            {/* The rail runs on through the section gap (gap-6) to the next job's node. */}
            <TimelineMarker
              node={JOB_NODES[index % 2]}
              lineBottom={last ? 'bottom-0' : '-bottom-6'}
            />
            <div className="flex-[1_1_240px] max-sm:flex-none">
              <p className="font-display text-amber text-sm font-semibold tracking-[.08em] uppercase">
                {formatPeriod(job.period, lang, labels.present)}
              </p>
              <h3 className="font-display text-heading pt-2 text-2xl/[1.25] font-semibold max-sm:pt-1 max-sm:text-[22px]">
                {job.position}
              </h3>
              <p className="text-brand font-semibold">{job.company}</p>
            </div>
            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5 max-sm:flex-none">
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
        )
      })}
    </Section>
  )
}

export function Education() {
  const { lang, labels, resume, sf } = useStarfield()
  const { courses } = resume

  return (
    <Section id="education">
      <div className="flex flex-wrap gap-6 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-7">
        <div className="glass flex flex-[1_1_420px] flex-col gap-[22px] p-8 max-sm:flex-none max-sm:gap-0 max-sm:p-0">
          {resume.education.map((entry, index) => (
            <div
              key={`${entry.degree}-${entry.period.start}`}
              className={`relative max-sm:pl-9 ${index === resume.education.length - 1 ? '' : 'max-sm:pb-10'}`}
            >
              <TimelineMarker node={DEGREE_NODES[index % 2]} lineBottom="bottom-0" />
              <p className="font-display text-amber text-[13px] font-semibold tracking-[.08em] uppercase max-sm:text-sm">
                {formatPeriod(entry.period, lang, labels.present)}
              </p>
              <h3 className="font-display text-heading pt-1.5 text-xl/[1.3] font-semibold max-sm:text-[22px]/[1.25]">
                {entry.degree}, {entry.field}
              </h3>
              <p className="max-sm:text-brand max-sm:font-semibold">{entry.school}</p>
            </div>
          ))}
        </div>

        {courses.length > 0 && (
          <div className="glass flex flex-[1_1_520px] flex-col gap-3 p-8 max-sm:flex-none max-sm:p-0">
            <h3 className="font-display text-brand text-base font-semibold tracking-[.1em] uppercase">
              {sf.coursesOnUdemy}
            </h3>
            <Collapsible
              showLabel={sf.showCourses(courses.length)}
              hideLabel={sf.hideCourses}
              className="flex flex-col gap-2.5 max-sm:gap-0"
              as="ul"
            >
              {courses.map((course) => (
                <li
                  key={course.name}
                  className="core max-sm:border-rule flex justify-between gap-4 px-4 py-3 max-sm:gap-5 max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0 max-sm:bg-transparent max-sm:px-0 max-sm:py-[11px] max-sm:first:border-t-0"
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
