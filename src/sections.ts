import type { Labels } from './i18n/labels.ts'

export type SectionId = keyof Labels['sections']

/** The page sections, in order. Languages is a list in the hero, not a section. */
export const SECTION_IDS = [
  'about',
  'skills',
  'projects',
  'experience',
  'education',
] as const satisfies readonly SectionId[]

export type PageSectionId = (typeof SECTION_IDS)[number]
