import { Mail, MapPin } from 'lucide-react'
import type { Basics } from '../data/types.ts'
import { GithubIcon, LinkedinIcon } from './BrandIcons.tsx'
import { shortUrl } from '../lib/url.ts'

type HeaderProps = {
  basics: Basics
}

export function Header({ basics }: HeaderProps) {
  const { name, headline, location, email, linkedin, github, photo } = basics

  const links = [
    { href: `mailto:${email}`, label: email, printLabel: email, Icon: Mail, external: false },
    {
      href: linkedin,
      label: 'LinkedIn',
      printLabel: shortUrl(linkedin),
      Icon: LinkedinIcon,
      external: true,
    },
    {
      href: github,
      label: 'GitHub',
      printLabel: shortUrl(github),
      Icon: GithubIcon,
      external: true,
    },
  ]

  return (
    <header>
      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-8 sm:text-left">
        {photo && (
          <img
            src={photo}
            alt=""
            width={128}
            height={128}
            className="ring-card size-28 shrink-0 rounded-full object-cover shadow-md ring-4 sm:size-32"
          />
        )}

        <div className="min-w-0">
          <h1 className="text-heading text-4xl font-bold tracking-tight sm:text-5xl">{name}</h1>
          <p className="text-brand mt-2 text-xl font-medium">{headline}</p>
          <p className="text-muted mt-3 inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {location}
          </p>

          <ul className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start print:mt-3 print:gap-x-5">
            {links.map(({ href, label, printLabel, Icon, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external && { target: '_blank', rel: 'noreferrer' })}
                  className="hover:text-brand-hover hover:ring-brand focus-visible:outline-brand bg-card text-body ring-line inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 print:p-0 print:shadow-none print:ring-0"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  <span className="print:hidden">{label}</span>
                  <span className="hidden print:inline">{printLabel}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
