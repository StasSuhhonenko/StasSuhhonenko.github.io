import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it } from 'vitest'
import { TestPage } from '../TestPage.tsx'

afterEach(() => {
  cleanup()
  document.body.innerHTML = ''
})

function isHidden(toggle: HTMLElement) {
  return document
    .getElementById(toggle.getAttribute('aria-controls')!)!
    .className.split(' ')
    .includes('not-print:hidden')
}

describe('Collapsible lists', () => {
  it('prerenders both lists closed', () => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<TestPage lang="en" />)
    document.body.append(container)

    for (const name of ['Show 3 course projects', 'Show 4 courses']) {
      const toggle = screen.getByRole('button', { name })
      expect(toggle.getAttribute('aria-expanded')).toBe('false')
      expect(isHidden(toggle)).toBe(true)
    }
  })

  it('opens and closes with its toggle, changing aria-expanded and the label', () => {
    render(<TestPage lang="ru" />)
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
