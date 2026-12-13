import { describe, expect, it } from 'vitest'
import { LANGUAGES } from '../i18n/languages.ts'
import { resumes } from './resume.ts'
import type { Period, YearMonth } from './types.ts'

const SAME_IN_EVERY_LANGUAGE = new Set([
  'start',
  'end',
  'completed',
  'email',
  'linkedin',
  'github',
  'codeUrl',
  'liveUrl',
  'demoUrl',
  'photo',
  'image',
  'level',
])

function skeleton(value: unknown, key = ''): unknown {
  if (Array.isArray(value)) return value.map((item) => skeleton(item))
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, skeleton(v, k)]))
  }
  return SAME_IN_EVERY_LANGUAGE.has(key) ? value : typeof value
}

describe('resume files', () => {
  const translations = LANGUAGES.filter((lang) => lang !== 'en')

  it.each(translations)('%s has the same entries, dates and links as English', (lang) => {
    expect(skeleton(resumes[lang])).toEqual(skeleton(resumes.en))
  })

  it.each(LANGUAGES)('%s has an availability line and exactly one native language', (lang) => {
    const { basics, languages } = resumes[lang]
    expect(basics.availability.trim()).not.toBe('')
    expect(languages.filter((language) => language.native)).toHaveLength(1)
  })

  describe('dates', () => {
    const { experience, education, courses } = resumes.en
    const periods: Period[] = [...experience, ...education].map((entry) => entry.period)
    const dates: YearMonth[] = [
      ...periods.flatMap(({ start, end }) => (end ? [start, end] : [start])),
      ...courses.map((course) => course.completed),
    ]

    it.each(dates)('%s is a year and month, "YYYY-MM"', (date) => {
      expect(date).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
    })

    it('every period ends after it starts', () => {
      for (const { start, end } of periods) {
        if (end) expect(end >= start, `${start} – ${end}`).toBe(true)
      }
    })
  })
})
