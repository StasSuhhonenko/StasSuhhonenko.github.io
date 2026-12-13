import type { Language } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { filledSegments } from '../lib/design.ts'

const METER_COLORS = [
  { text: 'text-amber', fill: 'bg-amber-fill', empty: 'bg-(--meter-amber-empty)' },
  { text: 'text-brand', fill: 'bg-cyan-fill', empty: 'bg-(--meter-cyan-empty)' },
  { text: 'text-violet', fill: 'bg-violet-fill', empty: 'bg-(--meter-violet-empty)' },
] as const

export function Languages({ languages }: { languages: Language[] }) {
  const { labels } = useLanguage()

  return (
    <ul
      aria-label={labels.sections.languages}
      className="flex flex-col gap-2.5 self-stretch max-sm:order-1 sm:max-[952px]:max-w-[420px] sm:max-[952px]:flex-1 sm:max-[952px]:self-center print:max-w-none print:flex-none print:flex-row print:flex-wrap print:gap-x-8 print:gap-y-1"
    >
      {languages.map((language, index) => {
        const colors = METER_COLORS[index % METER_COLORS.length]!
        const filled = filledSegments(language.level)

        return (
          <li
            key={language.name}
            className="core flex items-center justify-between gap-3 px-3.5 py-2"
          >
            <span className="text-sm">
              {language.name}
              {language.native ? (
                `, ${language.label.toLowerCase()}`
              ) : (
                <span className="sr-only print:not-sr-only">, {language.label}</span>
              )}
            </span>
            <span className="flex items-center gap-[3px]">
              {Array.from({ length: 6 }, (_, segment) => (
                <span
                  key={segment}
                  aria-hidden="true"
                  data-filled={segment < filled}
                  className={`h-3 w-2.5 print:hidden ${segment < filled ? colors.fill : colors.empty}`}
                />
              ))}
              <span
                className={`font-display w-7 text-right text-[13px] font-semibold print:w-auto ${colors.text}`}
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
