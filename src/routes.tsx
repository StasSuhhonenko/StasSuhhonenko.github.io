import type { RouteRecord } from 'vite-react-ssg'
import type { Candidate } from './candidates/candidates.ts'
import { LANGUAGES, langPath } from './i18n/languages.ts'
import { Shell } from './Shell.tsx'

/**
 * One page per language. The child routes render nothing: they only tell the
 * SSG which pages to build and carry their language to <Shell>, which stays
 * mounted across a language switch.
 */
function languagePages(): RouteRecord[] {
  return LANGUAGES.map((lang) =>
    lang === 'en'
      ? { index: true, handle: { lang } }
      : { path: langPath(lang).replaceAll('/', ''), handle: { lang } },
  )
}

/** `entry` must point at the file `lazy` imports, or the page's CSS arrives only after hydration. */
const candidateRoutes: Record<Candidate, Pick<RouteRecord, 'lazy' | 'entry'>> = {
  a: { lazy: () => import('./candidates/a/route.tsx'), entry: 'src/candidates/a/route.tsx' },
  b: { lazy: () => import('./candidates/b/route.tsx'), entry: 'src/candidates/b/route.tsx' },
}

export const routes: RouteRecord[] = [
  { path: '/', element: <Shell />, children: languagePages() },
  ...Object.entries(candidateRoutes).map(([candidate, route]) => ({
    path: `/preview/${candidate}`,
    ...route,
    children: languagePages(),
  })),
]
