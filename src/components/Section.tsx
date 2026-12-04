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
      // In print the card turns flat (no outline, shadow or padding): on paper
      // the headings alone separate the sections, and space is precious.
      className="bg-card ring-line rounded-2xl p-6 shadow-sm ring-1 sm:p-8 print:rounded-none print:p-0 print:shadow-none print:ring-0"
    >
      <h2
        id={headingId}
        // A heading should not be left alone at the bottom of a printed page.
        className="text-brand border-line text-sm font-semibold tracking-wider uppercase print:break-after-avoid print:border-b print:pb-1.5"
      >
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}
