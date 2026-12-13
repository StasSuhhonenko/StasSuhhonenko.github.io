import { About } from './components/About.tsx'
import { Glows, Sky } from './components/Art.tsx'
import { Education } from './components/Education.tsx'
import { Experience } from './components/Experience.tsx'
import { Header } from './components/Header.tsx'
import { NavBar } from './components/NavBar.tsx'
import { Projects } from './components/Projects.tsx'
import { SiteFooter } from './components/SiteFooter.tsx'
import { Skills } from './components/Skills.tsx'
import { MAIN_ID, SkipLink } from './components/SkipLink.tsx'
import { useLanguage } from './i18n/language-context.ts'

function App() {
  const { resume } = useLanguage()

  return (
    // overflow-x: clip, not hidden: hidden makes this a scroll container and the nav stops sticking.
    <div className="relative overflow-x-clip bg-(image:--backdrop) print:bg-none">
      <Sky />
      <Glows />
      <SkipLink />
      <NavBar />
      <div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-[88px] px-6 pt-[72px] max-sm:gap-12 max-sm:px-4 max-sm:pt-12 print:max-w-none print:gap-7 print:p-0">
        <Header basics={resume.basics} languages={resume.languages} />
        {/* tabIndex={-1} lets the skip link focus <main>; outline-none hides that focus ring. */}
        <main
          id={MAIN_ID}
          tabIndex={-1}
          className="flex flex-col gap-[88px] outline-none max-sm:gap-12 print:gap-7"
        >
          <About paragraphs={resume.about} />
          <Skills groups={resume.skills} />
          <Projects featured={resume.projects.featured} course={resume.projects.course} />
          <Experience entries={resume.experience} />
          <Education entries={resume.education} courses={resume.courses} />
        </main>
      </div>
      <SiteFooter basics={resume.basics} />
    </div>
  )
}

export default App
