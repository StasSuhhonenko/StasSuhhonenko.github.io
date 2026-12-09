import { StrictMode, useEffect, useRef, type ReactNode } from 'react'
import { useLocation, useMatches } from 'react-router-dom'
import App from './App.tsx'
import type { Candidate } from './candidates/candidates.ts'
import { PageHead } from './PageHead.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import { isLang, type Lang } from './i18n/languages.ts'

function useRouteLang(): Lang {
  const handle = useMatches().at(-1)?.handle as { lang?: unknown } | undefined
  return isLang(handle?.lang) ? handle.lang : 'en'
}

/**
 * React Router doesn't scroll on client-side navigation, so after a language
 * switch we jump to the `#section` the link carried. Page loads are skipped:
 * the browser handles those, as the sections are already in the HTML.
 */
function useScrollToHashOnNavigate() {
  const { pathname, hash } = useLocation()
  const shownPath = useRef(pathname)

  useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

export function Shell({ candidate, children }: { candidate?: Candidate; children?: ReactNode }) {
  const lang = useRouteLang()
  useScrollToHashOnNavigate()

  return (
    <StrictMode>
      <LanguageProvider lang={lang}>
        <PageHead candidate={candidate} />
        {children ?? <App />}
      </LanguageProvider>
    </StrictMode>
  )
}
