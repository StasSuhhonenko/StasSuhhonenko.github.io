import { describe, expect, it } from 'vitest'
// `?raw` makes Vite hand over the file's text instead of treating it as a page.
import indexHtml from '../index.html?raw'
import { resumes } from './data/resume.ts'

/*
 * The link-preview tags in index.html are static text: crawlers from LinkedIn,
 * Slack and the like don't run our JavaScript. So nothing updates them when the
 * resume changes, and a new headline could silently leave old previews behind.
 * These tests tie them to the English resume.
 */
const doc = new DOMParser().parseFromString(indexHtml, 'text/html')

/** The `content` of a <meta property="…"> (Open Graph) or <meta name="…"> tag. */
function meta(key: string): string | null {
  const tag = doc.querySelector(`meta[property="${key}"], meta[name="${key}"]`)
  return tag?.getAttribute('content') ?? null
}

describe('index.html link previews', () => {
  const { name, headline } = resumes.en.basics
  const siteUrl = doc.querySelector('link[rel="canonical"]')?.getAttribute('href')

  it('titles the page with the name and headline from the resume', () => {
    expect(doc.title).toBe(`${name} — ${headline}`)
    expect(meta('og:title')).toBe(doc.title)
  })

  it('uses one description for search results and previews', () => {
    expect(meta('description')).toBeTruthy()
    expect(meta('og:description')).toBe(meta('description'))
  })

  it('gives the site address as an absolute https URL', () => {
    expect(siteUrl).toMatch(/^https:\/\/.+\/$/)
    expect(meta('og:url')).toBe(siteUrl)
  })

  it('points the preview image at an absolute URL on the site, with its size', () => {
    // Crawlers can't resolve "/og-image.jpg" against the page: it must be absolute.
    expect(meta('og:image')).toBe(`${siteUrl}og-image.jpg`)
    expect(meta('og:image:width')).toBe('1200')
    expect(meta('og:image:height')).toBe('630')
    expect(meta('og:image:alt')).toBeTruthy()
    expect(meta('twitter:card')).toBe('summary_large_image')
  })
})
