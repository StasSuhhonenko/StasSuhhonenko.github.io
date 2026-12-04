import { FileDown } from 'lucide-react'
import { useLanguage } from '../i18n/language-context.ts'

/**
 * Opens the browser's print dialog, where "Save as PDF" is one of the printers.
 * No PDF library: the browser prints the live page with the `print:` styles,
 * so the PDF always matches the current content and language.
 *
 * Icon-only, so the navbar fits on one row: "Save as PDF" is the tooltip
 * (`title`) and, as `sr-only` text, the name screen readers announce.
 */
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
