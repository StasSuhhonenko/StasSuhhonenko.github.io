import { useLanguage } from '../i18n/language-context.ts'
import { Section } from './Section.tsx'

type AboutProps = {
  /** One string per paragraph (`resume.about`). */
  paragraphs: string[]
}

/** The About section. The first paragraph is the pitch, so it is set a little larger. */
export function About({ paragraphs }: AboutProps) {
  const { labels } = useLanguage()
  const [pitch, ...rest] = paragraphs

  return (
    <Section id="about" title={labels.sections.about}>
      <div className="text-prose space-y-4 text-base/7">
        <p className="text-strong text-lg/8 font-medium">{pitch}</p>
        {rest.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
