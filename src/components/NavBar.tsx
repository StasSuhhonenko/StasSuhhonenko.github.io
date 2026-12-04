import { useActiveSection } from '../hooks/useActiveSection.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { SECTION_IDS } from '../sections.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'
import { NavMenu } from './NavMenu.tsx'
import { PdfButton } from './PdfButton.tsx'
import { ThemeToggle } from './ThemeToggle.tsx'

/**
 * The sticky bar: section links on the left, page controls on the right.
 *
 * - `sticky top-0` keeps it at the top of the screen while the page scrolls.
 * - `bg-page/80 backdrop-blur` is the frosted look: the page colour at 80%
 *   opacity, with whatever scrolls underneath blurred.
 * - The bar spans the full width; its contents use the same `max-w-3xl` column
 *   as the resume, so they line up with the cards.
 * - From the `md` breakpoint (768px) the links show in a row; below it they
 *   fold into the ☰ menu (NavMenu).
 */
export function NavBar() {
  const { labels } = useLanguage()
  const active = useActiveSection(SECTION_IDS)

  return (
    <div className="border-line bg-page/80 sticky top-0 z-40 border-b backdrop-blur print:hidden">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
        <nav aria-label={labels.sectionsNav}>
          <ul className="hidden items-center md:flex">
            {SECTION_IDS.map((id) => {
              const isActive = id === active
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    // aria-current tells screen readers "you are here".
                    aria-current={isActive ? 'location' : undefined}
                    className={`focus-visible:outline-brand rounded-full px-2 py-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isActive ? 'bg-tag text-tag-ink' : 'text-muted hover:text-brand-hover'
                    }`}
                  >
                    {labels.sections[id]}
                  </a>
                </li>
              )
            })}
          </ul>
          <NavMenu active={active} />
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <PdfButton />
        </div>
      </div>
    </div>
  )
}
