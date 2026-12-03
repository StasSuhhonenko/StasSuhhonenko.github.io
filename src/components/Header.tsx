import { Mail, MapPin } from 'lucide-react'
import type { Basics } from '../data/types.ts'
import { GithubIcon, LinkedinIcon } from './BrandIcons.tsx'
import { LanguageSwitch } from './LanguageSwitch.tsx'

type HeaderProps = {
  basics: Basics
}

/**
 * Name, headline, city and contact links, with an optional photo.
 *
 * Without a photo the text block simply takes the whole width, so the header
 * looks finished either way. On phones everything is centred and stacked; from
 * the `sm` breakpoint up, the photo sits to the left of the text.
 *
 * Above it, a toolbar row for page controls: the language switch now, the
 * theme toggle and PDF button in milestones 6–7.
 */
export function Header({ basics }: HeaderProps) {
  const { name, headline, location, email, linkedin, github, photo } = basics

  const links = [
    { href: `mailto:${email}`, label: email, Icon: Mail, external: false },
    { href: linkedin, label: 'LinkedIn', Icon: LinkedinIcon, external: true },
    { href: github, label: 'GitHub', Icon: GithubIcon, external: true },
  ]

  return (
    <header>
      <div className="mb-10 flex justify-end sm:mb-12">
        <LanguageSwitch />
      </div>

      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-8 sm:text-left">
        {photo && (
          // alt="" because the name is printed right next to the photo:
          // a screen reader would otherwise read the name twice.
          <img
            src={photo}
            alt=""
            width={128}
            height={128}
            className="size-28 shrink-0 rounded-full object-cover shadow-md ring-4 ring-white sm:size-32"
          />
        )}

        <div className="min-w-0">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">{name}</h1>
          <p className="text-accent-600 mt-2 text-xl font-medium">{headline}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-slate-500">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {location}
          </p>

          <ul className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
            {links.map(({ href, label, Icon, external }) => (
              <li key={href}>
                <a
                  href={href}
                  // External sites open in a new tab so the resume stays open.
                  // rel="noreferrer" stops the new tab from controlling this one.
                  {...(external && { target: '_blank', rel: 'noreferrer' })}
                  className="hover:text-accent-700 hover:ring-accent-500 focus-visible:outline-accent-600 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
