import { useLanguage } from '../i18n/language-context.ts'
import { useTheme } from '../theme/useTheme.ts'

/** Names the theme it switches to, so it has no aria-pressed (handoff D5). */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { labels } = useLanguage()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      aria-label={isDark ? labels.lightTheme : labels.darkTheme}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
      }}
      className="btn"
    >
      {isDark ? labels.themeLight : labels.themeDark}
    </button>
  )
}
