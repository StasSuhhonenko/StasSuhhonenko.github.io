import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { resumes } from '../../data/resume.ts'
import { labels } from '../../i18n/labels.ts'
import { LanguageProvider } from '../../i18n/LanguageProvider.tsx'
import { LANGUAGES, type Lang } from '../../i18n/languages.ts'
import ChangelogApp from './App.tsx'
import { content } from './content.ts'
import { formatRange } from './design.ts'
import { changelogLabels } from './labels.ts'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }) as unknown as MediaQueryList

beforeAll(() => {
  // jsdom has no modal dialogs; these are enough to test the open state.
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
    this.open = true
  }
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
    this.open = false
  }
})

function Page({ lang }: { lang: Lang }) {
  return (
    <MemoryRouter>
      <LanguageProvider lang={lang}>
        <ChangelogApp />
      </LanguageProvider>
    </MemoryRouter>
  )
}

afterEach(() => {
  cleanup()
  document.body.innerHTML = ''
  document.documentElement.classList.remove('dark')
})

describe.each(LANGUAGES)('Changelog preview in %s', (lang) => {
  it('prerenders the resume and the overlay content', () => {
    const html = renderToString(<Page lang={lang} />)
    expect(html).toContain(resumes[lang].basics.headline)
    expect(html).toContain(resumes[lang].experience[0]!.company)
    expect(html).toContain(content[lang].lede)
    expect(html).toContain(content[lang].projectsRelease.title)
  })

  it.each([false, true])('hydrates without a mismatch (dark theme: %s)', async (dark) => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<Page lang={lang} />)
    document.body.append(container)
    document.documentElement.classList.toggle('dark', dark)

    const errors: unknown[] = []
    await act(async () => {
      hydrateRoot(container, <Page lang={lang} />, {
        onRecoverableError: (error) => errors.push(error),
      })
    })

    expect(errors).toEqual([])
    const toggle = container.querySelector('button[aria-pressed]')
    expect(toggle?.getAttribute('aria-pressed')).toBe(String(dark))
  })

  it('has a job entry with one change kind per highlight for every job', () => {
    for (const job of resumes[lang].experience) {
      const overlay = content[lang].jobs[job.company]
      expect(overlay, job.company).toBeDefined()
      expect(overlay!.kinds).toHaveLength(job.highlights.length)
    }
  })

  it('keeps the classic section names as the headings', () => {
    render(<Page lang={lang} />)
    for (const id of ['projects', 'experience', 'education', 'skills', 'languages'] as const) {
      expect(
        screen.getByRole('heading', { level: 2, name: labels[lang].sections[id] }),
      ).toBeDefined()
    }
  })
})

describe('Changelog phone menu', () => {
  it('opens as a dialog and closes on a link tap', () => {
    render(<Page lang="en" />)
    const dialog = document.querySelector('dialog')!
    expect(dialog.open).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
    expect(dialog.open).toBe(true)

    fireEvent.click(within(dialog).getByRole('link', { name: /^Experience/ }))
    expect(dialog.open).toBe(false)
  })

  it('shows the version range next to the release sections', () => {
    render(<Page lang="en" />)
    const dialog = document.querySelector('dialog')!
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const row = within(dialog).getByRole('link', { name: /^Experience/ })
    expect(row.textContent).toBe(`Experience${changelogLabels.en.menuRange.experience}`)
  })
})

describe('Changelog content', () => {
  it('lists the promotion first, tagged Promoted', () => {
    render(<Page lang="en" />)
    const lesta = screen.getByRole('heading', { name: 'Historical Consultant at Lesta Games' })
    const card = lesta.closest('article')!
    const first = within(card).getAllByRole('listitem')[0]!
    expect(first.textContent).toBe(`Promoted${content.en.jobs['Lesta Games']!.promoted}`)
  })

  it('writes periods with an arrow', () => {
    expect(formatRange({ start: '2023-04', end: '2026-03' }, 'en', 'present')).toBe(
      'Apr 2023 → Mar 2026',
    )
    expect(formatRange({ start: '2022-12', end: '2022-12' }, 'en', 'present')).toBe('Dec 2022')
    expect(formatRange({ start: '2026-01' }, 'en', 'present')).toBe('Jan 2026 → present')
  })
})
