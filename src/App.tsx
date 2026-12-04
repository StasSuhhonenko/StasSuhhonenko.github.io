import { About } from './components/About.tsx'
import { Education } from './components/Education.tsx'
import { Experience } from './components/Experience.tsx'
import { Header } from './components/Header.tsx'
import { Languages } from './components/Languages.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'
import { useLanguage } from './i18n/language-context.ts'

function App() {
  // The resume in the current language. Switching language gives a new
  // `resume`, and React re-renders the sections with it.
  const { resume } = useLanguage()

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 print:max-w-none print:p-0">
      <Header basics={resume.basics} />
      <main className="mt-12 space-y-6 sm:mt-16 print:mt-8 print:space-y-7">
        <About paragraphs={resume.about} />
        <Skills groups={resume.skills} />
        <Experience entries={resume.experience} />
        <Projects featured={resume.projects.featured} course={resume.projects.course} />
        <Education entries={resume.education} courses={resume.courses} />
        <Languages languages={resume.languages} />
      </main>
    </div>
  )
}

export default App
