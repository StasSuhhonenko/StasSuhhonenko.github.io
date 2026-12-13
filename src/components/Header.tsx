import type { Basics, Language } from '../data/types.ts'
import { shortUrl } from '../lib/url.ts'
import { Languages } from './Languages.tsx'

type HeaderProps = {
  basics: Basics
  languages?: Language[]
}

export function Header({ basics, languages = [] }: HeaderProps) {
  const { name, headline, location, availability, email, linkedin, github, photo } = basics
  const space = name.indexOf(' ')
  const [first, rest] = space === -1 ? [name, ''] : [name.slice(0, space), name.slice(space + 1)]

  const links = [
    { href: `mailto:${email}`, label: email, printLabel: email, external: false },
    { href: linkedin, label: 'LinkedIn', printLabel: shortUrl(linkedin), external: true },
    { href: github, label: 'GitHub', printLabel: shortUrl(github), external: true },
  ]

  return (
    <header className="flex min-h-[440px] flex-wrap items-stretch gap-x-12 gap-y-8 max-sm:min-h-0 max-sm:flex-col max-sm:flex-nowrap max-sm:gap-5 max-sm:rounded-[44px_10px_44px_10px] max-sm:border max-sm:border-(--glass-border) max-sm:bg-(image:--glass-solid) max-sm:px-5 max-sm:py-6 max-sm:shadow-(--glass-shadow) print:min-h-0 print:gap-y-4">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col justify-center gap-5 max-sm:flex-none max-sm:gap-3 print:gap-2">
        <div className="flex items-center gap-5">
          {photo && (
            <img
              src={photo}
              alt=""
              width={76}
              height={76}
              className="hidden size-[76px] rounded-full border-2 border-(--frame-border) object-cover print:block"
            />
          )}
          <p className="font-display text-amber text-sm font-medium tracking-[.22em] uppercase">
            {location}
          </p>
        </div>
        <h1 className="font-display text-heading text-[clamp(34px,6vw,76px)]/[1.04] font-bold [text-shadow:var(--h1-glow)] max-sm:text-[40px] print:text-4xl/tight print:[text-shadow:none]">
          {first} <br />
          {rest}
        </h1>
        <p className="text-brand text-2xl font-medium max-sm:text-[19px] print:text-xl">
          {headline}
        </p>
        <p className="text-sub max-w-[560px] print:max-w-none">{availability}</p>
        <ul className="flex flex-wrap gap-3 pt-2 print:gap-x-5 print:gap-y-1 print:pt-0">
          {links.map(({ href, label, printLabel, external }, index) => (
            <li key={href}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noreferrer' })}
                className={`btn ${index === 0 ? 'btn-hot' : ''}`}
              >
                <span className="print:hidden">{label}</span>
                <span className="hidden print:inline">{printLabel}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {(photo || languages.length > 0) && (
        <div className="glass flex flex-[1_1_320px] flex-col items-center justify-between gap-[22px] p-7 max-sm:contents sm:max-[952px]:flex-row sm:max-[952px]:justify-center print:items-start print:justify-start">
          {photo && (
            <div className="h-[272px] w-[236px] flex-none overflow-hidden rounded-[118px_118px_26px_26px] border-2 border-(--frame-border) bg-[#bfeaff] shadow-(--frame-glow) max-sm:-order-1 max-sm:h-[168px] max-sm:w-[140px] max-sm:self-start max-sm:rounded-[70px_70px_24px_24px] print:hidden">
              <img
                src={photo}
                alt=""
                width={236}
                height={272}
                className="size-full object-cover mix-blend-multiply"
              />
            </div>
          )}
          {languages.length > 0 && <Languages languages={languages} />}
        </div>
      )}
    </header>
  )
}
