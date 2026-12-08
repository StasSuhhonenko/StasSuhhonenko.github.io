import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

export type Theme = 'light' | 'dark'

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

// The class on <html> is the store: the script in index.html sets it before
// React starts, and React only reads it.
const listeners = new Set<() => void>()

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const media = window.matchMedia(darkQuery)
  const onSystemChange = () => {
    if (readStoredTheme() === null) applyTheme(media.matches ? 'dark' : 'light')
  }
  media.addEventListener('change', onSystemChange)
  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', onSystemChange)
  }
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

// The prerendered HTML can't know the visitor's theme. React hydrates with this,
// then re-renders with the real one before the first paint.
function getServerSnapshot(): Theme {
  return 'light'
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  function toggleTheme(origin: Point) {
    const next = theme === 'dark' ? 'light' : 'dark'
    storeTheme(next)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next)
      return
    }
    switchWithCircle(() => applyTheme(next), origin)
  }

  return { theme, toggleTheme }
}

function switchWithCircle(apply: () => void, { x, y }: Point) {
  // flushSync: the icon must re-render before the browser's "after" snapshot.
  const transition = document.startViewTransition(() => flushSync(apply))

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
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    // Rejects when the browser skips the animation (e.g. a second click
    // mid-animation). The theme has switched either way.
    .catch(() => {})
}
