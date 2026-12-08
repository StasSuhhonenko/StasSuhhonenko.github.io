import { Menu, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/language-context.ts'
import { SECTION_IDS, type SectionId } from '../sections.ts'

type NavMenuProps = {
  active: SectionId | null
}

const iconButton =
  'text-body hover:text-brand-hover focus-visible:outline-brand inline-flex size-9 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2'

export function NavMenu({ active }: NavMenuProps) {
  const { labels } = useLanguage()

  const dialogRef = useRef<HTMLDialogElement>(null)

  const close = () => dialogRef.current?.close()

  useEffect(() => {
    const wide = window.matchMedia('(width >= 48rem)')
    const onChange = () => {
      if (wide.matches) dialogRef.current?.close()
    }
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={labels.sectionsNav}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className={`${iconButton} -ml-2`}
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      <dialog ref={dialogRef} aria-label={labels.sectionsNav} className="nav-overlay">
        <div className="flex h-14 items-center px-4 sm:px-6">
          <button
            type="button"
            aria-label={labels.closeMenu}
            onClick={close}
            className={`${iconButton} -ml-2`}
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        <ul className="flex flex-1 flex-col items-center justify-center gap-6 pb-14">
          {SECTION_IDS.map((id) => {
            const isActive = id === active
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={close}
                  className={`focus-visible:outline-brand rounded-lg px-3 py-1 text-2xl font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    isActive ? 'text-brand' : 'text-heading hover:text-brand-hover'
                  }`}
                >
                  {labels.sections[id]}
                </a>
              </li>
            )
          })}
        </ul>
      </dialog>
    </div>
  )
}
