import { useLanguage } from '../i18n/language-context.ts'

export const MAIN_ID = 'main'

export function SkipLink() {
  const { labels } = useLanguage()

  return (
    <a
      href={`#${MAIN_ID}`}
      className="btn btn-hot fixed top-3 left-3 z-50 -translate-y-20 transition-transform focus:translate-y-0 print:hidden"
    >
      {labels.skipToContent}
    </a>
  )
}
