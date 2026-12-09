import { langPath, type Lang } from '../i18n/languages.ts'

export const CANDIDATES = ['a', 'b'] as const

export type Candidate = (typeof CANDIDATES)[number]

export function previewPath(candidate: Candidate, lang: Lang): string {
  return `/preview/${candidate}${langPath(lang)}`
}
