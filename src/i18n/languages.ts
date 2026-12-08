export const LANGUAGES = ['en', 'et', 'ru'] as const

export type Lang = (typeof LANGUAGES)[number]

export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: 'English',
  et: 'Eesti',
  ru: 'Русский',
}

export const OG_LOCALES: Record<Lang, string> = {
  en: 'en_US',
  et: 'et_EE',
  ru: 'ru_RU',
}

export const SITE_URL = 'https://stassuhhonenko.github.io'

export function isLang(value: unknown): value is Lang {
  return LANGUAGES.includes(value as Lang)
}

/** Must match the paths in the `?lang=` redirect script in index.html. */
export function langPath(lang: Lang): string {
  return lang === 'en' ? '/' : `/${lang}/`
}
