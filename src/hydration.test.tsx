import { act } from 'react'
import { hydrateRoot, type Root } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import { LANGUAGES, type Lang } from './i18n/languages.ts'
import { resumes } from './data/resume.ts'

// Lets React's act() work outside a testing-library render.
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

// Browser APIs the effects use that jsdom doesn't have.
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

function Page({ lang }: { lang: Lang }) {
  return (
    <MemoryRouter>
      <LanguageProvider lang={lang}>
        <App />
      </LanguageProvider>
    </MemoryRouter>
  )
}

// A live hydrated root keeps scheduling work after jsdom is torn down.
const hydratedRoots: Root[] = []

afterEach(() => {
  act(() => hydratedRoots.splice(0).forEach((root) => root.unmount()))
  document.body.innerHTML = ''
  document.documentElement.classList.remove('dark')
})

describe.each(LANGUAGES)('prerendered %s page', (lang) => {
  it('contains the resume without running any client code', () => {
    const html = renderToString(<Page lang={lang} />)
    expect(html).toContain(resumes[lang].basics.headline)
    expect(html).toContain(resumes[lang].experience[0]!.company)
  })

  it.each([false, true])('hydrates without a mismatch (dark theme: %s)', async (dark) => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<Page lang={lang} />)
    document.body.append(container)
    document.documentElement.classList.toggle('dark', dark)

    const errors: unknown[] = []
    await act(async () => {
      hydratedRoots.push(
        hydrateRoot(container, <Page lang={lang} />, {
          onRecoverableError: (error) => errors.push(error),
        }),
      )
    })

    expect(errors).toEqual([])
    const toggle = container.querySelector('button[aria-pressed]')
    expect(toggle?.getAttribute('aria-pressed')).toBe(String(dark))
  })
})
