import { Section } from './Section.tsx'

type AboutProps = {
  paragraphs: string[]
}

export function About({ paragraphs }: AboutProps) {
  const [pitch, ...rest] = paragraphs

  return (
    <Section id="about">
      <div className="text-prose space-y-4 text-base/7">
        <p className="text-strong text-lg/8 font-medium">{pitch}</p>
        {rest.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
