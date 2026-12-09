import type { Lang } from '../../i18n/languages.ts'

export type StarfieldContent = {
  availability: string
  /** Shown instead of the screenshot on the project with this `codeUrl`. */
  pipeline: { codeUrl: string; steps: string[] }
  /** The `name` of the native language, as written in this language's resume. */
  nativeLanguage: string
}

const RESUME_REPO = 'https://github.com/StasSuhhonenko/StasSuhhonenko.github.io'

export const content = {
  en: {
    availability: 'On-site or hybrid in Tallinn, or remote in the EU. Estonian citizen.',
    pipeline: {
      codeUrl: RESUME_REPO,
      steps: ['Pull request', 'Lint and format', 'Type-check and build', 'Deploy to Pages'],
    },
    nativeLanguage: 'Russian',
  },
  et: {
    availability: 'Kontoris või hübriidselt Tallinnas või kaugtööna ELis. Eesti kodanik.',
    pipeline: {
      codeUrl: RESUME_REPO,
      steps: ['Pull request', 'Lint ja vormindus', 'Tüübikontroll ja build', 'Avaldamine Pagesis'],
    },
    nativeLanguage: 'Vene keel',
  },
  ru: {
    availability: 'В офисе или гибридно в Таллине либо удалённо в ЕС. Гражданин Эстонии.',
    pipeline: {
      codeUrl: RESUME_REPO,
      steps: [
        'Pull request',
        'Линтер и форматирование',
        'Проверка типов и сборка',
        'Публикация на Pages',
      ],
    },
    nativeLanguage: 'Русский',
  },
} satisfies Record<Lang, StarfieldContent>
