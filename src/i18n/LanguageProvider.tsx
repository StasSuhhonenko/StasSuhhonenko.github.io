import { useMemo, type ReactNode } from 'react'
import { resumes } from '../data/resume.ts'
import { labels } from './labels.ts'
import { LanguageContext, type LanguageContextValue } from './language-context.ts'
import type { Lang } from './languages.ts'

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo<LanguageContextValue>(
    () => ({ lang, labels: labels[lang], resume: resumes[lang] }),
    [lang],
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}
