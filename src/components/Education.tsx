import type { Course, Education as EducationEntry } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { formatPeriod, formatYearMonth } from '../lib/dates.ts'
import { Section } from './Section.tsx'

type EducationProps = {
  entries: EducationEntry[]
  courses: Course[]
}

/** Degrees, then a short list of completed courses. */
export function Education({ entries, courses }: EducationProps) {
  const { lang, labels } = useLanguage()

  return (
    <Section id="education" title={labels.sections.education}>
      <div className="divide-y divide-slate-100">
        {entries.map((entry) => (
          <article
            key={`${entry.degree}-${entry.period.start}`}
            className="py-5 first:pt-0 last:pb-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold text-slate-900">
                {entry.degree}, {entry.field}
              </h3>
              <p className="text-sm text-slate-500 tabular-nums">
                {formatPeriod(entry.period, lang, labels.present)}
              </p>
            </div>
            <p className="mt-1 text-slate-600">
              {entry.school}
              <span aria-hidden="true"> · </span>
              {entry.location}
            </p>
          </article>
        ))}
      </div>

      {courses.length > 0 && (
        <>
          <h3 className="mt-8 font-semibold text-slate-900">{labels.courses}</h3>
          <ul className="mt-3 space-y-2">
            {courses.map((course) => (
              <li
                key={course.name}
                className="flex flex-wrap items-baseline justify-between gap-x-4 text-slate-600"
              >
                <span>
                  {course.name}
                  <span className="text-slate-400"> · {course.issuer}</span>
                </span>
                <span className="text-sm text-slate-500 tabular-nums">
                  {formatYearMonth(course.completed, lang)}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
