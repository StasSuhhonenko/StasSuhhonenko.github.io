import type { Language } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { Section } from './Section.tsx'

type LanguagesProps = {
  languages: Language[]
}

/** Spoken languages as small tiles: name, level description and CEFR badge. */
export function Languages({ languages }: LanguagesProps) {
  const { labels } = useLanguage()

  return (
    <Section id="languages" title={labels.sections.languages}>
      <ul className="grid gap-3 sm:grid-cols-3">
        {languages.map((language) => (
          <li
            key={language.name}
            className="bg-inset ring-line border-line flex break-inside-avoid items-center justify-between gap-3 rounded-xl p-4 ring-1 print:border print:ring-0"
          >
            <div>
              <p className="text-heading font-semibold">{language.name}</p>
              <p className="text-muted text-sm">{language.label}</p>
            </div>
            <span className="bg-brand-fill rounded-full px-2.5 py-1 text-xs font-semibold text-white">
              {language.level}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
