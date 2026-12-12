import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { hydrateRoot, type Root } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { resumes } from '../../data/resume.ts'
import { LanguageProvider } from '../../i18n/LanguageProvider.tsx'
import { LANGUAGES, type Lang } from '../../i18n/languages.ts'
import StarfieldApp from './App.tsx'
import { content } from './content.ts'
import { filledSegments, railColors } from './design.ts'
import { starfieldLabels } from './labels.ts'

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

function Page({ lang }: { lang: Lang }) {
  return (
    <MemoryRouter>
      <LanguageProvider lang={lang}>
        <StarfieldApp />
      </LanguageProvider>
    </MemoryRouter>
  )
}

// cleanup() only unmounts render() roots; a live hydrated root keeps scheduling work after jsdom is torn down.
const hydratedRoots: Root[] = []

afterEach(() => {
  act(() => hydratedRoots.splice(0).forEach((root) => root.unmount()))
  cleanup()
  document.body.innerHTML = ''
  document.documentElement.classList.remove('dark')
})

describe.each(LANGUAGES)('Starfield preview in %s', (lang) => {
  const sf = starfieldLabels[lang]

  it('prerenders the resume and the overlay content', () => {
    const html = renderToString(<Page lang={lang} />)
    expect(html).toContain(resumes[lang].basics.headline)
    expect(html).toContain(resumes[lang].experience[0]!.company)
    expect(html).toContain(content[lang].availability)
    expect(html).toContain(content[lang].pipeline.steps.at(-1))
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
    const toggle = container.querySelector(
      `button[aria-label="${dark ? sf.lightTheme : sf.darkTheme}"]`,
    )
    expect(toggle?.textContent).toBe(dark ? sf.themeLight : sf.themeDark)
  })

  it('marks only the native language, in its visible text', () => {
    render(<Page lang={lang} />)
    const native = resumes[lang].languages.find(
      (language) => language.name === content[lang].nativeLanguage,
    )
    expect(native).toBeDefined()
    expect(screen.getByText(`${native!.name}, ${native!.label.toLowerCase()}`)).toBeDefined()
  })
})

describe('Starfield nav bar', () => {
  function burger() {
    return document.querySelector<HTMLButtonElement>('button[aria-controls="sf-menu sf-tools"]')!
  }

  it('opens and closes with the burger, a menu link and Escape', () => {
    render(<Page lang="en" />)
    expect(burger().getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(burger())
    expect(burger().getAttribute('aria-expanded')).toBe('true')
    expect(burger().textContent).toBe('Close')

    fireEvent.click(screen.getByRole('link', { name: 'Projects' }))
    expect(burger().getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(burger())
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(burger().getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(burger())
  })
})

describe('Starfield collapsible lists', () => {
  const isHidden = (toggle: HTMLElement) =>
    document
      .getElementById(toggle.getAttribute('aria-controls')!)!
      .className.split(' ')
      .includes('not-print:hidden')

  it('prerenders both lists closed', () => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<Page lang="en" />)
    document.body.append(container)

    for (const name of ['Show 3 course projects', 'Show 4 courses']) {
      const toggle = screen.getByRole('button', { name })
      expect(toggle.getAttribute('aria-expanded')).toBe('false')
      expect(isHidden(toggle)).toBe(true)
    }
  })

  it('opens and closes with its toggle, changing aria-expanded and the label', () => {
    render(<Page lang="ru" />)
    const toggle = screen.getByRole('button', { name: 'Показать 4 курса' })

    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(toggle.textContent).toBe('Скрыть курсы')
    expect(isHidden(toggle)).toBe(false)

    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(toggle.textContent).toBe('Показать 4 курса')
    expect(isHidden(toggle)).toBe(true)
  })
})

describe('Starfield labels', () => {
  it('counts course projects and courses in each language', () => {
    expect(starfieldLabels.en.showCourseProjects(1)).toBe('Show 1 course project')
    expect(starfieldLabels.en.showCourses(4)).toBe('Show 4 courses')
    expect(starfieldLabels.ru.showCourseProjects(3)).toBe('Показать 3 учебных проекта')
    expect(starfieldLabels.ru.showCourseProjects(5)).toBe('Показать 5 учебных проектов')
    expect(starfieldLabels.ru.showCourses(21)).toBe('Показать 21 курс')
  })
})

describe('Starfield design helpers', () => {
  it('fills one meter segment per CEFR step', () => {
    expect(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(filledSegments)).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('rotates the rail colours by section', () => {
    expect(railColors(0)).toEqual({
      cap: 'bg-amber-fill',
      mid: 'bg-violet-fill',
      end: 'bg-cyan-fill',
    })
    expect(railColors(2)).toEqual({
      cap: 'bg-cyan-fill',
      mid: 'bg-amber-fill',
      end: 'bg-violet-fill',
    })
    expect(railColors(3)).toEqual(railColors(0))
  })
})
