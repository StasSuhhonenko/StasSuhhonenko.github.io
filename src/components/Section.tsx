import type { ReactNode } from 'react'

type SectionProps = {
  /** Anchor id, e.g. "about" → the section is reachable at `#about`. */
  id: string
  title: string
  children: ReactNode
}

/**
 * The card every resume section sits in: a rounded panel with a small
 * accent-coloured heading. `aria-labelledby` ties the <section> to its heading,
 * so screen readers announce it as e.g. "About, region".
 */
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-card ring-line rounded-2xl p-6 shadow-sm ring-1 sm:p-8"
    >
      <h2 id={headingId} className="text-brand text-sm font-semibold tracking-wider uppercase">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}
