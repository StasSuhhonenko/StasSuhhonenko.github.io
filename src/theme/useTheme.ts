import { useEffect, useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'

export type Theme = 'light' | 'dark'

/** A point on the screen, in pixels from the top-left corner. */
export type Point = { x: number; y: number }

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
 * - The click switches with an animation: the new theme spreads out as a circle
 *   from the button (see switchWithCircle below).
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  // Keep the class on <html> in sync with the state. useLayoutEffect, not
  // useEffect: it runs during flushSync() below, before the browser takes its
  // "after" snapshot of the page.
  useLayoutEffect(() => {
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

  /** Flips the theme. `origin`: where the reveal circle starts, the button's centre. */
  function toggleTheme(origin: Point) {
    const next = theme === 'dark' ? 'light' : 'dark'
    storeTheme(next)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Browsers without View Transitions, and visitors who asked for less motion,
    // get the plain instant switch.
    if (!document.startViewTransition || reduceMotion) {
      setTheme(next)
      return
    }
    switchWithCircle(() => setTheme(next), origin)
  }

  return { theme, toggleTheme }
}

/**
 * The Telegram-style switch, using the browser's View Transitions API:
 *
 * 1. startViewTransition() snapshots the page as it looks now (old theme).
 * 2. It calls our function, which applies the new theme. flushSync() makes
 *    React render it right away instead of a moment later, so it is in place
 *    for step 3.
 * 3. The browser snapshots the new look and lays it over the old one. The CSS
 *    in index.css turns off its default cross-fade.
 * 4. Once both snapshots are ready, we animate a circle-shaped cut-out of the
 *    new snapshot: from nothing at `origin` to big enough to cover the farthest
 *    corner of the screen. Then the snapshots go and the real page is back.
 */
function switchWithCircle(applyTheme: () => void, { x, y }: Point) {
  const transition = document.startViewTransition(() => flushSync(applyTheme))

  // Distance from the origin to the farthest screen corner (Pythagoras).
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
        },
        {
          duration: 500,
          easing: 'ease-in-out',
          // Animate the snapshot of the new theme, not the page itself.
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    // `ready` fails if the browser skips the animation (e.g. a second click
    // mid-animation starts a new one). The theme has switched either way.
    .catch(() => {})
}
