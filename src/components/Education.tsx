import type { Course, Education as EducationEntry } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { formatPeriod, formatYearMonth } from '../lib/dates.ts'
import { Collapsible } from './Collapsible.tsx'
import { Section } from './Section.tsx'
import { TimelineMarker } from './TimelineMarker.tsx'

const NODES = ['text-violet-fill', 'text-amber-fill'] as const

type EducationProps = {
  entries: EducationEntry[]
  courses: Course[]
}

export function Education({ entries, courses }: EducationProps) {
  const { lang, labels } = useLanguage()

  return (
    <Section id="education">
      <div className="flex flex-wrap gap-6 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-7 print:gap-4">
        <div className="glass flex flex-[1_1_420px] flex-col gap-[22px] p-8 max-sm:flex-none max-sm:gap-0 max-sm:p-0 print:gap-3">
          {entries.map((entry, index) => (
            <div
              key={`${entry.degree}-${entry.period.start}`}
              className={`relative break-inside-avoid max-sm:pl-9 ${index === entries.length - 1 ? '' : 'max-sm:pb-10'}`}
            >
              <TimelineMarker node={NODES[index % 2]} lineBottom="bottom-0" />
              <p className="font-display text-amber text-[13px] font-semibold tracking-[.08em] uppercase max-sm:text-sm print:text-xs">
                {formatPeriod(entry.period, lang, labels.present)}
              </p>
              <h3 className="font-display text-heading pt-1.5 text-xl/[1.3] font-semibold max-sm:text-[22px]/[1.25] print:pt-0.5 print:text-base">
                {entry.degree}, {entry.field}
              </h3>
              <p className="max-sm:text-brand max-sm:font-semibold">{entry.school}</p>
            </div>
          ))}
        </div>

        {courses.length > 0 && (
          <div className="glass flex flex-[1_1_520px] break-inside-avoid flex-col gap-3 p-8 max-sm:flex-none max-sm:p-0 print:gap-1.5">
            <h3 className="font-display text-brand text-base font-semibold tracking-[.1em] uppercase">
              {labels.coursesOnUdemy}
            </h3>
            <Collapsible
              showLabel={labels.showCourses(courses.length)}
              hideLabel={labels.hideCourses}
              className="flex flex-col gap-2.5 max-sm:gap-0 print:gap-0.5"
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
