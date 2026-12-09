import type { SectionId } from '../../sections.ts'

export const SECTION_IDS = [
  'about',
  'skills',
  'projects',
  'experience',
  'education',
] as const satisfies readonly SectionId[]

export type StarfieldSectionId = (typeof SECTION_IDS)[number]

const FILLS = ['bg-amber-fill', 'bg-violet-fill', 'bg-cyan-fill'] as const

export function railColors(index: number) {
  return {
    cap: FILLS[index % 3]!,
    mid: FILLS[(index + 1) % 3]!,
    end: FILLS[(index + 2) % 3]!,
  }
}

const LEVEL_SEGMENTS: Record<string, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 }

export function filledSegments(level: string): number {
  return LEVEL_SEGMENTS[level] ?? 0
}
