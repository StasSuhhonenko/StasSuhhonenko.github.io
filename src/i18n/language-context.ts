import { createContext, useContext } from 'react'
import type { Resume } from '../data/types.ts'
import type { Labels } from './labels.ts'
import type { Lang } from './languages.ts'

export type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  labels: Labels
  resume: Resume
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage() must be used inside <LanguageProvider>')
  return value
}
