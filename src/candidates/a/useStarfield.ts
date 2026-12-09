import { useLanguage } from '../../i18n/language-context.ts'
import { content } from './content.ts'
import { starfieldLabels } from './labels.ts'

export function useStarfield() {
  const language = useLanguage()
  return { ...language, sf: starfieldLabels[language.lang], extra: content[language.lang] }
}
