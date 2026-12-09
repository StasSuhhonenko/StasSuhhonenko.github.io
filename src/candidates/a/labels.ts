import type { Lang } from '../../i18n/languages.ts'

export type StarfieldLabels = {
  menuOpen: string
  menuClose: string
  /** Visible text of the theme button: the theme it switches to. */
  themeLight: string
  themeDark: string
  /** Accessible names; each contains the matching visible word. */
  lightTheme: string
  darkTheme: string
  pipeline: string
  coursesOnUdemy: string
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

export const starfieldLabels = {
  en: {
    menuOpen: 'Menu',
    menuClose: 'Close',
    themeLight: 'Light',
    themeDark: 'Dark',
    lightTheme: 'Light theme',
    darkTheme: 'Dark theme',
    pipeline: 'Pipeline',
    coursesOnUdemy: 'Courses on Udemy',
    emailMe: 'Email me',
    showCourseProjects: (n) => `Show ${n} course project${n === 1 ? '' : 's'}`,
    hideCourseProjects: 'Hide course projects',
    showCourses: (n) => `Show ${n} course${n === 1 ? '' : 's'}`,
    hideCourses: 'Hide courses',
  },
  et: {
    menuOpen: 'Menüü',
    menuClose: 'Sulge',
    themeLight: 'Hele',
    themeDark: 'Tume',
    lightTheme: 'Hele teema',
    darkTheme: 'Tume teema',
    pipeline: 'Torustik',
    coursesOnUdemy: 'Kursused Udemys',
    emailMe: 'Kirjuta mulle',
    showCourseProjects: (n) => `Näita ${n} kursuseprojekti`,
    hideCourseProjects: 'Peida kursuseprojektid',
    showCourses: (n) => `Näita ${n} kursust`,
    hideCourses: 'Peida kursused',
  },
  ru: {
    menuOpen: 'Меню',
    menuClose: 'Закрыть',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    lightTheme: 'Светлая тема',
    darkTheme: 'Тёмная тема',
    pipeline: 'Пайплайн',
    coursesOnUdemy: 'Курсы на Udemy',
    emailMe: 'Написать мне',
    showCourseProjects: (n) =>
      `Показать ${n} ${ruPlural(n, 'учебный проект', 'учебных проекта', 'учебных проектов')}`,
    hideCourseProjects: 'Скрыть учебные проекты',
    showCourses: (n) => `Показать ${n} ${ruPlural(n, 'курс', 'курса', 'курсов')}`,
    hideCourses: 'Скрыть курсы',
  },
} satisfies Record<Lang, StarfieldLabels>
