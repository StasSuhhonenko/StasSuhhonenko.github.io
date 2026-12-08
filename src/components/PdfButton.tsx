import { FileDown } from 'lucide-react'
import { useLanguage } from '../i18n/language-context.ts'

export function PdfButton() {
  const { labels } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => window.print()}
      title={labels.savePdf}
      className="bg-card ring-line text-muted hover:text-brand-hover focus-visible:outline-brand inline-flex size-9 items-center justify-center rounded-full shadow-sm ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <FileDown aria-hidden="true" className="size-4" />
      <span className="sr-only">{labels.savePdf}</span>
    </button>
  )
}
