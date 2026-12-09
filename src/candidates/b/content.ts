import type { Lang } from '../../i18n/languages.ts'

export type ChangeKind = 'added' | 'shipped' | 'promoted' | 'ci'

export type Release = { version: string; date: string; title: string; summary?: string }

export type JobOverlay = {
  version: string
  /** One per JSON highlight, in the same order. */
  kinds: ChangeKind[]
  /** Shown first, tagged `promoted`. */
  promoted?: string
  /** Replaces the JSON summary, without the sentence that became the `promoted` row. */
  summary?: string
}

export type ChangelogContent = {
  lede: string
  headlineHighlight: string
  availability: string
  projectsRelease: Release
  educationRelease: { version: string; date: string }
  /** Keyed by the JSON `company`, which is the same in every language. */
  jobs: Record<string, JobOverlay>
}

/** The featured project tagged `ci` instead of `added`; its screenshot is anchored top left. */
export const CI_PROJECT_CODE_URL = 'https://github.com/StasSuhhonenko/StasSuhhonenko.github.io'

const LESTA_KINDS: ChangeKind[] = ['shipped', 'shipped', 'added', 'added', 'added']
const PIPEDRIVE_KINDS: ChangeKind[] = ['added', 'added', 'added', 'added']
const EDUCATION_RELEASE = { version: 'v1.0 → v2.0', date: '2017 → 2023' }

export const content: Record<Lang, ChangelogContent> = {
  en: {
    lede: 'React, TypeScript and Node.js, with real infrastructure experience behind them. Three years in AAA game production before that.',
    headlineHighlight: "Here's what shipped.",
    availability: 'Open to work · on-site, hybrid, EU remote',
    projectsRelease: {
      version: 'v4.0 · latest',
      date: '2026',
      title: 'Full-stack developer, shipping my own projects',
      summary: 'Two playable browser games and the site you are reading, each with tests and CI.',
    },
    educationRelease: EDUCATION_RELEASE,
    jobs: {
      'Lesta Games': {
        version: 'v3.0',
        kinds: LESTA_KINDS,
        promoted: 'Promoted from Junior to Middle within the first year.',
        summary:
          'Worked on two AAA live-service titles in a cross-functional team of artists, designers, engineers and QA.',
      },
      Pipedrive: { version: 'v2.1', kinds: PIPEDRIVE_KINDS },
    },
  },
  et: {
    lede: 'React, TypeScript ja Node.js, mille taga on päris taristukogemus. Enne seda kolm aastat AAA-mängude tootmises.',
    headlineHighlight: 'Siin on, mis valmis sai.',
    availability: 'Avatud tööpakkumistele · kontoris, hübriidselt, kaugtööna ELis',
    projectsRelease: {
      version: 'v4.0 · uusim',
      date: '2026',
      title: 'Full-stack arendaja, kes viib oma projektid valmis',
      summary: 'Kaks brauseris mängitavat mängu ja leht, mida praegu loed, igaühel testid ja CI.',
    },
    educationRelease: EDUCATION_RELEASE,
    jobs: {
      'Lesta Games': {
        version: 'v3.0',
        kinds: LESTA_KINDS,
        promoted: 'Esimese aasta jooksul edutati mind juuniorist middle-tasemele.',
        summary:
          'Töötasin kahe AAA live-service mängu kallal valdkondadeülises meeskonnas koos kunstnike, disainerite, inseneride ja QA-ga.',
      },
      Pipedrive: { version: 'v2.1', kinds: PIPEDRIVE_KINDS },
    },
  },
  ru: {
    lede: 'React, TypeScript и Node.js, подкреплённые реальным опытом работы с инфраструктурой. До этого — три года в производстве AAA-игр.',
    headlineHighlight: 'Вот что вышло в релиз.',
    availability: 'Открыт к предложениям · офис, гибрид, удалённо в ЕС',
    projectsRelease: {
      version: 'v4.0 · последний',
      date: '2026',
      title: 'Full-stack разработчик, выпускаю собственные проекты',
      summary:
        'Две браузерные игры, в которые можно поиграть, и сайт, который вы читаете, — у каждого тесты и CI.',
    },
    educationRelease: EDUCATION_RELEASE,
    jobs: {
      'Lesta Games': {
        version: 'v3.0',
        kinds: LESTA_KINDS,
        promoted: 'За первый год вырос с Junior до Middle.',
        summary:
          'Работал над двумя AAA live-service проектами в кросс-функциональной команде художников, геймдизайнеров, инженеров и QA.',
      },
      Pipedrive: { version: 'v2.1', kinds: PIPEDRIVE_KINDS },
    },
  },
}
