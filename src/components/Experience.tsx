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
      <div className="divide-y divide-slate-100">
        {entries.map((job) => (
          <article key={`${job.company}-${job.period.start}`} className="py-6 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold text-slate-900">{job.position}</h3>
              <p className="text-sm text-slate-500 tabular-nums">
                {formatPeriod(job.period, lang, labels.present)}
              </p>
            </div>
            <p className="mt-1 text-slate-600">
              {job.companyUrl ? (
                <a
                  href={job.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-600 hover:text-accent-700 font-medium hover:underline"
                >
                  {job.company}
                </a>
              ) : (
                <span className="font-medium text-slate-800">{job.company}</span>
              )}
              <span aria-hidden="true"> · </span>
              {job.location}
            </p>

            <p className="mt-3 text-base/7 text-slate-600">{job.summary}</p>
            <ul className="marker:text-accent-500 mt-3 list-disc space-y-1.5 pl-5 text-base/7 text-slate-600">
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
