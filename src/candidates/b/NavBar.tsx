import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { LANGUAGE_NAMES, LANGUAGES } from '../../i18n/languages.ts'
import type { SectionId } from '../../sections.ts'
import { useTheme } from '../../theme/useTheme.ts'
import { previewPath } from '../candidates.ts'
import { DESKTOP_SECTION_ORDER, SECTION_IDS, type ChangelogSectionId } from './design.ts'
import { useChangelog } from './useChangelog.ts'

const DESKTOP_QUERY = '(width >= 64rem)'
const PHONE_MENU_QUERY = '(width >= 48rem)'

function subscribeDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  )
}

const pill =
  'inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[15px] font-medium transition-colors'

export function NavBar() {
  const { labels } = useChangelog()
  const active = useActiveSection(useIsDesktop() ? DESKTOP_SECTION_ORDER : SECTION_IDS)

  return (
    <div className="bg-page/80 sticky top-0 z-40 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-[75rem] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-8 py-3 max-sm:px-4">
        <a href="#top" className="font-mono text-[15px] font-medium">
          stas/changelog
        </a>

        <nav
          aria-label={labels.sectionsNav}
          className="border-line flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium max-md:hidden md:max-lg:order-3 md:max-lg:basis-full md:max-lg:border-t md:max-lg:pt-1"
        >
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === active ? 'location' : undefined}
              className="text-muted hover:text-heading aria-[current=location]:text-heading decoration-brand px-0.5 py-2.5 decoration-2 underline-offset-[6px] transition-colors aria-[current=location]:underline"
            >
              {labels.sections[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:max-lg:order-2">
          <LanguageSwitch section={active} className="bg-card border-line border max-md:hidden" />
          <ThemeToggle />
          <PdfButton className="bg-card border-line border max-md:hidden" />
          <PhoneMenu active={active} />
        </div>
      </div>
    </div>
  )
}

function LanguageSwitch({
  section,
  className,
  onNavigate,
}: {
  section: SectionId | null
  className: string
  onNavigate?: () => void
}) {
  const { lang, labels } = useChangelog()

  return (
    <nav aria-label={labels.language} className={`flex gap-1 rounded-full p-1 ${className}`}>
      {LANGUAGES.map((code) => (
        <Link
          key={code}
          to={`${previewPath('b', code)}${section ? `#${section}` : ''}`}
          lang={code}
          hrefLang={code}
          aria-current={code === lang ? 'page' : undefined}
          onClick={onNavigate}
          className="text-muted hover:text-heading aria-[current=page]:bg-cta aria-[current=page]:text-cta-ink rounded-full px-3.5 py-2 text-sm font-medium transition-colors"
        >
          {code.toUpperCase()}
          <span className="sr-only"> {LANGUAGE_NAMES[code]}</span>
        </Link>
      ))}
    </nav>
  )
}

function PdfButton({ className }: { className: string }) {
  const { labels } = useChangelog()

  return (
    <button
      type="button"
      aria-label={labels.savePdf}
      onClick={() => window.print()}
      className={`${pill} hover:text-brand ${className}`}
    >
      <Download aria-hidden="true" className="size-4" />
      PDF
    </button>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { labels } = useChangelog()
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label={labels.darkTheme}
      title={labels.darkTheme}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
      }}
      className="bg-card border-line hover:text-brand inline-flex size-11 items-center justify-center rounded-full border transition-colors"
    >
      <Icon key={theme} aria-hidden="true" className="theme-icon size-[18px]" />
    </button>
  )
}

function PhoneMenu({ active }: { active: SectionId | null }) {
  const { labels, cl } = useChangelog()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = () => dialogRef.current?.close()

  useEffect(() => {
    const wide = window.matchMedia(PHONE_MENU_QUERY)
    const onChange = () => {
      if (wide.matches) dialogRef.current?.close()
    }
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  const range = (id: ChangelogSectionId) =>
    id === 'projects' || id === 'experience' || id === 'education' ? cl.menuRange[id] : null

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className={`${pill} bg-card border-line hover:text-brand border`}
      >
        <Menu aria-hidden="true" className="size-[18px]" />
        {cl.menu}
      </button>

      <dialog ref={dialogRef} aria-label={labels.sectionsNav} className="nav-overlay">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="font-mono text-[15px] font-medium">stas/changelog</span>
          <button
            type="button"
            onClick={close}
            className={`${pill} bg-card border-line hover:text-brand border`}
          >
            <X aria-hidden="true" className="size-[18px]" />
            {labels.closeMenu}
          </button>
        </div>

        <div className="bg-card mx-4 flex flex-col gap-1 rounded-[20px] p-2 shadow-[0_12px_32px_rgba(10,16,28,0.14)]">
          <nav aria-label={labels.sectionsNav}>
            <ul className="flex flex-col">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={id === active ? 'location' : undefined}
                    onClick={close}
                    className="hover:bg-inset aria-[current=location]:text-brand flex min-h-12 items-center justify-between gap-4 rounded-xl px-4 py-3 text-lg font-medium transition-colors"
                  >
                    {labels.sections[id]}
                    {range(id) && (
                      <span className="text-muted font-mono text-[13px] font-normal">
                        {range(id)}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-line mt-1 flex flex-wrap items-center justify-between gap-2 border-t px-2 pt-3 pb-2">
            <LanguageSwitch section={active} className="bg-inset" onNavigate={close} />
            <PdfButton className="bg-inset" />
          </div>
        </div>
      </dialog>
    </div>
  )
}
