import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { TestPage } from '../TestPage.tsx'
import { MENU_ID, TOOLS_ID } from './NavBar.tsx'

afterEach(cleanup)

function burger() {
  return document.querySelector<HTMLButtonElement>(
    `button[aria-controls="${MENU_ID} ${TOOLS_ID}"]`,
  )!
}

describe('NavBar', () => {
  it('opens and closes with the burger, a menu link and Escape', () => {
    render(<TestPage lang="en" />)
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

  it('links the five sections, without Languages', () => {
    render(<TestPage lang="en" />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    const hrefs = [...nav.querySelectorAll('a')].map((link) => link.getAttribute('href'))
    expect(hrefs).toEqual(['#about', '#skills', '#projects', '#experience', '#education'])
  })
})
