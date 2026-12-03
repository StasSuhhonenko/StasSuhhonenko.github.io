import { useLanguage } from '../i18n/language-context.ts'
import { LANGUAGE_NAMES, LANGUAGES } from '../i18n/languages.ts'

/**
 * EN / ET / RU buttons. `aria-pressed` tells screen readers which one is
 * active. Each button also contains its full name ("Eesti") as screen-reader-only
 * text, read in its own language thanks to the `lang` attribute. The visible
 * code stays part of the name, so voice control ("click ET") still works.
 */
export function LanguageSwitch() {
  const { lang, setLang, labels } = useLanguage()

  return (
    <div
      role="group"
      aria-label={labels.language}
      className="inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200"
    >
      {LANGUAGES.map((code) => {
        const active = code === lang
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={`focus-visible:outline-accent-600 rounded-full px-3 py-1 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              active ? 'bg-accent-600 text-white' : 'hover:text-accent-700 text-slate-500'
            }`}
          >
            {code.toUpperCase()}
            <span className="sr-only"> {LANGUAGE_NAMES[code]}</span>
          </button>
        )
      })}
    </div>
  )
}
