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
            className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200"
          >
            <div>
              <p className="font-semibold text-slate-900">{language.name}</p>
              <p className="text-sm text-slate-500">{language.label}</p>
            </div>
            <span className="bg-accent-600 rounded-full px-2.5 py-1 text-xs font-semibold text-white">
              {language.level}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
