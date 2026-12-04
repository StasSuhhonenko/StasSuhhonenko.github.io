import { Menu, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/language-context.ts'
import { SECTION_IDS, type SectionId } from '../sections.ts'

type NavMenuProps = {
  active: SectionId | null
}

const iconButton =
  'text-body hover:text-brand-hover focus-visible:outline-brand inline-flex size-9 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2'

/**
 * The phone menu (below 768px): a ☰ button that opens a full-screen overlay
 * with the section links, in the style of the Omnifood project.
 *
 * The overlay is a native <dialog> opened with showModal(), which gives us for
 * free what would otherwise be hand-written:
 * - Escape closes it;
 * - the page behind becomes inert: Tab can't reach links hidden under it, and
 *   screen readers only see the dialog;
 * - when it closes, focus returns to the ☰ button.
 * Our own code only opens it, and closes it when ✕ or a link is chosen.
 * The look and slide-in animation are the `.nav-overlay` rules in index.css.
 */
export function NavMenu({ active }: NavMenuProps) {
  const { labels } = useLanguage()
  // A ref gives direct access to the <dialog> DOM element, whose showModal()
  // and close() methods React has no props for.
  const dialogRef = useRef<HTMLDialogElement>(null)

  const close = () => dialogRef.current?.close()

  // The overlay is only for narrow screens. If the screen widens past 768px
  // while it is open (e.g. a phone turned sideways), close it: the full link
  // row takes over, and the page must not stay locked behind an overlay.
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
        {/* Same height and padding as the bar, so ✕ lands exactly where ☰ was. */}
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
                  // Closing first, then the browser follows the link as usual:
                  // the scroll lock is gone by the time it scrolls.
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
