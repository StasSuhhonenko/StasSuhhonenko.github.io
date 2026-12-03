import type { SkillGroup } from '../data/types.ts'
import { useLanguage } from '../i18n/language-context.ts'
import { Section } from './Section.tsx'
import { TagList } from './TagList.tsx'

type SkillsProps = {
  groups: SkillGroup[]
}

/** Skills in groups (Frontend, Backend, …): two columns from the `sm` breakpoint up. */
export function Skills({ groups }: SkillsProps) {
  const { labels } = useLanguage()

  return (
    <Section id="skills" title={labels.sections.skills}>
      <div className="grid gap-6 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.name}>
            <h3 className="font-semibold text-slate-900">{group.name}</h3>
            <TagList tags={group.skills} className="mt-3" />
          </div>
        ))}
      </div>
    </Section>
  )
}
