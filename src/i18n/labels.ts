import type { Lang } from './languages.ts'

/**
 * The page's own words: everything visible that is not part of the resume itself.
 * Every language must provide every label — a missing one fails the type-check.
 */
export type Labels = {
  sections: {
    about: string
    skills: string
    experience: string
    projects: string
    education: string
    languages: string
  }
  courseProjects: string
  courses: string
  /** End of an ongoing period: "Apr 2023 – present". */
  present: string
  code: string
  live: string
  screenshotOf: (projectName: string) => string
  /** Accessible name of the language switch. */
  language: string
  /** Name of the dark-theme toggle button. */
  darkTheme: string
  /** The button that opens the print dialog. */
  savePdf: string
}

export const labels = {
  en: {
    sections: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      languages: 'Languages',
    },
    courseProjects: 'Course projects',
    courses: 'Courses',
    present: 'present',
    code: 'Code',
    live: 'Live',
    screenshotOf: (name) => `Screenshot of ${name}`,
    language: 'Language',
    darkTheme: 'Dark theme',
    savePdf: 'Save as PDF',
  },
  et: {
    sections: {
      about: 'Minust',
      skills: 'Oskused',
      experience: 'Töökogemus',
      projects: 'Projektid',
      education: 'Haridus',
      languages: 'Keeleoskus',
    },
    courseProjects: 'Kursuseprojektid',
    courses: 'Kursused',
    present: 'tänaseni',
    code: 'Kood',
    live: 'Demo',
    screenshotOf: (name) => `Ekraanipilt: ${name}`,
    language: 'Keel',
    darkTheme: 'Tume teema',
    savePdf: 'Salvesta PDF-ina',
  },
  ru: {
    sections: {
      about: 'Обо мне',
      skills: 'Навыки',
      experience: 'Опыт работы',
      projects: 'Проекты',
      education: 'Образование',
      languages: 'Языки',
    },
    courseProjects: 'Учебные проекты',
    courses: 'Курсы',
    present: 'по настоящее время',
    code: 'Код',
    live: 'Демо',
    screenshotOf: (name) => `Скриншот: ${name}`,
    language: 'Язык',
    darkTheme: 'Тёмная тема',
    savePdf: 'Сохранить в PDF',
  },
} satisfies Record<Lang, Labels>
