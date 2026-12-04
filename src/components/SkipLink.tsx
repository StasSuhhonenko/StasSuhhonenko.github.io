import { useLanguage } from '../i18n/language-context.ts'

/** Id of the <main> element the skip link jumps to (set in App.tsx). */
export const MAIN_ID = 'main'

/**
 * "Skip to content": the first thing a keyboard user reaches with Tab, so they
 * can jump past the ~11 navbar items straight to the resume.
 *
 * It waits just above the top edge of the screen (`-translate-y-16`) and slides
 * down into view (`focus:translate-y-0`) the moment it receives keyboard focus.
 * Screen readers find it either way, since it is never actually hidden.
 */
export function SkipLink() {
  const { labels } = useLanguage()

  return (
    <a
      href={`#${MAIN_ID}`}
      className="bg-brand-fill focus-visible:outline-brand fixed top-3 left-3 z-50 -translate-y-16 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-md transition-transform focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 print:hidden"
    >
      {labels.skipToContent}
    </a>
  )
}
