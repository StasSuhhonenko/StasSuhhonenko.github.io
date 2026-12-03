import { About } from './components/About.tsx'
import { Header } from './components/Header.tsx'
import { resumeEn } from './data/resume.ts'

function App() {
  // Milestone 5 replaces this with the resume for the chosen language.
  const resume = resumeEn

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <Header basics={resume.basics} />
      <main className="mt-12 space-y-6 sm:mt-16">
        <About paragraphs={resume.about} />
      </main>
    </div>
  )
}

export default App
