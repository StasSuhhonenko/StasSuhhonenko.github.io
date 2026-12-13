import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { resumes } from '../data/resume.ts'
import type { Language } from '../data/types.ts'
import { LanguageContext } from '../i18n/language-context.ts'
import { labels } from '../i18n/labels.ts'
import { LANGUAGES, type Lang } from '../i18n/languages.ts'
import { Languages } from './Languages.tsx'

afterEach(cleanup)

function renderList(languages: Language[], lang: Lang = 'en') {
  return render(
    <LanguageContext.Provider value={{ lang, labels: labels[lang], resume: resumes[lang] }}>
      <Languages languages={languages} />
    </LanguageContext.Provider>,
  )
}

describe('Languages', () => {
  it('fills one meter segment per CEFR step', () => {
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
    const { container } = renderList(
      levels.map((level) => ({ name: `Lang ${level}`, level, label: level })),
    )
    const filled = [...container.querySelectorAll('li')].map(
      (row) => row.querySelectorAll('[data-filled="true"]').length,
    )
    expect(filled).toEqual([1, 2, 3, 4, 5, 6])
  })

  it.each(LANGUAGES)('shows the level label only on the native row (%s)', (lang) => {
    const { languages } = resumes[lang]
    renderList(languages, lang)

    const native = languages.filter((language) => language.native)
    expect(native).toHaveLength(1)
    const [first] = native
    expect(screen.getByText(`${first!.name}, ${first!.label.toLowerCase()}`)).toBeDefined()

    for (const other of languages.filter((language) => !language.native)) {
      expect(screen.getByText(`, ${other.label}`).className).toContain('sr-only')
    }
  })
})
