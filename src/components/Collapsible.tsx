import { useId, useState, type ReactNode } from 'react'

type CollapsibleProps = {
  showLabel: string
  hideLabel: string
  /** Classes for the list container; it is hidden until opened. */
  className: string
  as?: 'div' | 'ul'
  children: ReactNode
}

/** Closed at every width, so the prerendered page is the collapsed one. Print shows the content. */
export function Collapsible({
  showLabel,
  hideLabel,
  className,
  as: Tag = 'div',
  children,
}: CollapsibleProps) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="btn self-start max-sm:mt-2.5 print:hidden"
      >
        {open ? hideLabel : showLabel}
      </button>
      <Tag id={id} className={`max-sm:mt-2.5 ${className} ${open ? '' : 'not-print:hidden'}`}>
        {children}
      </Tag>
    </>
  )
}
