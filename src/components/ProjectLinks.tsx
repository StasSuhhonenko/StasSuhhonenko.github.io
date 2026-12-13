import type { Project } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { shortUrl } from '../lib/url.ts'

export function ProjectLinks({
  project,
  className = '',
}: {
  project: Project
  className?: string
}) {
  const { labels } = useLanguage()
  const { name, codeUrl, liveUrl, demoUrl } = project

  const links = [
    liveUrl && { href: liveUrl, label: labels.live, hot: true },
    demoUrl && { href: demoUrl, label: labels.demo, hot: false },
    codeUrl && { href: codeUrl, label: labels.code, hot: false },
  ].filter((link) => !!link)

  if (links.length === 0) return null

  return (
    <ul className={`flex flex-wrap gap-2.5 print:gap-x-5 print:gap-y-1 ${className}`}>
      {links.map(({ href, label, hot }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noreferrer" className={`btn ${hot ? 'btn-hot' : ''}`}>
            <span className="print:hidden">{label}</span>
            <span className="hidden print:inline">{shortUrl(href)}</span>
            <span className="sr-only"> – {name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
