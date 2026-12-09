import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/language-context.ts'
import { LANGUAGE_NAMES, LANGUAGES } from '../i18n/languages.ts'
import { previewPath, type Candidate } from './candidates.ts'

export function PreviewPlaceholder({ candidate }: { candidate: Candidate }) {
  const { lang, resume } = useLanguage()
  const { name, headline } = resume.basics

  return (
    <main data-candidate={candidate} className="mx-auto max-w-3xl space-y-6 px-4 py-16">
      <nav className="flex gap-3 text-sm font-semibold">
        {LANGUAGES.map((code) => (
          <Link
            key={code}
            to={previewPath(candidate, code)}
            lang={code}
            hrefLang={code}
            aria-current={code === lang ? 'page' : undefined}
            className="aria-[current=page]:text-brand underline"
          >
            {LANGUAGE_NAMES[code]}
          </Link>
        ))}
      </nav>
      <h1 className="text-heading text-3xl font-bold">{name}</h1>
      <p className="text-prose">{headline}</p>
      <ul className="text-body list-disc pl-5">
        {resume.experience.map((job) => (
          <li key={job.company}>{job.company}</li>
        ))}
      </ul>
    </main>
  )
}
