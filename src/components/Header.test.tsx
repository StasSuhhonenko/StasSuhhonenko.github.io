import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { Basics } from '../data/types.ts'
import { Header } from './Header.tsx'

const basics: Basics = {
  name: 'Mari Maasikas',
  headline: 'Frontend Developer',
  location: 'Tartu, Estonia',
  email: 'mari@example.com',
  linkedin: 'https://www.linkedin.com/in/mari/',
  github: 'https://github.com/mari',
}

// Each render() adds to the same jsdom page; clear it so tests don't see each other's output.
afterEach(cleanup)

describe('Header', () => {
  it('renders without a photo', () => {
    const { container } = render(<Header basics={basics} />)

    expect(container.querySelector('img')).toBeNull()
    // The name is still the page's main heading, and the contact links are there.
    expect(screen.getByRole('heading', { level: 1, name: 'Mari Maasikas' })).toBeDefined()
    // Checked by address, not by text: jsdom loads no CSS, so the print-only
    // text (`hidden print:inline`) would count as visible and join the link names.
    const addresses = screen.getAllByRole('link').map((link) => link.getAttribute('href'))
    expect(addresses).toEqual([
      'mailto:mari@example.com',
      'https://www.linkedin.com/in/mari/',
      'https://github.com/mari',
    ])
  })

  it('renders the photo when there is one', () => {
    const { container } = render(<Header basics={{ ...basics, photo: '/photo.jpg' }} />)

    const photo = container.querySelector('img')
    expect(photo?.getAttribute('src')).toBe('/photo.jpg')
    // alt="": screen readers skip the photo, since the name right next to it says who it is.
    expect(photo?.getAttribute('alt')).toBe('')
    expect(screen.getByRole('heading', { level: 1, name: 'Mari Maasikas' })).toBeDefined()
  })
})
