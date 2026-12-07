import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { shortUrl } from '../lib/url.ts'
import { GithubIcon } from './BrandIcons.tsx'

type ProjectLinksProps = {
  project: Project
  className?: string
}

/**
 * "Code" and "Live" buttons for one project, plus an "Engine demo" button when
 * the project has a second live build (`demoUrl`). Any of them may be missing
 * (UsePopcorn has no live site yet), and then its button is simply not shown.
 *
 * Every card has a "Code" button, and a screen reader listing all links on the
 * page would hear "Code, Code, Code…". The hidden `sr-only` text makes each one
 * unique ("Code – Project-X") without changing what sighted visitors see.
 *
 * In print, the buttons become plain text showing their address
 * ("github.com/…/Project-X"), since nobody can click "Code" on paper.
 */
export function ProjectLinks({ project, className = '' }: ProjectLinksProps) {
  const { labels } = useLanguage()
  const { name, codeUrl, liveUrl, demoUrl } = project

  const links = [
    codeUrl && { href: codeUrl, label: labels.code, Icon: GithubIcon },
    liveUrl && { href: liveUrl, label: labels.live, Icon: ArrowUpRight },
    demoUrl && { href: demoUrl, label: labels.demo, Icon: ArrowUpRight },
  ].filter((link) => !!link)

  if (links.length === 0) return null

  return (
    <ul className={`flex flex-wrap gap-2 print:gap-x-5 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-hover hover:ring-brand focus-visible:outline-brand bg-card text-body ring-line inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium shadow-sm ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 print:p-0 print:shadow-none print:ring-0"
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span className="print:hidden">{label}</span>
            <span className="hidden print:inline">{shortUrl(href)}</span>
            <span className="sr-only"> – {name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
