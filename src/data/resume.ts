import type { Lang } from '../i18n/languages.ts'
import en from './resume.en.json'
import et from './resume.et.json'
import ru from './resume.ru.json'
import type { Resume } from './types.ts'

/*
 * One resume per language. `satisfies` makes the compiler check every file
 * against the Resume type: a missing or misspelled field, or a number where a
 * string belongs, fails the type-check (and therefore CI) instead of breaking
 * the page at runtime. `Record<Lang, …>` also fails if a language is missing.
 *
 * ET and RU are translations of EN; src/data/resume.test.ts checks that they
 * keep the same entries, dates and links.
 */
export const resumes = { en, et, ru } satisfies Record<Lang, Resume>
