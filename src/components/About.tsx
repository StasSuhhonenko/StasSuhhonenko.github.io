import { Section } from './Section.tsx'

export function About({ paragraphs }: { paragraphs: string[] }) {
  const [lead, ...rest] = paragraphs

  return (
    <Section id="about">
      <div className="glass flex flex-col gap-[18px] px-10 py-9 max-sm:gap-5 max-sm:p-0 print:gap-3">
        <p className="text-heading text-[22px]/[1.5] font-medium max-sm:text-[20px] print:text-lg">
          {lead}
        </p>
        <div className="flex flex-wrap gap-x-10 gap-y-[18px] print:gap-y-3">
          {rest.map((paragraph) => (
            <p key={paragraph} className="flex-[1_1_420px]">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
