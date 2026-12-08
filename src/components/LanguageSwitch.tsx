import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/language-context.ts'
import { LANGUAGE_NAMES, LANGUAGES, langPath } from '../i18n/languages.ts'
import type { SectionId } from '../sections.ts'

export function LanguageSwitch({ section }: { section: SectionId | null }) {
  const { lang, labels } = useLanguage()

  return (
    <nav
      aria-label={labels.language}
      className="bg-card ring-line inline-flex rounded-full p-1 shadow-sm ring-1"
    >
      {LANGUAGES.map((code) => {
        const active = code === lang
        return (
          <Link
            key={code}
            to={`${langPath(code)}${section ? `#${section}` : ''}`}
            lang={code}
            hrefLang={code}
            aria-current={active ? 'page' : undefined}
            className={`focus-visible:outline-brand rounded-full px-3 py-1 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              active ? 'bg-brand-fill text-white' : 'hover:text-brand-hover text-muted'
            }`}
          >
            {code.toUpperCase()}
            <span className="sr-only"> {LANGUAGE_NAMES[code]}</span>
          </Link>
        )
      })}
    </nav>
  )
}
