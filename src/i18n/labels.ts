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
  coursesOnUdemy: string
  present: string
  code: string
  live: string
  /** Not the same as `live`, which is already "Demo" in ET/RU. */
  demo: string
  screenshotOf: (projectName: string) => string
  pipeline: string
  language: string
  /** Visible text of the theme button: the theme it switches to. */
  themeLight: string
  themeDark: string
  /** Accessible names of the theme button; each contains the matching visible word. */
  lightTheme: string
  darkTheme: string
  savePdf: string
  sectionsNav: string
  menuOpen: string
  menuClose: string
  skipToContent: string
  emailMe: string
  showCourseProjects: (n: number) => string
  hideCourseProjects: string
  showCourses: (n: number) => string
  hideCourses: string
}

function ruPlural(n: number, one: string, few: string, many: string): string {
  const form = new Intl.PluralRules('ru').select(n)
  return form === 'one' ? one : form === 'few' ? few : many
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
    coursesOnUdemy: 'Courses on Udemy',
    present: 'present',
    code: 'Code',
    live: 'Live',
    demo: 'Engine demo',
    screenshotOf: (name) => `Screenshot of ${name}`,
    pipeline: 'Pipeline',
    language: 'Language',
    themeLight: 'Light',
    themeDark: 'Dark',
    lightTheme: 'Light theme',
    darkTheme: 'Dark theme',
    savePdf: 'Save as PDF',
    sectionsNav: 'Sections',
    menuOpen: 'Menu',
    menuClose: 'Close',
    skipToContent: 'Skip to content',
    emailMe: 'Email me',
    showCourseProjects: (n) => `Show ${n} course project${n === 1 ? '' : 's'}`,
    hideCourseProjects: 'Hide course projects',
    showCourses: (n) => `Show ${n} course${n === 1 ? '' : 's'}`,
    hideCourses: 'Hide courses',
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
    coursesOnUdemy: 'Kursused Udemys',
    present: 'tänaseni',
    code: 'Kood',
    live: 'Demo',
    demo: 'Mootori demo',
    screenshotOf: (name) => `Ekraanipilt: ${name}`,
    pipeline: 'Torustik',
    language: 'Keel',
    themeLight: 'Hele',
    themeDark: 'Tume',
    lightTheme: 'Hele teema',
    darkTheme: 'Tume teema',
    savePdf: 'Salvesta PDF-ina',
    sectionsNav: 'Jaotised',
    menuOpen: 'Menüü',
    menuClose: 'Sulge',
    skipToContent: 'Liigu sisu juurde',
    emailMe: 'Kirjuta mulle',
    showCourseProjects: (n) => `Näita ${n} kursuseprojekti`,
    hideCourseProjects: 'Peida kursuseprojektid',
    showCourses: (n) => `Näita ${n} kursust`,
    hideCourses: 'Peida kursused',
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
    coursesOnUdemy: 'Курсы на Udemy',
    present: 'по настоящее время',
    code: 'Код',
    live: 'Демо',
    demo: 'Демо движка',
    screenshotOf: (name) => `Скриншот: ${name}`,
    pipeline: 'Пайплайн',
    language: 'Язык',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    lightTheme: 'Светлая тема',
    darkTheme: 'Тёмная тема',
    savePdf: 'Сохранить в PDF',
    sectionsNav: 'Разделы',
    menuOpen: 'Меню',
    menuClose: 'Закрыть',
    skipToContent: 'Перейти к содержанию',
    emailMe: 'Написать мне',
    showCourseProjects: (n) =>
      `Показать ${n} ${ruPlural(n, 'учебный проект', 'учебных проекта', 'учебных проектов')}`,
    hideCourseProjects: 'Скрыть учебные проекты',
    showCourses: (n) => `Показать ${n} ${ruPlural(n, 'курс', 'курса', 'курсов')}`,
    hideCourses: 'Скрыть курсы',
  },
} satisfies Record<Lang, Labels>
