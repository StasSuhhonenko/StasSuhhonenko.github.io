import { MemoryRouter } from 'react-router-dom'
import App from './App.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import type { Lang } from './i18n/languages.ts'

/** The whole page as the SSG renders it, for tests. */
export function TestPage({ lang }: { lang: Lang }) {
  return (
    <MemoryRouter>
      <LanguageProvider lang={lang}>
        <App />
      </LanguageProvider>
    </MemoryRouter>
  )
}
