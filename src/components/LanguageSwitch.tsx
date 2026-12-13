import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/language-context.ts'
import { LANGUAGE_NAMES, LANGUAGES, langPath } from '../i18n/languages.ts'
import type { SectionId } from '../sections.ts'

export function LanguageSwitch({ section }: { section: SectionId | null }) {
  const { lang, labels } = useLanguage()

  return (
    <nav aria-label={labels.language} className="flex gap-2">
      {LANGUAGES.map((code) => (
        <Link
          key={code}
          to={`${langPath(code)}${section ? `#${section}` : ''}`}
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
