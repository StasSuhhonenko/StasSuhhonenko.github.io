/** The site's languages. Adding one here makes the compiler ask for its labels and resume. */
export const LANGUAGES = ['en', 'et', 'ru'] as const

/** 'en' | 'et' | 'ru' — derived from the array above, so the two can never disagree. */
export type Lang = (typeof LANGUAGES)[number]

/** Each language's name in that language, for the switch buttons. */
export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: 'English',
  et: 'Eesti',
  ru: 'Русский',
}

/** A type guard: inside `if (isLang(x))`, TypeScript treats `x` as `Lang`. */
export function isLang(value: unknown): value is Lang {
  return LANGUAGES.includes(value as Lang)
}

type DetectInput = {
  /** `location.search`, e.g. "?lang=et". */
  search: string
  /** The choice saved in localStorage, if any. */
  stored: string | null
  /** `navigator.languages`, e.g. ["et-EE", "en-US"]. */
  browserLanguages: readonly string[]
}

/**
 * Picks the page language, first match wins:
 * 1. `?lang=` in the URL — a link sent to someone opens in that language;
 * 2. the visitor's earlier choice, saved in localStorage;
 * 3. the browser's preferred languages ("et-EE" counts as "et");
 * 4. English.
 *
 * It takes plain values instead of reading `window` itself, so tests can call it
 * with any combination of inputs (see languages.test.ts).
 */
export function detectLanguage({ search, stored, browserLanguages }: DetectInput): Lang {
  const fromUrl = new URLSearchParams(search).get('lang')
  if (isLang(fromUrl)) return fromUrl

  if (isLang(stored)) return stored

  for (const tag of browserLanguages) {
    const base = tag.split('-')[0]?.toLowerCase()
    if (isLang(base)) return base
  }

  return 'en'
}
