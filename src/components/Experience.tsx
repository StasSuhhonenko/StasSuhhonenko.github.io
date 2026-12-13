import type { Experience as ExperienceEntry } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { formatPeriod } from '../lib/dates.ts'
import { Section } from './Section.tsx'
import { TimelineMarker } from './TimelineMarker.tsx'

const BULLETS = ['bg-cyan-fill', 'bg-violet-fill'] as const
const NODES = ['text-cyan-fill', 'text-violet-fill'] as const

export function Experience({ entries }: { entries: ExperienceEntry[] }) {
  const { lang, labels } = useLanguage()

  return (
    <Section id="experience">
      {entries.map((job, index) => {
        const last = index === entries.length - 1

        return (
          <article
            key={`${job.company}-${job.period.start}`}
            className={`glass relative flex break-inside-avoid flex-wrap gap-x-10 gap-y-5 px-10 py-9 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-2.5 max-sm:pt-0 max-sm:pr-0 max-sm:pl-9 print:gap-y-2.5 ${last ? 'max-sm:pb-0' : 'max-sm:pb-4'}`}
          >
            {/* The rail runs on through the section gap (gap-6) to the next job's node. */}
            <TimelineMarker node={NODES[index % 2]} lineBottom={last ? 'bottom-0' : '-bottom-6'} />
            <div className="flex-[1_1_240px] max-sm:flex-none">
              <p className="font-display text-amber text-sm font-semibold tracking-[.08em] uppercase">
                {formatPeriod(job.period, lang, labels.present)}
              </p>
              <h3 className="font-display text-heading pt-2 text-2xl/[1.25] font-semibold max-sm:pt-1 max-sm:text-[22px] print:pt-1 print:text-xl/tight">
                {job.position}
              </h3>
              <p className="text-brand font-semibold">{job.company}</p>
            </div>
            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5 max-sm:flex-none print:gap-2">
              <p className="text-heading font-semibold">{job.summary}</p>
              <ul className="flex flex-col gap-2.5 print:gap-1">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2.5 h-1.5 w-[18px] flex-none rounded-[6px_0_6px_0] print:mt-[0.55em] print:w-3 ${BULLETS[index % 2]}`}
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
