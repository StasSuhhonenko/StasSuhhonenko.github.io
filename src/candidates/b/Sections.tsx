import { Fragment } from 'react'
import type { Project } from '../../data/types.ts'
import { shortUrl } from '../../lib/url.ts'
import { CI_PROJECT_CODE_URL } from './content.ts'
import { formatRange } from './design.ts'
import { CARD, Change, ChangeList, LINK, ReleaseCard, Section } from './Release.tsx'
import { useChangelog } from './useChangelog.ts'

export function Projects() {
  const { labels, cl, extra, resume } = useChangelog()
  const { featured, course } = resume.projects
  const release = extra.projectsRelease
  const withImages = featured.filter((project) => project.image)

  return (
    <Section id="projects" meta={cl.releaseRange.projects}>
      <ReleaseCard
        version={release.version}
        latest
        date={release.date}
        title={release.title}
        summary={release.summary}
      >
        {withImages.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {withImages.map((project, index) => (
              <img
                key={project.name}
                src={project.image}
                alt={labels.screenshotOf(project.name)}
                width={1280}
                height={720}
                loading={index === 0 ? undefined : 'lazy'}
                className={`block aspect-[16/10] w-full rounded-xl object-cover ${
                  project.codeUrl === CI_PROJECT_CODE_URL ? 'object-left-top' : ''
                }`}
              />
            ))}
          </div>
        )}
        <ChangeList>
          {featured.map((project) => (
            <Change
              key={project.name}
              kind={project.codeUrl === CI_PROJECT_CODE_URL ? 'ci' : 'added'}
            >
              <ProjectChange project={project} />
            </Change>
          ))}
        </ChangeList>
      </ReleaseCard>

      {course.length > 0 && (
        <p className="text-muted px-1 text-[15px]">
          {labels.courseProjects}:{' '}
          {course.map((project, index) => (
            <Fragment key={project.name}>
              {index > 0 && ', '}
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className={LINK}>
                  {project.name}
                </a>
              ) : (
                project.name
              )}
              {project.codeUrl && (
                <>
                  {' ('}
                  <a href={project.codeUrl} target="_blank" rel="noreferrer" className={LINK}>
                    {labels.code.toLowerCase()}
                    <span className="sr-only"> – {project.name}</span>
                  </a>
                  {')'}
                </>
              )}
            </Fragment>
          ))}
        </p>
      )}
    </Section>
  )
}

function ProjectChange({ project }: { project: Project }) {
  const { labels } = useChangelog()
  const { name, tagline, description, credit, tags, liveUrl, demoUrl, codeUrl } = project

  const links = [
    liveUrl && { href: liveUrl, label: labels.live },
    demoUrl && { href: demoUrl, label: labels.demo },
    codeUrl && { href: codeUrl, label: labels.code },
  ].filter((link) => !!link)

  return (
    <div className="flex flex-col gap-1.5">
      <p>
        <strong className="font-semibold">{name}.</strong> {tagline}{' '}
        {links.map(({ href, label }, index) => (
          <Fragment key={href}>
            {index > 0 && ' · '}
            <a href={href} target="_blank" rel="noreferrer" className={`${LINK} whitespace-nowrap`}>
              <span className="print:hidden">{label}</span>
              <span className="hidden print:inline">{shortUrl(href)}</span>
              <span className="sr-only"> – {name}</span>
            </a>
          </Fragment>
        ))}
      </p>
      {description && <p className="text-muted text-[15px]">{description}</p>}
      {credit && <p className="text-muted text-sm italic">{credit}</p>}
      <ul className="flex flex-wrap gap-1.5 pt-1 max-sm:hidden">
        {tags.map((tag) => (
          <li key={tag} className="bg-inset rounded-md px-2 py-px text-[13px]">
            {tag}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Experience() {
  const { lang, labels, cl, extra, resume } = useChangelog()

  return (
    <Section id="experience" meta={cl.releaseRange.experience}>
      {resume.experience.map((job) => {
        const overlay = extra.jobs[job.company]
        return (
          <ReleaseCard
            key={`${job.company}-${job.period.start}`}
            version={overlay?.version ?? ''}
            date={formatRange(job.period, lang, labels.present)}
            title={cl.positionAt(job.position, job.company)}
            summary={overlay?.summary ?? job.summary}
          >
            <ChangeList>
              {overlay?.promoted && <Change kind="promoted">{overlay.promoted}</Change>}
              {job.highlights.map((highlight, index) => (
                <Change key={highlight} kind={overlay?.kinds[index] ?? 'added'}>
                  {highlight}
                </Change>
              ))}
            </ChangeList>
          </ReleaseCard>
        )
      })}
    </Section>
  )
}

export function Education() {
  const { lang, labels, cl, extra, resume } = useChangelog()
  const { education, courses } = resume
  const schools = [...new Set(education.map((entry) => entry.school))]

  return (
    <Section id="education" meta={cl.releaseRange.education}>
      <ReleaseCard
        version={extra.educationRelease.version}
        date={extra.educationRelease.date}
        title={cl.initialRelease(schools.join(', '))}
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3">
          {education.map((entry) => (
            <div key={`${entry.degree}-${entry.period.start}`} className="bg-inset rounded-xl p-4">
              <p className="font-semibold">
                {entry.degree}, {entry.field}
              </p>
              <p className="text-muted text-[15px]">
                {formatRange(entry.period, lang, labels.present)}
              </p>
            </div>
          ))}
        </div>
        {courses.length > 0 && (
          <p className="text-muted text-[15px]">
            {labels.courses}: {courses.map((course) => course.name).join(', ')}
          </p>
        )}
      </ReleaseCard>
    </Section>
  )
}

export function SkillsCard({ className }: { className: string }) {
  const { labels, cl, resume } = useChangelog()

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className={`${CARD} flex flex-col gap-4 p-6 max-sm:p-5 ${className}`}
    >
      <AsideHeading id="skills-heading" meta={cl.sectionMeta.skills}>
        {labels.sections.skills}
      </AsideHeading>
      {resume.skills.map((group) => (
        <div key={group.name} className="flex flex-col gap-1.5">
          <h3 className="text-sm font-semibold">{group.name}</h3>
          <ul className="flex flex-wrap gap-1.5 text-sm">
            {group.skills.map((skill) => (
              <li key={skill} className="bg-inset rounded-lg px-[9px] py-[3px]">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export function LanguagesCard({ className }: { className: string }) {
  const { labels, cl, resume } = useChangelog()

  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className={`${CARD} flex flex-col gap-3 p-6 max-sm:p-5 ${className}`}
    >
      <AsideHeading id="languages-heading" meta={cl.sectionMeta.languages}>
        {labels.sections.languages}
      </AsideHeading>
      <ul className="flex flex-col gap-3">
        {resume.languages.map((language) => (
          <li key={language.name} className="flex justify-between gap-4">
            <span className="flex-none">{language.name}</span>
            <span className="text-right font-mono text-[15px]">
              {language.level} {language.label.toLowerCase()}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function AsideHeading({ id, meta, children }: { id: string; meta: string; children: string }) {
  return (
    <h2
      id={id}
      className="text-heading flex items-baseline justify-between gap-2 text-lg/[1.3] font-semibold"
    >
      {children}
      <span aria-hidden="true" className="text-muted font-mono text-[13px] font-normal">
        {meta}
      </span>
    </h2>
  )
}
