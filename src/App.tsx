import { About } from './components/About.tsx'
import { Education } from './components/Education.tsx'
import { Experience } from './components/Experience.tsx'
import { Header } from './components/Header.tsx'
import { Languages } from './components/Languages.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'
import { resumeEn } from './data/resume.ts'

function App() {
  // Milestone 5 replaces these with the chosen language and its resume.
  const locale = 'en'
  const resume = resumeEn

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <Header basics={resume.basics} />
      <main className="mt-12 space-y-6 sm:mt-16">
        <About paragraphs={resume.about} />
        <Skills groups={resume.skills} />
        <Experience entries={resume.experience} locale={locale} />
        <Projects featured={resume.projects.featured} course={resume.projects.course} />
        <Education entries={resume.education} courses={resume.courses} locale={locale} />
        <Languages languages={resume.languages} />
      </main>
    </div>
  )
}

export default App
