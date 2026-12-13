import type { SkillGroup } from '../data/types.ts'
import { Section } from './Section.tsx'
import { TagList } from './TagList.tsx'

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section id="skills">
      <div className="divide-rule flex flex-col divide-y">
        {groups.map((group) => (
          <div
            key={group.name}
            className="flex break-inside-avoid flex-wrap gap-x-6 gap-y-2 py-3.5 print:py-2"
          >
            <h3 className="font-display text-brand flex-[0_0_170px] pt-1 text-base font-semibold tracking-[.1em] uppercase">
              {group.name}
            </h3>
            <div className="min-w-0 flex-[1_1_360px]">
              <TagList tags={group.skills} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
