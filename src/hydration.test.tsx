import { act } from 'react'
import { hydrateRoot, type Root } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it } from 'vitest'
import { resumes } from './data/resume.ts'
import { labels } from './i18n/labels.ts'
import { LANGUAGES } from './i18n/languages.ts'
import { TestPage } from './TestPage.tsx'

// A live hydrated root keeps scheduling work after jsdom is torn down.
const hydratedRoots: Root[] = []

afterEach(() => {
  act(() => hydratedRoots.splice(0).forEach((root) => root.unmount()))
  document.body.innerHTML = ''
  document.documentElement.classList.remove('dark')
})

describe.each(LANGUAGES)('prerendered %s page', (lang) => {
  const resume = resumes[lang]
  const l = labels[lang]

  it('contains the resume without running any client code', () => {
    const html = renderToString(<TestPage lang={lang} />)
    expect(html).toContain(resume.basics.headline)
    expect(html).toContain(resume.basics.availability)
    expect(html).toContain(resume.experience[0]!.company)
  })

  it.each([false, true])('hydrates without a mismatch (dark theme: %s)', async (dark) => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<TestPage lang={lang} />)
    document.body.append(container)
    document.documentElement.classList.toggle('dark', dark)

    const errors: unknown[] = []
    await act(async () => {
      hydratedRoots.push(
        hydrateRoot(container, <TestPage lang={lang} />, {
          onRecoverableError: (error) => errors.push(error),
        }),
      )
    })

    expect(errors).toEqual([])
    const toggle = container.querySelector(
      `button[aria-label="${dark ? l.lightTheme : l.darkTheme}"]`,
    )
    expect(toggle?.textContent).toBe(dark ? l.themeLight : l.themeDark)
  })
})
