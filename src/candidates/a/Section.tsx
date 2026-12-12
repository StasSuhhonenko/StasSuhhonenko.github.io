import type { ReactNode } from 'react'
import { SECTION_IDS, railColors, type StarfieldSectionId } from './design.ts'
import { useStarfield } from './useStarfield.ts'

type SectionProps = {
  id: StarfieldSectionId
  /** Phones: no gap between the blocks, which carry their own hairlines and padding. */
  ruledOnPhone?: boolean
  children: ReactNode
}

export function Section({ id, ruledOnPhone = false, children }: SectionProps) {
  const { labels } = useStarfield()
  const headingId = `${id}-heading`
  const { cap, mid, end } = railColors(SECTION_IDS.indexOf(id))

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`flex flex-col gap-6 ${ruledOnPhone ? 'max-sm:gap-0' : ''}`}
    >
      <div className={`flex items-center gap-2 ${ruledOnPhone ? 'max-sm:mb-6' : ''}`}>
        <span aria-hidden="true" className={`h-5 w-[54px] rounded-l-[20px] max-sm:w-6 ${cap}`} />
        <h2
          id={headingId}
          className="font-display text-heading px-2 text-2xl/none font-semibold tracking-[.14em] uppercase max-sm:text-[19px] max-sm:tracking-[.1em]"
        >
          {labels.sections[id]}
        </h2>
        <span aria-hidden="true" className="bg-rail h-1 flex-1" />
        <span aria-hidden="true" className={`h-5 w-10 max-sm:hidden ${mid}`} />
        <span aria-hidden="true" className={`h-5 w-[18px] rounded-r-[20px] ${end}`} />
      </div>
      {children}
    </section>
  )
}
