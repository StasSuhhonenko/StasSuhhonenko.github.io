import type { Period } from '../../data/types.ts'
import { formatYearMonth } from '../../lib/dates.ts'
import type { SectionId } from '../../sections.ts'
import type { ChangeKind } from './content.ts'

/** Page order, used on phones and tablets, where the cards stack in this order. */
export const SECTION_IDS = [
  'projects',
  'experience',
  'education',
  'skills',
  'languages',
] as const satisfies readonly SectionId[]

export type ChangelogSectionId = (typeof SECTION_IDS)[number]

/**
 * On desktop, Skills and Languages sit in the left column above the fold. Listed first, so
 * useActiveSection only picks them when nothing in the main column has reached the reading line.
 */
export const DESKTOP_SECTION_ORDER = [
  'skills',
  'languages',
  'projects',
  'experience',
  'education',
] as const satisfies readonly SectionId[]

export const KIND_CLASSES: Record<ChangeKind, string> = {
  added: 'bg-tag text-tag-ink',
  shipped: 'bg-info text-info-ink',
  ci: 'bg-info text-info-ink',
  promoted: 'bg-promo text-promo-ink',
}

/** `formatPeriod` with an arrow, as the design writes periods. */
export function formatRange({ start, end }: Period, locale: string, presentLabel: string): string {
  const from = formatYearMonth(start, locale)
  if (end === start) return from
  return `${from} → ${end ? formatYearMonth(end, locale) : presentLabel}`
}
