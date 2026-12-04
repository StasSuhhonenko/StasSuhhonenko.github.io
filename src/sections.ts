import type { Labels } from './i18n/labels.ts'

/**
 * A section's id: its anchor (`#experience`) and its key in `labels.sections`.
 * Deriving the type from the labels means a section can't exist without a
 * translated name.
 */
export type SectionId = keyof Labels['sections']

/** The resume sections in page order — the navbar lists them in this order. */
export const SECTION_IDS = [
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'languages',
] as const satisfies readonly SectionId[]
