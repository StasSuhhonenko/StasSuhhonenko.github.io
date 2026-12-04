import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '../i18n/language-context.ts'
import { useTheme } from '../theme/useTheme.ts'

/**
 * A round sun / moon button. It is a toggle button: its name stays "Dark theme"
 * and `aria-pressed` says whether that is on, which screen readers announce as
 * "Dark theme, toggle button, pressed". The icon shows the theme you'd switch to.
 *
 * A click switches with a circle spreading out from the button's centre (the
 * keyboard's Enter / Space count as clicks too). The new icon spins in.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { labels } = useLanguage()
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label={labels.darkTheme}
      title={labels.darkTheme}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
      }}
      className="bg-card ring-line text-muted hover:text-brand-hover focus-visible:outline-brand inline-flex size-9 items-center justify-center rounded-full shadow-sm ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {/*
        key: a new theme gives a new <svg> element, rather than React changing
        the old one, so its spin-in animation plays (index.css, .theme-icon).
      */}
      <Icon key={theme} aria-hidden="true" className="theme-icon size-4" />
    </button>
  )
}
