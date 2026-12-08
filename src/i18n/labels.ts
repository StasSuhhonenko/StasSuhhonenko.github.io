import type { Lang } from './languages.ts'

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
  present: string
  code: string
  live: string
  /** Not the same as `live`, which is already "Demo" in ET/RU. */
  demo: string
  screenshotOf: (projectName: string) => string
  language: string
  darkTheme: string
  savePdf: string
  sectionsNav: string
  closeMenu: string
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
