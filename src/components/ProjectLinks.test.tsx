import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { Project } from '../data/types.ts'
import { resumes } from '../data/resume.ts'
import { LanguageContext } from '../i18n/language-context.ts'
import { labels } from '../i18n/labels.ts'
import { ProjectLinks } from './ProjectLinks.tsx'

const project: Project = {
  name: 'Sample',
  tagline: 'A sample project.',
  tags: [],
  codeUrl: 'https://github.com/mari/sample',
  liveUrl: 'https://sample.example.com/',
  demoUrl: 'https://sample-demo.example.com/',
}

/** ProjectLinks reads its button names from the language context, so give it English. */
function renderLinks(p: Project) {
  return render(
    <LanguageContext.Provider
      value={{ lang: 'en', setLang: () => {}, labels: labels.en, resume: resumes.en }}
    >
      <ProjectLinks project={p} />
    </LanguageContext.Provider>,
  )
}

afterEach(cleanup)

describe('ProjectLinks', () => {
  it('shows Code, Live and Engine demo, each pointing at its own address', () => {
    renderLinks(project)
    // The accessible name includes the hidden "– Sample" suffix.
    expect(screen.getByRole('link', { name: /^Code/ }).getAttribute('href')).toBe(project.codeUrl)
    expect(screen.getByRole('link', { name: /^Live/ }).getAttribute('href')).toBe(project.liveUrl)
    expect(screen.getByRole('link', { name: /^Engine demo/ }).getAttribute('href')).toBe(
      project.demoUrl,
    )
  })

  it('leaves out the buttons a project has no address for', () => {
    renderLinks({ ...project, liveUrl: undefined, demoUrl: undefined })
    expect(screen.getAllByRole('link')).toHaveLength(1)
  })

  it('renders nothing when there are no addresses at all', () => {
    const { container } = renderLinks({ name: 'Bare', tagline: '', tags: [] })
    expect(container.innerHTML).toBe('')
  })
})
