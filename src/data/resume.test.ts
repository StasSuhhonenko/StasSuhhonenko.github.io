import { describe, expect, it } from 'vitest'
import { LANGUAGES } from '../i18n/languages.ts'
import { resumes } from './resume.ts'
import type { Period, YearMonth } from './types.ts'

/*
 * The type-check (`satisfies` in resume.ts) already proves every file is *a*
 * valid resume. It can't tell that a translation dropped a job, that a date was
 * mistyped in one language, or that a link points elsewhere. These tests do:
 * each translation must be the English resume with only the text changed.
 */

/** Fields that are not text to translate: they must be equal in every language. */
const SAME_IN_EVERY_LANGUAGE = new Set([
  'start',
  'end',
  'completed',
  'email',
  'linkedin',
  'github',
  'companyUrl',
  'codeUrl',
  'liveUrl',
  'photo',
  'image',
  'level',
])

/**
 * The resume with its translatable text blanked out: every key and list entry
 * stays, the language-neutral values stay, other strings become "string".
 * Two translations of the same resume give equal skeletons.
 */
function skeleton(value: unknown, key = ''): unknown {
  if (Array.isArray(value)) return value.map((item) => skeleton(item))
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, skeleton(v, k)]))
  }
  return SAME_IN_EVERY_LANGUAGE.has(key) ? value : typeof value
}

describe('resume files', () => {
  const translations = LANGUAGES.filter((lang) => lang !== 'en')

  // it.each runs the test once per language; %s in the name becomes the language.
  it.each(translations)('%s has the same entries, dates and links as English', (lang) => {
    expect(skeleton(resumes[lang])).toEqual(skeleton(resumes.en))
  })

  describe('dates', () => {
    // Checking English is enough: the test above makes the other files' dates equal.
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
      // "YYYY-MM" strings sort like the dates they stand for.
      for (const { start, end } of periods) {
        if (end) expect(end >= start, `${start} – ${end}`).toBe(true)
      }
    })
  })
})
