import type { Language } from '../../data/types.ts'
import { shortUrl } from '../../lib/url.ts'
import { filledSegments } from './design.ts'
import { useStarfield } from './useStarfield.ts'

export function Header() {
  const { resume, extra } = useStarfield()
  const { name, headline, location, email, linkedin, github, photo } = resume.basics
  const space = name.indexOf(' ')
  const [first, rest] = space === -1 ? [name, ''] : [name.slice(0, space), name.slice(space + 1)]

  const links = [
    { href: `mailto:${email}`, label: email, printLabel: email, external: false },
    { href: linkedin, label: 'LinkedIn', printLabel: shortUrl(linkedin), external: true },
    { href: github, label: 'GitHub', printLabel: shortUrl(github), external: true },
  ]

  return (
    <header className="flex min-h-[440px] flex-wrap items-stretch gap-6 max-sm:min-h-0 max-sm:gap-3.5">
      <div className="glass idcard flex min-w-0 flex-[999_1_560px] flex-col justify-center gap-5 rounded-[64px_12px_64px_12px] p-[clamp(24px,4vw,48px)]">
        <div className="flex items-center gap-4">
          {photo && (
            <span className="border-cyan-fill block size-[76px] flex-none overflow-hidden rounded-full border-2 bg-[#bfeaff] sm:hidden">
              <img
                src={photo}
                alt=""
                width={76}
                height={76}
                className="size-full object-cover mix-blend-multiply"
              />
            </span>
          )}
          <p className="font-display text-amber text-sm font-medium tracking-[.22em] uppercase">
            {location}
          </p>
        </div>
        <h1 className="font-display text-heading text-[clamp(34px,6vw,76px)]/[1.04] font-bold [text-shadow:var(--h1-glow)]">
          {first} <br />
          {rest}
        </h1>
        <p className="text-brand text-2xl font-medium">{headline}</p>
        <p className="text-sub max-w-[560px]">{extra.availability}</p>
        <ul className="flex flex-wrap gap-3 pt-2">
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

      <div className="glass flex flex-[1_1_320px] flex-col items-center justify-between gap-[22px] p-7 sm:max-[951px]:flex-row sm:max-[951px]:justify-center">
        {photo && (
          <div className="h-[272px] w-[236px] flex-none overflow-hidden rounded-[118px_118px_26px_26px] border-2 border-(--frame-border) bg-[#bfeaff] shadow-(--frame-glow) max-sm:hidden">
            <img
              src={photo}
              alt=""
              width={236}
              height={272}
              className="size-full object-cover mix-blend-multiply"
            />
          </div>
        )}
        <LanguageList languages={resume.languages} />
      </div>
    </header>
  )
}

const METER_COLORS = [
  { text: 'text-amber', fill: 'bg-amber-fill', empty: 'bg-(--meter-amber-empty)' },
  { text: 'text-brand', fill: 'bg-cyan-fill', empty: 'bg-(--meter-cyan-empty)' },
  { text: 'text-violet', fill: 'bg-violet-fill', empty: 'bg-(--meter-violet-empty)' },
] as const

function LanguageList({ languages }: { languages: Language[] }) {
  const { labels, extra } = useStarfield()

  return (
    <ul
      aria-label={labels.sections.languages}
      className="flex flex-col gap-2.5 self-stretch sm:max-[951px]:max-w-[420px] sm:max-[951px]:flex-1 sm:max-[951px]:self-center"
    >
      {languages.map((language, index) => {
        const colors = METER_COLORS[index % METER_COLORS.length]!
        const filled = filledSegments(language.level)
        const native = language.name === extra.nativeLanguage

        return (
          <li
            key={language.name}
            className="core flex items-center justify-between gap-3 px-3.5 py-2"
          >
            <span className="text-sm">
              {language.name}
              {native ? (
                `, ${language.label.toLowerCase()}`
              ) : (
                <span className="sr-only">, {language.label}</span>
              )}
            </span>
            <span className="flex items-center gap-[3px]">
              {Array.from({ length: 6 }, (_, segment) => (
                <span
                  key={segment}
                  aria-hidden="true"
                  data-filled={segment < filled}
                  className={`h-3 w-2.5 ${segment < filled ? colors.fill : colors.empty}`}
                />
              ))}
              <span
                className={`font-display w-7 text-right text-[13px] font-semibold ${colors.text}`}
              >
                {language.level}
              </span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
