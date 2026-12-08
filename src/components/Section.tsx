import type { ReactNode } from 'react'
import { useLanguage } from '../i18n/language-context.ts'
import type { SectionId } from '../sections.ts'

type SectionProps = {
  id: SectionId
  children: ReactNode
}

export function Section({ id, children }: SectionProps) {
  const { labels } = useLanguage()
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-card ring-line rounded-2xl p-6 shadow-sm ring-1 sm:p-8 print:rounded-none print:p-0 print:shadow-none print:ring-0"
    >
      <h2
        id={headingId}
        className="text-brand border-line text-sm font-semibold tracking-wider uppercase print:break-after-avoid print:border-b print:pb-1.5"
      >
        {labels.sections[id]}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}
