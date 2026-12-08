import type { Lang } from '../i18n/languages.ts'
import en from './resume.en.json'
import et from './resume.et.json'
import ru from './resume.ru.json'
import type { Resume } from './types.ts'

export const resumes = { en, et, ru } satisfies Record<Lang, Resume>
