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
  /** A project's second live build (`demoUrl`). Differs from `live`, which is "Demo" in ET/RU. */
  demo: string
  screenshotOf: (projectName: string) => string
  /** Accessible name of the language switch. */
  language: string
  /** Name of the dark-theme toggle button. */
  darkTheme: string
  /** The button that opens the print dialog. */
  savePdf: string
  /** Name of the section navigation and of the phone menu button that opens it. */
  sectionsNav: string
  /** Close button of the phone menu. */
  closeMenu: string
  /** Keyboard-only link that jumps past the navbar to the resume. */
  skipToContent: string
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
    demo: 'Engine demo',
    screenshotOf: (name) => `Screenshot of ${name}`,
    language: 'Language',
    darkTheme: 'Dark theme',
    savePdf: 'Save as PDF',
    sectionsNav: 'Sections',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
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
    demo: 'Mootori demo',
    screenshotOf: (name) => `Ekraanipilt: ${name}`,
    language: 'Keel',
    darkTheme: 'Tume teema',
    savePdf: 'Salvesta PDF-ina',
    sectionsNav: 'Jaotised',
    closeMenu: 'Sulge menüü',
    skipToContent: 'Liigu sisu juurde',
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
    demo: 'Демо движка',
    screenshotOf: (name) => `Скриншот: ${name}`,
    language: 'Язык',
    darkTheme: 'Тёмная тема',
    savePdf: 'Сохранить в PDF',
    sectionsNav: 'Разделы',
    closeMenu: 'Закрыть меню',
    skipToContent: 'Перейти к содержанию',
  },
} satisfies Record<Lang, Labels>
