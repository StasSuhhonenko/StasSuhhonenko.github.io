import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { resumes } from '../data/resume.ts'
import { labels } from './labels.ts'
import { LanguageContext, type LanguageContextValue } from './language-context.ts'
import { detectLanguage, type Lang } from './languages.ts'

const STORAGE_KEY = 'lang'

// localStorage can throw (blocked cookies, some private modes). The language
// switch must keep working anyway, it just won't be remembered.
function readStoredLang(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Not saved; nothing else to do.
  }
}

/** Holds the current language for the whole page and keeps the browser in sync with it. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  // A function passed to useState runs only on the first render, so the
  // detection (URL, storage, browser) does not repeat on every re-render.
  const [lang, setLangState] = useState<Lang>(() =>
    detectLanguage({
      search: window.location.search,
      stored: readStoredLang(),
      browserLanguages: navigator.languages,
    }),
  )

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    storeLang(next)
    // Put the choice in the URL too: otherwise a page opened as `?lang=et`
    // would jump back to Estonian on reload, because the URL wins over storage.
    // replaceState changes the address bar without adding a history entry.
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    window.history.replaceState(null, '', url)
  }, [])

  const resume = resumes[lang]

  // Outside React: <html lang> tells screen readers which pronunciation to use
  // and browsers which language to hyphenate and translate from.
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${resume.basics.name} — ${resume.basics.headline}`
  }, [lang, resume])

  // useMemo keeps the same object between renders unless the language changes,
  // so components using the context don't re-render for nothing.
  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, labels: labels[lang], resume }),
    [lang, setLang, resume],
  )

  // React 19: a context object can be rendered directly as its provider.
  return <LanguageContext value={value}>{children}</LanguageContext>
}
