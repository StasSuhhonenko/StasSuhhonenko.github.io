import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/** Must match the key used by the script in index.html. */
const STORAGE_KEY = 'theme'

const darkQuery = '(prefers-color-scheme: dark)'

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Not saved: the toggle still works until the page is reloaded.
  }
}

/**
 * The current theme and a function to flip it.
 *
 * - Before React starts, the script in index.html has already put the right
 *   class on <html> (saved choice, else the system setting), so the starting
 *   value is simply read from there — both places can never disagree.
 * - With no saved choice, the page follows the system live: switching Windows
 *   or macOS to dark mode switches the page too.
 * - Clicking the toggle saves the choice, and from then on it wins.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  // Keep the class on <html> in sync with the state.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Follow system changes, unless the visitor has picked a theme themselves.
  useEffect(() => {
    const media = window.matchMedia(darkQuery)
    const onChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme() === null) setTheme(event.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    // The cleanup function removes the listener when the component unmounts.
    return () => media.removeEventListener('change', onChange)
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    storeTheme(next)
    setTheme(next)
  }

  return { theme, toggleTheme }
}
