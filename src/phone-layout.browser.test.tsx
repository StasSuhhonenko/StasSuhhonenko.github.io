import '@fontsource-variable/exo-2'
import '@fontsource-variable/tektur'
import './index.css'
import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { LANGUAGES } from './i18n/languages.ts'
import { TestPage } from './TestPage.tsx'

afterEach(() => {
  cleanup()
  document.documentElement.classList.remove('dark')
})

function isPanel(element: Element) {
  const style = getComputedStyle(element)
  return (
    style.backgroundImage !== 'none' ||
    style.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
    // Ruled rows keep a top hairline, so a panel is told apart by its side border.
    parseFloat(style.borderLeftWidth) > 0 ||
    style.boxShadow !== 'none'
  )
}

function isVisuallyHidden(element: Element) {
  const box = element.getBoundingClientRect()
  return box.width <= 1 && box.height <= 1
}

describe.each(LANGUAGES.flatMap((lang) => [false, true].map((dark) => [lang, dark] as const)))(
  'phone layout at 390px (%s, dark: %s)',
  (lang, dark) => {
    function renderPage() {
      document.documentElement.classList.toggle('dark', dark)
      return render(<TestPage lang={lang} />)
    }

    it('runs at phone width', () => {
      expect(window.innerWidth).toBe(390)
    })

    it('keeps only the nav bar and the hero as panels', () => {
      const { container } = renderPage()
      const blocks = container.querySelectorAll(
        '#about .glass, #projects article, #experience article, #education .glass',
      )
      expect(blocks.length).toBeGreaterThan(5)
      for (const block of blocks) expect(isPanel(block), block.className).toBe(false)

      const panels = [...container.querySelectorAll('.glass, header')].filter(isPanel)
      expect(panels).toEqual([container.querySelector('.bar'), container.querySelector('header')])
    })

    it('hides project details visually but keeps them in the page', () => {
      const { container } = renderPage()
      const pipeline = container.querySelector('#projects ol')!
      expect(isVisuallyHidden(pipeline)).toBe(true)
      expect(getComputedStyle(pipeline).display).not.toBe('none')
    })

    it('does not scroll sideways', () => {
      renderPage()
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth)
    })
  },
)
