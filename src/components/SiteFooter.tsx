import type { Basics } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { Skyline } from './Art.tsx'

export function SiteFooter({ basics }: { basics: Basics }) {
  const { labels } = useLanguage()
  const { email, linkedin, github } = basics

  return (
    <footer className="relative mt-14 h-[420px] max-sm:h-[300px] print:hidden">
      <Skyline />
      <ul className="relative flex flex-wrap justify-center gap-3 p-6">
        <li>
          <a href={`mailto:${email}`} className="btn btn-hot">
            {labels.emailMe}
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
