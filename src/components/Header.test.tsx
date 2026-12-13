import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { Basics } from '../data/types.ts'
import { Header } from './Header.tsx'

const basics: Basics = {
  name: 'Mari Maasikas',
  headline: 'Frontend Developer',
  location: 'Tartu, Estonia',
  metaDescription: 'Frontend Developer in Tartu.',
  availability: 'Hybrid in Tartu.',
  email: 'mari@example.com',
  linkedin: 'https://www.linkedin.com/in/mari/',
  github: 'https://github.com/mari',
}

afterEach(cleanup)

describe('Header', () => {
  it('renders without a photo', () => {
    const { container } = render(<Header basics={basics} />)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByRole('heading', { level: 1, name: 'Mari Maasikas' })).toBeDefined()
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
    expect(photo?.getAttribute('alt')).toBe('')
    expect(screen.getByRole('heading', { level: 1, name: 'Mari Maasikas' })).toBeDefined()
  })
})
