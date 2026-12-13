import type { ReactNode } from 'react'
import { useLanguage } from '../i18n/language-context.ts'
import { railColors } from '../lib/design.ts'
import { SECTION_IDS, type PageSectionId } from '../sections.ts'

type SectionProps = {
  id: PageSectionId
  /** Phones: no gap between the blocks, which carry their own hairlines and padding. */
  ruledOnPhone?: boolean
  children: ReactNode
}

export function Section({ id, ruledOnPhone = false, children }: SectionProps) {
  const { labels } = useLanguage()
  const headingId = `${id}-heading`
  const { cap, mid, end } = railColors(SECTION_IDS.indexOf(id))

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`flex flex-col gap-6 print:gap-4 ${ruledOnPhone ? 'max-sm:gap-0' : ''}`}
    >
      <div
        className={`print:border-rule flex items-center gap-2 print:border-b print:pb-1.5 ${ruledOnPhone ? 'max-sm:mb-6' : ''}`}
      >
        <span
          aria-hidden="true"
          className={`h-5 w-[54px] rounded-l-[20px] max-sm:w-6 print:hidden ${cap}`}
        />
        <h2
          id={headingId}
          className="font-display text-heading px-2 text-2xl/none font-semibold tracking-[.14em] uppercase max-sm:text-[19px] max-sm:tracking-[.1em] print:px-0 print:text-lg/none"
        >
          {labels.sections[id]}
        </h2>
        <span aria-hidden="true" className="bg-rail h-1 flex-1 print:hidden" />
        <span aria-hidden="true" className={`h-5 w-10 max-sm:hidden print:hidden ${mid}`} />
        <span aria-hidden="true" className={`h-5 w-[18px] rounded-r-[20px] print:hidden ${end}`} />
      </div>
      {children}
    </section>
  )
}
