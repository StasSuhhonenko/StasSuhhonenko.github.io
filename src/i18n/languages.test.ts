import { describe, expect, it } from 'vitest'
import { isLang, langPath } from './languages.ts'

describe('langPath', () => {
  it('puts English at the root and the others in their own folder', () => {
    expect(langPath('en')).toBe('/')
    expect(langPath('et')).toBe('/et/')
    expect(langPath('ru')).toBe('/ru/')
  })
})

describe('isLang', () => {
  it('accepts only the site languages', () => {
    expect(isLang('et')).toBe(true)
    expect(isLang('de')).toBe(false)
    expect(isLang(undefined)).toBe(false)
  })
})
