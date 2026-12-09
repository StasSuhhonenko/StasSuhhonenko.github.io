import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CANDIDATES, previewPath } from '../src/candidates/candidates.ts'
import { resumes } from '../src/data/resume.ts'
import { LANGUAGES, OG_LOCALES, SITE_URL, langPath } from '../src/i18n/languages.ts'

function readPage(path: string) {
  const file = `dist${path}index.html`
  expect(existsSync(file), `${file} was not built`).toBe(true)
  const html = readFileSync(file, 'utf8')
  return { html, doc: new DOMParser().parseFromString(html, 'text/html') }
}

function meta(doc: Document, key: string): string | null {
  const tag = doc.querySelector(`meta[property="${key}"], meta[name="${key}"]`)
  return tag?.getAttribute('content') ?? null
}

function hreflangs(doc: Document): Record<string, string | null> {
  return Object.fromEntries(
    [...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [
      link.getAttribute('hreflang'),
      link.getAttribute('href'),
    ]),
  )
}

describe.each(LANGUAGES)('dist page for %s', (lang) => {
  const path = langPath(lang)
  const { html, doc } = readPage(path)
  const { name, headline, metaDescription } = resumes[lang].basics
  const url = `${SITE_URL}${path}`

  it('declares its language and the charset first', () => {
    expect(doc.documentElement.lang).toBe(lang)
    expect(html).toMatch(/^<!DOCTYPE html><html[^>]*><head><meta charset="UTF-8">/i)
    expect(html.match(/<meta charset=/gi)).toHaveLength(1)
  })

  it('contains the resume itself, not an empty root', () => {
    const root = doc.getElementById('root')
    expect(root?.textContent).toContain(headline)
    expect(root?.textContent).toContain(resumes[lang].experience[0]!.company)
  })

  it('has its own title, description and canonical URL', () => {
    expect(doc.title).toBe(`${name} — ${headline}`)
    expect(doc.querySelectorAll('title')).toHaveLength(1)
    expect(meta(doc, 'description')).toBe(metaDescription)
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(url)
  })

  it('has link-preview tags for this language', () => {
    expect(meta(doc, 'og:url')).toBe(url)
    expect(meta(doc, 'og:title')).toBe(doc.title)
    expect(meta(doc, 'og:description')).toBe(metaDescription)
    expect(meta(doc, 'og:locale')).toBe(OG_LOCALES[lang])
    expect(meta(doc, 'og:image')).toMatch(/^https:\/\//)
  })

  it('can be indexed', () => {
    expect(meta(doc, 'robots')).toBeNull()
  })

  it('links every language version, plus x-default', () => {
    expect(hreflangs(doc)).toEqual({
      ...Object.fromEntries(LANGUAGES.map((other) => [other, `${SITE_URL}${langPath(other)}`])),
      'x-default': `${SITE_URL}/`,
    })
  })
})

describe.each(
  CANDIDATES.flatMap((candidate) => LANGUAGES.map((lang) => [candidate, lang] as const)),
)('dist preview %s for %s', (candidate, lang) => {
  const { doc } = readPage(previewPath(candidate, lang))
  const { headline } = resumes[lang].basics
  const url = `${SITE_URL}${previewPath(candidate, lang)}`

  it('declares its language and contains the resume', () => {
    expect(doc.documentElement.lang).toBe(lang)
    const root = doc.getElementById('root')
    expect(root?.textContent).toContain(headline)
    expect(root?.textContent).toContain(resumes[lang].experience[0]!.company)
  })

  it('is kept out of search results', () => {
    expect(meta(doc, 'robots')).toBe('noindex')
    expect(hreflangs(doc)).toEqual({})
  })

  it('points its canonical and link-preview URL at itself', () => {
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(url)
    expect(meta(doc, 'og:url')).toBe(url)
  })
})
