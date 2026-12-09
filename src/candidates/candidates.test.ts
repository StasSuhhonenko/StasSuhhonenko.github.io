import { describe, expect, it } from 'vitest'
import { previewPath } from './candidates.ts'

describe('previewPath', () => {
  it('mirrors the live language paths under the candidate folder', () => {
    expect(previewPath('a', 'en')).toBe('/preview/a/')
    expect(previewPath('a', 'et')).toBe('/preview/a/et/')
    expect(previewPath('b', 'ru')).toBe('/preview/b/ru/')
  })
})
