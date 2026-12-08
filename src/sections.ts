import type { Labels } from './i18n/labels.ts'

export type SectionId = keyof Labels['sections']

export const SECTION_IDS = [
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'languages',
] as const satisfies readonly SectionId[]
