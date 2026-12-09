import { useId, useState, type ReactNode } from 'react'

type CollapsibleProps = {
  showLabel: string
  hideLabel: string
  /** Classes for the list container; it is hidden on phones until opened. */
  className: string
  as?: 'div' | 'ul'
  children: ReactNode
}

/** Phones only: at `sm` and up the content is always shown and the toggle is hidden. */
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
        className="btn self-start sm:hidden"
      >
        {open ? hideLabel : showLabel}
      </button>
      <Tag id={id} className={`${className} ${open ? '' : 'max-sm:hidden'}`}>
        {children}
      </Tag>
    </>
  )
}
