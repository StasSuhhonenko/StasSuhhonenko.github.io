import type { Experience as ExperienceEntry } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { formatPeriod } from '../lib/dates.ts'
import { Section } from './Section.tsx'

type ExperienceProps = {
  entries: ExperienceEntry[]
}

/** Work history, newest first (the order of the resume file), separated by thin lines. */
export function Experience({ entries }: ExperienceProps) {
  const { lang, labels } = useLanguage()

  return (
    <Section id="experience" title={labels.sections.experience}>
      <div className="divide-divider divide-y">
        {entries.map((job) => (
          <article
            key={`${job.company}-${job.period.start}`}
            className="py-6 first:pt-0 last:pb-0 print:py-4"
          >
            {/*
              In print, a long job may continue on the next page, but its title,
              company and summary stay together: a title alone at the bottom of a
              page, with its text on the next one, reads badly.
            */}
            <div className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-heading text-lg font-semibold">{job.position}</h3>
                <p className="text-muted text-sm tabular-nums">
                  {formatPeriod(job.period, lang, labels.present)}
                </p>
              </div>
              <p className="text-prose mt-1">
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand hover:text-brand-hover font-medium hover:underline"
                  >
                    {job.company}
                  </a>
                ) : (
                  <span className="text-strong font-medium">{job.company}</span>
                )}
                <span aria-hidden="true"> · </span>
                {job.location}
              </p>

              <p className="text-prose mt-3 text-base/7">{job.summary}</p>
            </div>
            <ul className="marker:text-brand text-prose mt-3 list-disc space-y-1.5 pl-5 text-base/7">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
