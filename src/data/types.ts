/**
 * The shape of one resume file (`resume.<lang>.json`).
 *
 * Every language file must match this type exactly — the compiler checks it in
 * `resume.ts` — so the components can render any language without special cases.
 *
 * Rules for the data:
 * - Text is plain strings. No HTML: paragraphs are array items, bullets are `highlights`.
 * - Dates are `YearMonth` strings ("2023-04"). Components format them for the current
 *   language (e.g. "Apr 2023" / "apr 2023" / "апр. 2023"), so dates never need translating.
 */

/** A month in ISO format: "YYYY-MM", e.g. "2023-04". */
export type YearMonth = string

export type Period = {
  start: YearMonth
  /** Omit for an ongoing position ("– present"). */
  end?: YearMonth
}

export type Basics = {
  name: string
  headline: string
  location: string
  email: string
  linkedin: string
  github: string
  /** Path to a photo in `public/`. Optional: the header must look right without it. */
  photo?: string
}

export type SkillGroup = {
  /** e.g. "Frontend", "Databases". */
  name: string
  skills: string[]
}

export type Experience = {
  position: string
  company: string
  period: Period
  summary: string
  highlights: string[]
}

export type Project = {
  name: string
  /** One sentence shown under the title. */
  tagline: string
  /** Longer text — shown on featured cards only. */
  description?: string
  /** Attribution line, e.g. permission from an original author. */
  credit?: string
  tags: string[]
  /** Path to a screenshot in `public/`. Featured cards only. */
  image?: string
  codeUrl?: string
  liveUrl?: string
  /**
   * A second live build that shows the same code from another side, e.g. Project-X's
   * independent engine demo next to its Broken Mirror port.
   */
  demoUrl?: string
}

export type Education = {
  school: string
  degree: string
  field: string
  period: Period
}

export type Course = {
  name: string
  issuer: string
  completed: YearMonth
}

export type Language = {
  name: string
  /** CEFR level, e.g. "C1". */
  level: string
  /** Human-readable level, e.g. "Advanced". */
  label: string
}

export type Resume = {
  basics: Basics
  /** The About section: one string per paragraph. */
  about: string[]
  skills: SkillGroup[]
  experience: Experience[]
  projects: {
    featured: Project[]
    course: Project[]
  }
  education: Education[]
  courses: Course[]
  languages: Language[]
}
