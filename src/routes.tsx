import type { RouteRecord } from 'vite-react-ssg'
import { LANGUAGES, langPath } from './i18n/languages.ts'
import { Shell } from './Shell.tsx'

/**
 * One page per language. The child routes render nothing: they only tell the
 * SSG which pages to build and carry their language to <Shell>, which stays
 * mounted across a language switch.
 */
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Shell />,
    children: LANGUAGES.map((lang) =>
      lang === 'en'
        ? { index: true, handle: { lang } }
        : { path: langPath(lang).replaceAll('/', ''), handle: { lang } },
    ),
  },
]
