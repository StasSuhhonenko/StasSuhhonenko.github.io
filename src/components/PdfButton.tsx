import { FileDown } from 'lucide-react'
import { useLanguage } from '../i18n/language-context.ts'

/**
 * Opens the browser's print dialog, where "Save as PDF" is one of the printers.
 * No PDF library: the browser prints the live page with the `print:` styles,
 * so the PDF always matches the current content and language.
 *
 * On phones only the icon shows (the text is `sr-only` below `sm`), but the
 * full text is always there for screen readers.
 */
export function PdfButton() {
  const { labels } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => window.print()}
      title={labels.savePdf}
      className="bg-card ring-line text-body hover:text-brand-hover hover:ring-brand focus-visible:outline-brand inline-flex h-9 items-center gap-2 rounded-full px-2.5 text-sm font-medium shadow-sm ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4"
    >
      <FileDown aria-hidden="true" className="size-4 shrink-0" />
      <span className="max-sm:sr-only">{labels.savePdf}</span>
    </button>
  )
}
