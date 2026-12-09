import { MAIN_ID } from '../../components/SkipLink.tsx'
import { Glows, Sky, Skyline } from './Art.tsx'
import { Header } from './Header.tsx'
import { NavBar } from './NavBar.tsx'
import { About, Education, Experience, Projects, Skills } from './Sections.tsx'
import { useStarfield } from './useStarfield.ts'

export default function StarfieldApp() {
  return (
    // overflow-x: clip, not hidden: hidden makes this a scroll container and the nav stops sticking.
    <div
      data-candidate="a"
      className="relative overflow-x-clip bg-(image:--backdrop) print:bg-none"
    >
      <Sky />
      <Glows />
      <SkipLink />
      <NavBar />
      <div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-[88px] px-6 pt-[72px] max-sm:gap-12 max-sm:px-4 max-sm:pt-12">
        <Header />
        <main
          id={MAIN_ID}
          tabIndex={-1}
          className="flex flex-col gap-[88px] outline-none max-sm:gap-12"
        >
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
        </main>
      </div>
      <SiteFooter />
    </div>
  )
}

function SkipLink() {
  const { labels } = useStarfield()

  return (
    <a
      href={`#${MAIN_ID}`}
      className="btn btn-hot fixed top-3 left-3 z-50 -translate-y-20 transition-transform focus:translate-y-0 print:hidden"
    >
      {labels.skipToContent}
    </a>
  )
}

function SiteFooter() {
  const { resume, sf } = useStarfield()
  const { email, linkedin, github } = resume.basics

  return (
    <footer className="relative mt-14 h-[420px] max-sm:h-[300px] print:hidden">
      <Skyline />
      <ul className="relative flex flex-wrap justify-center gap-3 p-6">
        <li>
          <a href={`mailto:${email}`} className="btn btn-hot">
            {sf.emailMe}
          </a>
        </li>
        <li>
          <a href={linkedin} target="_blank" rel="noreferrer" className="btn">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={github} target="_blank" rel="noreferrer" className="btn">
            GitHub
          </a>
        </li>
      </ul>
    </footer>
  )
}
