export type YearMonth = string

export type Period = {
  start: YearMonth
  end?: YearMonth
}

export type Basics = {
  name: string
  headline: string
  location: string
  /** Search results and link previews; no JavaScript runs there. */
  metaDescription: string
  email: string
  linkedin: string
  github: string
  photo?: string
  availability: string
}

export type SkillGroup = {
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
  tagline: string
  description?: string
  credit?: string
  /** Shown instead of the screenshot, so `image` may be unused. */
  pipeline?: string[]
  tags: string[]
  image?: string
  codeUrl?: string
  liveUrl?: string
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
  level: string
  label: string
  native?: boolean
}

export type Resume = {
  basics: Basics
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
