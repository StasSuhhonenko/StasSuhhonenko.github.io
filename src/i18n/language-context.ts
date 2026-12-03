import { createContext, useContext } from 'react'
import type { Resume } from '../data/types.ts'
import type { Labels } from './labels.ts'
import type { Lang } from './languages.ts'

export type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** The page's own words in the current language. */
  labels: Labels
  /** The resume in the current language. */
  resume: Resume
}

/*
 * The context and its hook live in this .ts file; the provider component lives
 * in LanguageProvider.tsx. Keeping component files to components only lets
 * Vite's Fast Refresh update them in place while you edit (the Oxlint rule
 * `react/only-export-components` checks this).
 */
export const LanguageContext = createContext<LanguageContextValue | null>(null)

/** The current language, its labels and resume. Use inside <LanguageProvider>. */
export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage() must be used inside <LanguageProvider>')
  return value
}
