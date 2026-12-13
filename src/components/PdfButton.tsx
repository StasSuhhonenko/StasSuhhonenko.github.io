import { useLanguage } from '../i18n/language-context.ts'

export function PdfButton() {
  const { labels } = useLanguage()

  return (
    <button type="button" onClick={() => window.print()} className="btn">
      {labels.savePdf}
    </button>
  )
}
