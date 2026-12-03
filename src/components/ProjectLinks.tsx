import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { GithubIcon } from './BrandIcons.tsx'

type ProjectLinksProps = {
  project: Project
  className?: string
}

/**
 * "Code" and "Live" buttons for one project. Either may be missing (UsePopcorn
 * has no live site yet), and then its button is simply not shown.
 *
 * Every card has a "Code" button, and a screen reader listing all links on the
 * page would hear "Code, Code, Code…". The hidden `sr-only` text makes each one
 * unique ("Code – Project-X") without changing what sighted visitors see.
 */
export function ProjectLinks({ project, className = '' }: ProjectLinksProps) {
  const { labels } = useLanguage()
  const { name, codeUrl, liveUrl } = project

  const links = [
    codeUrl && { href: codeUrl, label: labels.code, Icon: GithubIcon },
    liveUrl && { href: liveUrl, label: labels.live, Icon: ArrowUpRight },
  ].filter((link) => !!link)

  if (links.length === 0) return null

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent-700 hover:ring-accent-500 focus-visible:outline-accent-600 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {label}
            <span className="sr-only"> – {name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
