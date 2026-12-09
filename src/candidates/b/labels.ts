import type { Lang } from '../../i18n/languages.ts'
import type { ChangeKind } from './content.ts'

export type ChangelogLabels = {
  eyebrow: string
  changeKinds: Record<ChangeKind, string>
  positionAt: (position: string, company: string) => string
  initialRelease: (school: string) => string
  emailMe: string
  menu: string
  profile: string
  sectionMeta: { skills: string; languages: string }
  /** Next to the section headings. */
  releaseRange: { projects: string; experience: string; education: string }
  /** Shorter, in the phone menu rows. */
  menuRange: { projects: string; experience: string; education: string }
}

const sectionMeta = { skills: 'dependencies', languages: 'locales' }
const menuRange = { projects: 'v4.0', experience: 'v2.1 → v3.0', education: 'v1.0 → v2.0' }

export const changelogLabels = {
  en: {
    eyebrow: 'Changelog · latest release first',
    changeKinds: { added: 'Added', shipped: 'Shipped', promoted: 'Promoted', ci: 'CI' },
    positionAt: (position, company) => `${position} at ${company}`,
    initialRelease: (school) => `Initial release: ${school}`,
    emailMe: 'Email me',
    menu: 'Menu',
    profile: 'Profile',
    sectionMeta,
    releaseRange: { ...menuRange, projects: 'v4.0 · latest release' },
    menuRange,
  },
  et: {
    eyebrow: 'Muudatuste logi · uusim eespool',
    changeKinds: { added: 'Lisatud', shipped: 'Tarnitud', promoted: 'Edutatud', ci: 'CI' },
    positionAt: (position, company) => `${position} — ${company}`,
    initialRelease: (school) => `Esmaväljalase: ${school}`,
    emailMe: 'Kirjuta mulle',
    menu: 'Menüü',
    profile: 'Profiil',
    sectionMeta,
    releaseRange: { ...menuRange, projects: 'v4.0 · uusim väljalase' },
    menuRange,
  },
  ru: {
    eyebrow: 'Журнал изменений · сначала новое',
    changeKinds: { added: 'Добавлено', shipped: 'Выпущено', promoted: 'Повышение', ci: 'CI' },
    positionAt: (position, company) => `${position} — ${company}`,
    initialRelease: (school) => `Первый релиз: ${school}`,
    emailMe: 'Написать мне',
    menu: 'Меню',
    profile: 'Профиль',
    sectionMeta,
    releaseRange: { ...menuRange, projects: 'v4.0 · последний релиз' },
    menuRange,
  },
} satisfies Record<Lang, ChangelogLabels>
