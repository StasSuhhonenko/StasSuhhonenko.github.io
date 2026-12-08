import type { Period, YearMonth } from '../data/types.ts'

export function formatYearMonth(value: YearMonth, locale: string): string {
  const year = Number(value.slice(0, 4))
  const month = Number(value.slice(5, 7))

  // UTC on both sides, or the month slips back by one west of UTC.
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(Date.UTC(year, month - 1, 1))
}

export function formatPeriod({ start, end }: Period, locale: string, presentLabel: string): string {
  const from = formatYearMonth(start, locale)
  if (end === start) return from
  return `${from} – ${end ? formatYearMonth(end, locale) : presentLabel}`
}
