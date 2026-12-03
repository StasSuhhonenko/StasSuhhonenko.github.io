import type { Period, YearMonth } from '../data/types.ts'

/**
 * "2023-04" → "Apr 2023" (en), "apr 2023" (et), "апр. 2023 г." (ru).
 *
 * The browser's built-in Intl API knows every language's month names, so the
 * resume files store dates once, in ISO format, and never need translating.
 */
export function formatYearMonth(value: YearMonth, locale: string): string {
  const year = Number(value.slice(0, 4))
  const month = Number(value.slice(5, 7))

  // timeZone 'UTC' on both sides: a Date built in local time could slip into
  // the previous month in time zones west of UTC.
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(Date.UTC(year, month - 1, 1))
}

/**
 * "Apr 2023 – Mar 2026", "Apr 2023 – present" (no end), or just "Dec 2022"
 * when a position started and ended in the same month.
 */
export function formatPeriod({ start, end }: Period, locale: string, presentLabel: string): string {
  const from = formatYearMonth(start, locale)
  if (end === start) return from
  return `${from} – ${end ? formatYearMonth(end, locale) : presentLabel}`
}
