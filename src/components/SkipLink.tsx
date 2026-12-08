import { useLanguage } from '../i18n/language-context.ts'

export const MAIN_ID = 'main'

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
