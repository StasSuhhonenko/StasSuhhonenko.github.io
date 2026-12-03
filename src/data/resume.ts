import en from './resume.en.json'
import type { Resume } from './types.ts'

/*
 * `satisfies Resume` makes the compiler check the JSON against the Resume type:
 * a missing or misspelled field, or a number where a string belongs, fails the
 * type-check (and therefore CI) instead of breaking the page at runtime.
 * Unlike `const resumeEn: Resume = en`, it keeps the JSON's own, more exact type.
 *
 * Estonian and Russian files are added here in milestone 5 (language switch).
 */
export const resumeEn = en satisfies Resume
