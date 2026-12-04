import { useEffect } from 'react'
import { About } from './components/About.tsx'
import { Education } from './components/Education.tsx'
import { Experience } from './components/Experience.tsx'
import { Header } from './components/Header.tsx'
import { Languages } from './components/Languages.tsx'
import { NavBar } from './components/NavBar.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'
import { MAIN_ID, SkipLink } from './components/SkipLink.tsx'
import { PAGE_END_ID } from './hooks/useActiveSection.ts'
import { useLanguage } from './i18n/language-context.ts'

function App() {
  // The resume in the current language. Switching language gives a new
  // `resume`, and React re-renders the sections with it.
  const { resume } = useLanguage()

  // A shared link like `?lang=et#projects` should open at that section. The
  // browser tries to jump there while loading, but the sections don't exist
  // yet (React renders them afterwards), so we do the jump once on first render.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <SkipLink />
      <NavBar />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16 print:max-w-none print:p-0">
        <Header basics={resume.basics} />
        {/*
          tabIndex={-1}: the skip link can move keyboard focus here, although
          <main> is not normally focusable. outline-none hides the focus ring
          that this programmatic focus would draw around the whole resume.
        */}
        <main
          id={MAIN_ID}
          tabIndex={-1}
          className="mt-12 space-y-6 outline-none sm:mt-16 print:mt-8 print:space-y-7"
        >
          <About paragraphs={resume.about} />
          <Skills groups={resume.skills} />
          <Experience entries={resume.experience} />
          <Projects featured={resume.projects.featured} course={resume.projects.course} />
          <Education entries={resume.education} courses={resume.courses} />
          <Languages languages={resume.languages} />
        </main>
        {/* Marks the end of the page for useActiveSection's "last section" rule. */}
        <div id={PAGE_END_ID} aria-hidden="true" className="h-px" />
      </div>
    </>
  )
}

export default App
