import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { LANGUAGE_NAMES, LANGUAGES } from '../../i18n/languages.ts'
import type { SectionId } from '../../sections.ts'
import { useTheme } from '../../theme/useTheme.ts'
import { previewPath } from '../candidates.ts'
import { SECTION_IDS } from './design.ts'
import { useStarfield } from './useStarfield.ts'

/** Must match `--breakpoint-desk` in starfield.css. */
const DESK_QUERY = '(min-width: 68.8rem)'
const MENU_ID = 'sf-menu'
const TOOLS_ID = 'sf-tools'

export function NavBar() {
  const { labels, sf } = useStarfield()
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const desk = window.matchMedia(DESK_QUERY)
    const onDesk = () => {
      if (desk.matches) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      burgerRef.current?.focus()
    }
    desk.addEventListener('change', onDesk)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      desk.removeEventListener('change', onDesk)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const collapsed = open ? 'max-desk:flex' : 'max-desk:hidden'

  return (
    <div className="sticky top-3 z-[5] mx-auto max-w-[1200px] px-6 pt-3.5 max-sm:top-2 max-sm:px-3 max-sm:pt-2.5 print:hidden">
      <div className="glass bar flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[28px_8px_28px_8px] px-4 py-2 max-sm:gap-x-2 max-sm:gap-y-1.5 max-sm:px-2.5 max-sm:py-1.5">
        <span className="font-display desk:hidden mr-auto inline-flex min-h-11 items-center text-lg font-bold tracking-[.14em]">
          SS
        </span>

        <nav
          id={MENU_ID}
          aria-label={labels.sectionsNav}
          className={`desk:mr-auto max-desk:order-3 max-desk:basis-full max-desk:flex-col flex flex-wrap ${collapsed}`}
        >
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === active ? 'location' : undefined}
              onClick={() => setOpen(false)}
              className="font-display text-nav hover:text-amber aria-[current=location]:text-amber inline-flex min-h-11 items-center px-3 text-[13px] font-medium tracking-[.08em] uppercase transition-colors aria-[current=location]:shadow-[inset_0_-2px_0_var(--color-amber)]"
            >
              {labels.sections[id]}
            </a>
          ))}
        </nav>

        <div
          id={TOOLS_ID}
          className={`max-desk:order-4 max-desk:basis-full max-desk:pt-1 max-desk:pb-2 flex flex-wrap gap-2 ${collapsed}`}
        >
          <LanguageSwitch section={active} />
          <button type="button" onClick={() => window.print()} className="btn">
            {labels.savePdf}
          </button>
        </div>

        <ThemeToggle />

        <button
          ref={burgerRef}
          type="button"
          aria-expanded={open}
          aria-controls={`${MENU_ID} ${TOOLS_ID}`}
          onClick={() => setOpen((value) => !value)}
          className="btn desk:hidden"
        >
          {open ? sf.menuClose : sf.menuOpen}
        </button>
      </div>
    </div>
  )
}

function LanguageSwitch({ section }: { section: SectionId | null }) {
  const { lang, labels } = useStarfield()

  return (
    <nav aria-label={labels.language} className="flex gap-2">
      {LANGUAGES.map((code) => (
        <Link
          key={code}
          to={`${previewPath('a', code)}${section ? `#${section}` : ''}`}
          lang={code}
          hrefLang={code}
          aria-current={code === lang ? 'page' : undefined}
          className={`btn px-3.5 ${code === lang ? 'btn-hot' : ''}`}
        >
          {code.toUpperCase()}
          <span className="sr-only"> {LANGUAGE_NAMES[code]}</span>
        </Link>
      ))}
    </nav>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { sf } = useStarfield()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      aria-label={isDark ? sf.lightTheme : sf.darkTheme}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
      }}
      className="btn"
    >
      {isDark ? sf.themeLight : sf.themeDark}
    </button>
  )
}
