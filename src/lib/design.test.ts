import { describe, expect, it } from 'vitest'
import { SECTION_IDS } from '../sections.ts'
import { filledSegments, railColors } from './design.ts'

describe('railColors', () => {
  it('rotates amber, violet and cyan across the five sections', () => {
    expect(SECTION_IDS.map((_, index) => railColors(index))).toEqual([
      { cap: 'bg-amber-fill', mid: 'bg-violet-fill', end: 'bg-cyan-fill' },
      { cap: 'bg-violet-fill', mid: 'bg-cyan-fill', end: 'bg-amber-fill' },
      { cap: 'bg-cyan-fill', mid: 'bg-amber-fill', end: 'bg-violet-fill' },
      { cap: 'bg-amber-fill', mid: 'bg-violet-fill', end: 'bg-cyan-fill' },
      { cap: 'bg-violet-fill', mid: 'bg-cyan-fill', end: 'bg-amber-fill' },
    ])
  })
})

describe('filledSegments', () => {
  it('maps each CEFR level to its step, and anything else to none', () => {
    expect(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(filledSegments)).toEqual([1, 2, 3, 4, 5, 6])
    expect(filledSegments('native')).toBe(0)
  })
})
