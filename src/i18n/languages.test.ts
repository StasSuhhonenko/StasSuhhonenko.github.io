import { describe, expect, it } from 'vitest'
import { detectLanguage } from './languages.ts'

// The values a first-time visitor with an English browser would have.
const nothingChosen = { search: '', stored: null, browserLanguages: ['en-US'] }

describe('detectLanguage', () => {
  it('uses ?lang= from the URL before anything else', () => {
    expect(detectLanguage({ search: '?lang=ru', stored: 'et', browserLanguages: ['et-EE'] })).toBe(
      'ru',
    )
  })

  it('uses the saved choice when the URL has no language', () => {
    expect(detectLanguage({ ...nothingChosen, stored: 'et' })).toBe('et')
  })

  it("uses the browser's languages when nothing was chosen", () => {
    expect(detectLanguage({ ...nothingChosen, browserLanguages: ['ru-RU'] })).toBe('ru')
  })

  it('takes the first browser language the site has', () => {
    expect(detectLanguage({ ...nothingChosen, browserLanguages: ['de-DE', 'et', 'ru'] })).toBe('et')
  })

  it('ignores region and letter case in browser languages', () => {
    expect(detectLanguage({ ...nothingChosen, browserLanguages: ['ET-ee'] })).toBe('et')
  })

  it('falls back to English when no language matches', () => {
    expect(detectLanguage({ ...nothingChosen, browserLanguages: ['de-DE', 'fi'] })).toBe('en')
    expect(detectLanguage({ ...nothingChosen, browserLanguages: [] })).toBe('en')
  })

  it('skips unknown values instead of trusting them', () => {
    // A hand-edited link or an old saved value must not break the page.
    expect(detectLanguage({ search: '?lang=de', stored: 'xx', browserLanguages: ['et-EE'] })).toBe(
      'et',
    )
  })
})
