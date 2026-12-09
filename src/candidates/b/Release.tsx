import type { ReactNode } from 'react'
import type { ChangeKind } from './content.ts'
import { KIND_CLASSES, type ChangelogSectionId } from './design.ts'
import { useChangelog } from './useChangelog.ts'

export const CARD = 'bg-card shadow-card rounded-[20px] max-sm:rounded-2xl'

/** Body-text links: underlined in a faint colour that turns ink on hover. */
export const LINK =
  'underline decoration-faint underline-offset-[3px] transition-colors hover:decoration-heading'

export function Section({
  id,
  meta,
  children,
}: {
  id: ChangelogSectionId
  meta: string
  children: ReactNode
}) {
  const { labels } = useChangelog()
  const headingId = `${id}-heading`

  return (
    <section id={id} aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
        <h2
          id={headingId}
          className="text-heading text-2xl/[1.25] font-semibold tracking-[-0.02em]"
        >
          {labels.sections[id]}
        </h2>
        <span className="text-muted font-mono text-[13px]">{meta}</span>
      </div>
      {children}
    </section>
  )
}

type ReleaseCardProps = {
  version: string
  latest?: boolean
  date: string
  title: string
  summary?: string
  children: ReactNode
}

export function ReleaseCard({ version, latest, date, title, summary, children }: ReleaseCardProps) {
  return (
    <article className={`${CARD} flex flex-col gap-5 p-8 max-sm:p-5`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          className={`rounded-lg px-[9px] py-0.5 font-mono text-sm font-medium ${
            latest ? 'border-brand text-brand border' : 'bg-inset text-heading'
          }`}
        >
          {version}
        </span>
        <span className="text-muted font-mono text-sm">{date}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-heading text-[28px]/[1.2] font-semibold tracking-[-0.02em] max-sm:text-[22px]">
          {title}
        </h3>
        {summary && <p className="text-muted">{summary}</p>}
      </div>
      {children}
    </article>
  )
}

export function ChangeList({ children }: { children: ReactNode }) {
  return <ul className="flex flex-col gap-4">{children}</ul>
}

export function Change({ kind, children }: { kind: ChangeKind; children: ReactNode }) {
  const { cl } = useChangelog()

  return (
    <li className="flex items-start gap-3 max-sm:flex-col max-sm:gap-1.5">
      <span
        className={`mt-0.5 flex-none rounded-md px-2 py-0.5 text-[13px] font-semibold ${KIND_CLASSES[kind]}`}
      >
        {cl.changeKinds[kind]}
      </span>
      <div className="min-w-0">{children}</div>
    </li>
  )
}
